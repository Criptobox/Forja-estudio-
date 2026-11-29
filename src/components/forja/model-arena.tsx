"use client";
/** Forja IA — Arena: envía el mismo prompt a 2-3 modelos gratis en paralelo
 * y compara las respuestas lado a lado (tiempo, caracteres, contenido).
 *
 * v4.71.3 Fase 2 (auditoría, ítem 25): votación del ganador e historial
 * de las comparaciones (localStorage, tope de 10), y el resultado se puede
 * llevar al chat («Usar en el chat») sin copiar y pegar a mano. */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Loader2, Swords, Trophy, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Markdown } from "./markdown";
import { ModelLogo } from "./model-logo";
import { streamChat } from "@/lib/forja/chat-client";
import { useForja } from "@/lib/forja/store";
import { isFreeModel, KEYLESS_PROVIDERS } from "@/lib/forja/free-models";
import { splitModelKey } from "@/lib/forja/types";
import { separarEtiquetasPensamiento } from "@/lib/forja/razonamiento";
import type { ProviderId } from "@/lib/forja/types";
import { cn } from "@/lib/utils";
import { esClaveOpcional } from "@/lib/forja/opencode-zen";

interface LaneState {
  text: string;
  reasoning: string;
  running: boolean;
  elapsedMs?: number;
  error?: string;
}

/* ——— historial de la Arena (ítem 25) ——— */

interface RegistroArena {
  id: number;
  prompt: string;
  modelos: string[];
  /** clave del modelo votado como ganador (null hasta que se vote) */
  ganador: string | null;
  /** respuesta de cada carril, recortada — para «Usar en el chat» del historial */
  textos: Record<string, string>;
}

const HISTORIAL_KEY = "forja-arena-historial-v1";
const TOPE_REGISTROS = 10;
const TOPE_TEXTO = 4_000;

function leerHistorial(): RegistroArena[] {
  try {
    const raw = localStorage.getItem(HISTORIAL_KEY);
    const parsed = raw ? (JSON.parse(raw) as RegistroArena[]) : [];
    return Array.isArray(parsed) ? parsed.slice(0, TOPE_REGISTROS) : [];
  } catch {
    return [];
  }
}

function guardarHistorial(h: RegistroArena[]): void {
  try {
    localStorage.setItem(HISTORIAL_KEY, JSON.stringify(h.slice(0, TOPE_REGISTROS)));
  } catch {
    /* cuota llena o storage bloqueado: el historial es opcional, se pierde sin drama */
  }
}

/** Modelos gratis de proveedores conectados, listos para la Arena */
function useArenaModels(): { key: string; label: string; providerId: ProviderId; modelId: string }[] {
  const providers = useForja((s) => s.providers);
  return useMemo(() => {
    const out: { key: string; label: string; providerId: ProviderId; modelId: string }[] = [];
    for (const [pid, cfg] of Object.entries(providers) as [ProviderId, typeof providers[ProviderId]][]) {
      if (!cfg.enabled) continue;
      if (!cfg.apiKey.trim() && !KEYLESS_PROVIDERS.includes(pid) && !esClaveOpcional(pid)) continue;
      for (const m of cfg.models) {
        if (!isFreeModel(pid, m)) continue;
        out.push({ key: `${pid}::${m}`, label: m, providerId: pid, modelId: m });
      }
    }
    return out;
  }, [providers]);
}

/** Cuerpo de la Arena, sin el diálogo: lo monta ModelArenaDialog y también
 *  el panel unificado del sistema (T3, plan V6) dentro de su pestaña.
 *  Toda la lógica (selección, carrera, carriles) vive aquí.
 *
 *  `onCerrar` solo lo usa la versión con diálogo: el botón «Cerrar» del
 *  aviso de «no tienes 2 modelos gratis» no tiene sentido dentro de una
 *  pestaña. */
export function ModelArenaBody({
  initialPrompt,
  onCerrar,
  onUsarEnChat,
}: {
  initialPrompt?: string;
  onCerrar?: () => void;
  /** lleva una respuesta al compositor del chat (el diálogo cierra y pega) */
  onUsarEnChat?: (texto: string) => void;
}) {
  const providers = useForja((s) => s.providers);
  const settings = useForja((s) => s.settings);
  const models = useArenaModels();
  const freeCount = models.length;

  const [prompt, setPrompt] = useState(initialPrompt ?? "");
  const [selected, setSelected] = useState<string[]>([]);
  const [lanes, setLanes] = useState<Record<string, LaneState>>({});
  const abortRef = useRef<AbortController | null>(null);

  /* ítem 25: votación e historial */
  const [voto, setVoto] = useState<string | null>(null);
  const [historial, setHistorial] = useState<RegistroArena[]>(leerHistorial);
  /** id de la última carrera acabada: el voto se anota en SU registro */
  const carreraRef = useRef<number | null>(null);

  // al abrir, sincroniza el prompt inicial (si viene del chat)
  useEffect(() => {
    if (initialPrompt) setPrompt(initialPrompt);
  }, [initialPrompt]);

  // Desmontar aborta la carrera: cerrar el diálogo o saltar de pestaña en el
  // panel unificado dejan las comparaciones paradas en vez de huérfanas
  // (seguirían escribiendo en un carril que ya nadie ve). Para comparaciones
  // largas está la Arena propia de la barra lateral.
  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  const running = Object.values(lanes).some((l) => l.running);

  const toggle = (key: string) =>
    setSelected((cur) =>
      cur.includes(key) ? cur.filter((k) => k !== key) : cur.length >= 3 ? cur : [...cur, key]
    );

  const run = useCallback(async () => {
    const text = prompt.trim();
    if (!text) {
      toast.error("Escribe el prompt a comparar");
      return;
    }
    if (selected.length < 2) {
      toast.error("Elige al menos 2 modelos");
      return;
    }
    const controller = new AbortController();
    abortRef.current = controller;
    setVoto(null);
    setLanes(Object.fromEntries(selected.map((k) => [k, { text: "", reasoning: "", running: true }])));

    /* cada lane deja aquí su respuesta final — sin refs ni estado desfasado */
    const finales = new Map<string, string>();

    await Promise.all(
      selected.map(async (key) => {
        const split = splitModelKey(key);
        if (!split) return;
        const cfg = providers[split.providerId];
        const startedAt = Date.now();
        let acc = "";
        try {
          await streamChat({
            providerId: split.providerId,
            config: cfg,
            modelId: split.modelId,
            messages: [{ role: "user", content: text }],
            settings: { ...settings, agentMode: false },
            signal: controller.signal,
            onDelta: (t) => {
              acc = t;
              const s = separarEtiquetasPensamiento(acc);
              setLanes((cur) => ({ ...cur, [key]: { ...(cur[key] ?? { reasoning: "" }), text: s.contenido, reasoning: s.razonamiento, running: true } }));
            },
            onReasoning: (r) => {
              setLanes((cur) => ({ ...cur, [key]: { ...(cur[key] ?? { text: "" }), reasoning: r, running: true } }));
            },
            onDone: () => {},
          });
          setLanes((cur) => ({
            ...cur,
            [key]: { ...(cur[key] ?? { text: acc, reasoning: "" }), text: acc, running: false, elapsedMs: Date.now() - startedAt },
          }));
          finales.set(key, acc);
        } catch (e) {
          const msg = e instanceof Error ? e.message : String(e);
          setLanes((cur) => ({
            ...cur,
            [key]: { ...(cur[key] ?? { text: "", reasoning: "" }), text: acc, running: false, elapsedMs: Date.now() - startedAt, error: msg },
          }));
          if (acc) finales.set(key, acc);
        }
      })
    );
    abortRef.current = null;

    /* ítem 25: la carrera entra al historial al terminar (ganador pendiente
     * de voto). El prompt recortado y las respuestas también, para poder
     * llevarlas al chat más tarde sin re-preguntar. */
    const id = Date.now();
    carreraRef.current = id;
    const registro: RegistroArena = {
      id,
      prompt: text.slice(0, 300),
      modelos: selected,
      ganador: null,
      textos: Object.fromEntries(
        selected.map((k) => [k, (finales.get(k) ?? "").slice(0, TOPE_TEXTO)])
      ),
    };
    setHistorial((cur) => {
      const nuevo = [registro, ...cur.filter((r) => r.id !== id)].slice(0, TOPE_REGISTROS);
      guardarHistorial(nuevo);
      return nuevo;
    });
  }, [prompt, selected, providers, settings]);

  /** marca el favorito y lo deja anotado en el historial de la carrera */
  const votar = useCallback((key: string) => {
    setVoto(key);
    const id = carreraRef.current;
    if (id == null) return;
    setHistorial((cur) => {
      const nuevo = cur.map((r) => (r.id === id ? { ...r, ganador: key } : r));
      guardarHistorial(nuevo);
      return nuevo;
    });
    toast.success("Voto anotado", { description: "Queda en el historial de la Arena.", duration: 2500 });
  }, []);

  return (
    <>
        {freeCount < 2 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-2 px-8 py-16 text-center">
            <p className="text-sm font-medium">Necesitas al menos 2 modelos gratis conectados</p>
            <p className="text-xs text-muted-foreground">
              Conecta AiHubMix, Gemini, Groq u OpenRouter (todos tienen capa gratuita) en Ajustes →
              Proveedores y vuelve.
            </p>
            {onCerrar && (
              <Button size="sm" variant="outline" className="mt-2 h-8 text-xs" onClick={onCerrar}>
                Cerrar
              </Button>
            )}
          </div>
        ) : (
          <>
            <div className="space-y-3 border-b px-5 py-3">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={2}
                placeholder="Prompt para todos los modelos… (ej. «Explícame qué es un closure en 3 frases»)"
                className="w-full resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-forja-acento/50"
              />
              <div className="flex flex-wrap gap-1.5">
                {models.slice(0, 40).map((m) => {
                  const s = splitModelKey(m.key)!;
                  const checked = selected.includes(m.key);
                  return (
                    <label
                      key={m.key}
                      className={cn(
                        "flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11.5px] transition",
                        checked
                          ? "border-forja-acento bg-forja-acento/10 text-foreground"
                          : "border-border/60 text-muted-foreground hover:border-forja-acento/40"
                      )}
                    >
                      <Checkbox checked={checked} onCheckedChange={() => toggle(m.key)} className="size-3" />
                      <ModelLogo modelId={m.modelId} providerId={s.providerId} className="size-3.5" />
                      <span className="max-w-[220px] truncate">{m.label}</span>
                    </label>
                  );
                })}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-muted-foreground">
                  {selected.length}/3 seleccionados
                </span>
                <div className="flex gap-2">
                  {running && (
                    <Button size="sm" variant="outline" className="h-8 text-xs" onClick={() => abortRef.current?.abort()}>
                      <X className="mr-1 size-3.5" /> Detener
                    </Button>
                  )}
                  <Button
                    size="sm"
                    className="h-8 text-xs"
                    disabled={running || selected.length < 2 || !prompt.trim()}
                    onClick={() => void run()}
                  >
                    {running ? <Loader2 className="mr-1 size-3.5 animate-spin" /> : <Swords className="mr-1 size-3.5" />}
                    Comparar
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 overflow-y-auto px-4 py-3 sm:grid-cols-2 lg:grid-cols-3">
              {selected.map((key) => {
                const lane = lanes[key];
                const split = splitModelKey(key)!;
                return (
                  <div
                    key={key}
                    className={cn(
                      "flex min-h-0 flex-col rounded-xl border bg-card/40",
                      voto === key ? "border-forja-acento ring-2 ring-forja-acento/40" : "border-border/60"
                    )}
                  >
                    <div className="flex items-center gap-2 border-b border-border/50 px-3 py-2">
                      <ModelLogo modelId={split.modelId} providerId={split.providerId} className="size-4" />
                      <span className="min-w-0 flex-1 truncate text-[12px] font-medium">{split.modelId}</span>
                      {voto === key && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-forja-acento/15 px-1.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-wide text-forja-acento">
                          <Trophy className="size-3" /> Favorito
                        </span>
                      )}
                      {lane?.running && <Loader2 className="size-3.5 animate-spin text-forja-secundario" />}
                      {lane?.elapsedMs != null && !lane.running && (
                        <span className="text-[10.5px] text-muted-foreground">
                          {(lane.elapsedMs / 1000).toFixed(1)}s · {lane.text.length.toLocaleString("es")} car.
                        </span>
                      )}
                    </div>
                    <div className="min-h-0 flex-1 overflow-y-auto px-3 py-2 text-[13px]">
                      {!lane ? (
                        <p className="text-xs text-muted-foreground">Esperando…</p>
                      ) : lane.error ? (
                        <p className="whitespace-pre-wrap text-xs text-destructive">{lane.error}</p>
                      ) : lane.text ? (
                        /* v4.71.3 Fase 2 (ítem 21): plano mientras corre la lane */
                        <Markdown content={lane.text} resaltado={!lane.running} />
                      ) : (
                        <p className="text-xs italic text-muted-foreground">
                          {lane.reasoning ? "Reflexionando…" : "Generando…"}
                        </p>
                      )}
                    </div>
                    {/* ítem 25: votación y uso en el chat cuando la lane terminó.
                        En el panel unificado (sin onUsarEnChat) solo se vota. */}
                    {lane?.text && !lane.error && !lane.running && (
                      <div className="flex items-center gap-1.5 border-t border-border/50 px-3 py-2">
                        <button
                          type="button"
                          onClick={() => votar(key)}
                          aria-pressed={voto === key}
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[11px] font-medium transition",
                            voto === key
                              ? "border-forja-acento bg-forja-acento/10 text-forja-acento"
                              : "border-border/60 text-muted-foreground hover:border-forja-acento/40 hover:text-foreground"
                          )}
                        >
                          <Trophy className="size-3.5" /> {voto === key ? "Tu favorito" : "Mejor respuesta"}
                        </button>
                        {onUsarEnChat && (
                          <button
                            type="button"
                            onClick={() => onUsarEnChat(lane.text)}
                            className="ml-auto inline-flex items-center rounded-full border border-border/60 px-2 py-1 text-[11px] font-medium text-muted-foreground transition hover:border-forja-acento/40 hover:text-foreground"
                          >
                            Usar en el chat
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* ítem 25: historial de comparaciones — colapsable para no estorbar */}
            {historial.length > 0 && (
              <details className="mx-4 mb-3 rounded-xl border border-border/60 bg-card/30">
                <summary className="cursor-pointer select-none px-3 py-2 text-[12px] font-medium text-muted-foreground">
                  Historial ({historial.length}) — prompts, favoritos y respuestas
                </summary>
                <div className="max-h-52 space-y-2 overflow-y-auto px-3 pb-3">
                  {historial.map((r) => {
                    const textoGanador = r.ganador ? r.textos[r.ganador] : undefined;
                    return (
                      <div key={r.id} className="rounded-lg border border-border/50 px-3 py-2">
                        <p className="truncate text-[12px] font-medium">{r.prompt}</p>
                        <p className="mt-0.5 truncate text-[10.5px] text-muted-foreground">
                          {r.modelos.map((m) => splitModelKey(m)?.modelId ?? m).join(" · ")}
                        </p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                          {r.ganador ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-forja-acento/10 px-1.5 py-0.5 text-[10px] font-medium text-forja-acento">
                              <Trophy className="size-3" /> {splitModelKey(r.ganador)?.modelId ?? r.ganador}
                            </span>
                          ) : (
                            <span className="text-[10px] italic text-muted-foreground">sin voto</span>
                          )}
                          {onUsarEnChat && textoGanador && (
                            <button
                              type="button"
                              onClick={() => onUsarEnChat(textoGanador)}
                              className="ml-auto rounded-full border border-border/60 px-2 py-0.5 text-[10px] font-medium text-muted-foreground transition hover:border-forja-acento/40 hover:text-foreground"
                            >
                              Usar en el chat
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </details>
            )}
          </>
        )}
    </>
  );
}

/** La Arena tal como se abre desde la barra lateral: el mismo cuerpo de
 *  siempre dentro de su diálogo. */
export function ModelArenaDialog({
  open,
  onOpenChange,
  initialPrompt,
  onUsarEnChat,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  initialPrompt?: string;
  /** lleva una respuesta al compositor del chat (ítem 25) */
  onUsarEnChat?: (texto: string) => void;
}) {
  const close = () => {
    // el aborto real lo hace la limpieza del cuerpo al desmontarse; esto
    // garantiza que también se pida el cierre del diálogo
    onOpenChange(false);
  };
  return (
    <Dialog open={open} onOpenChange={(v) => (v ? onOpenChange(true) : close())}>
      <DialogContent className="flex h-[86vh] max-w-4xl flex-col gap-0 overflow-hidden p-0 sm:h-[680px]">
        <DialogHeader className="border-b px-5 py-4">
          <DialogTitle className="flex items-center gap-2 text-base">
            <Swords className="size-4 text-forja-acento" /> Arena de modelos
            <span className="rounded-full bg-forja-acento/10 px-2 py-0.5 text-[10px] font-medium text-forja-acento">
              2-3 gratis a la vez
            </span>
          </DialogTitle>
          <DialogDescription className="text-xs">
            El mismo prompt va a todos los modelos elegidos en paralelo. Compara estilo, velocidad
            y calidad — cada respuesta gasta la cuota gratis de su proveedor.
          </DialogDescription>
        </DialogHeader>
        <ModelArenaBody initialPrompt={initialPrompt} onCerrar={close} onUsarEnChat={onUsarEnChat} />
      </DialogContent>
    </Dialog>
  );
}
