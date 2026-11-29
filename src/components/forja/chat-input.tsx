"use client";
/** Forja IA — Entrada de mensajes con adjuntos, documentos, hojas de cálculo,
 * comandos slash, modo imagen, biblioteca, skills, modo agente y dictado por voz.
 *
 * Las seis herramientas extra no caben al lado del texto: en el móvil el campo
 * se partía («Escribe tu men…») y el botón de enviar desaparecía. Van detrás
 * de una presilla (+) a la izquierda: al tocarla salen adjuntar, prompts,
 * skills, voz, agente e imagen.
 *
 * Escribe «/» al principio y sale el menú de comandos (filtra en vivo, se
 * maneja con flechas + Enter + Esc). */
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  Brain,
  FileText,
  FolderOpen,
  Hammer,
  ImagePlus,
  ImageIcon,
  IterationCw,
  Layers,
  Mic,
  MicOff,
  Palette,
  Plus,
  Puzzle,
  Send,
  Sparkles,
  Square,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { startDictation, speechToTextSupported } from "@/lib/forja/speech";
import { useForja } from "@/lib/forja/store";
import { useIdioma } from "@/lib/forja/idioma";
import { calcularHud, fmtTokens, type NivelCtx } from "@/lib/forja/ctx-hud";
import { resolverPlantillaMarketing } from "@/lib/forja/marketing";
import { ultimoDiseno as ultimoDisenoDe, leerMemoria } from "@/lib/forja/memoria-proyecto";
import { SlashMenu } from "./slash-menu";
import type { PestanaMovil } from "./mobile-nav";
import { teclasDeRadio } from "@/lib/forja/radio-teclado";
import {
  filterSlash,
  moveSlashIndex,
  slashQuery,
  type SlashCommand,
} from "@/lib/forja/slash";
import type { Attachment, DocText } from "@/lib/forja/types";

export function ChatInput({
  value,
  onChange,
  onSend,
  onStop,
  streaming,
  disabled,
  placeholder,
  attachments = [],
  onAttach,
  onRemoveAttachment,
  onOpenLibrary,
  onOpenSkills,
  onOpenPalette,
  agent,
  onToggleAgent,
  consensus,
  onToggleConsensus,
  imageMode,
  onToggleImageMode,
  docs = [],
  onRemoveDoc,
  onSlashCommand,
  hudCtx,
  pestanaActiva,
  onPestana,
}: {
  value: string;
  onChange: (v: string) => void;
  onSend: () => void;
  onStop: () => void;
  streaming: boolean;
  disabled?: boolean;
  /** placeholder contextual; si falta, el del diccionario ES/EN (B4) */
  placeholder?: string;
  attachments?: Attachment[];
  onAttach?: (files: File[]) => void;
  onRemoveAttachment?: (id: string) => void;
  onOpenLibrary?: () => void;
  onOpenSkills?: () => void;
  /** abre la biblioteca de diseño (paletas, bloques, letras) sin salir del chat */
  onOpenPalette?: () => void;
  /** modo agente activo (bucle plan → ejecutar → revisar) */
  agent?: boolean;
  onToggleAgent?: () => void;
  /** Consenso: varios modelos responden y uno combina lo mejor */
  consensus?: boolean;
  onToggleConsensus?: () => void;
  /** modo imagen: genera imágenes en vez de chatear */
  imageMode?: boolean;
  onToggleImageMode?: () => void;
  /** documentos adjuntos con texto extraído (PDF, TXT, CSV, XLSX…) */
  docs?: DocText[];
  onRemoveDoc?: (id: string) => void;
  /** el usuario eligió un comando del menú de «/» */
  onSlashCommand?: (cmd: SlashCommand) => void;
  /** HUD de contexto (v3.32): tokens estimados de la conversación y
   * ventana de referencia, para verlo ANTES de enviar y no después
   * de gastarlo. Sin valor, no se pinta. */
  /** `fijos`: la parte de `tokens` que es prompt de sistema y herramientas. */
  hudCtx?: { tokens: number; ventana: number; fijos?: number };
  /** v4.82.0 (referencia del usuario): los accesos móviles (Cerebro · Estudio
   * · Ecosistema) se integraron en la fila inferior del compositor y la barra
   * de 4 pestañas desapareció: mismo lugar, cero altura extra. Aquí llega
   * qué pestaña está abierta para marcarla; si falta, no se pintan. */
  pestanaActiva?: PestanaMovil;
  /** abre cada destino móvil; en modo foco no llega y los accesos no se pintan */
  onPestana?: (id: PestanaMovil) => void;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  // B4: placeholder y aria-labels del compositor salen del diccionario
  // ES/EN. El placeholder que llega por props (modo edición de la vista
  // previa, «Pide cambios para la página…») manda sobre el del diccionario.
  const { t } = useIdioma();
  const [dictating, setDictating] = useState(false);
  const dictationRef = useRef<{ stop: () => void } | null>(null);
  /** texto del input acumulado (base + fragmentos finales reconocidos) */
  const baseRef = useRef("");
  const [toolsOpen, setToolsOpen] = useState(false);

  // ——— Comandos slash ———
  /** se cierra con Esc sin borrar el texto: reabre al volver a tocar la barra */
  const [slashDismissed, setSlashDismissed] = useState(false);
  const [slashIndex, setSlashIndex] = useState(0);

  const slashRaw = slashQuery(value);
  const slashMatches = useMemo(
    () => (slashRaw === null ? [] : filterSlash(slashRaw)),
    [slashRaw]
  );
  const slashOpen = slashRaw !== null && !slashDismissed && !streaming && !disabled;

  // al cambiar lo tecleado, la selección vuelve arriba
  useEffect(() => {
    setSlashIndex(0);
  }, [slashRaw]);

  // en cuanto deja de haber barra, el Esc previo se olvida
  useEffect(() => {
    if (slashRaw === null) setSlashDismissed(false);
  }, [slashRaw]);

  const runSlash = useCallback(
    (cmd: SlashCommand) => {
      setSlashDismissed(false);
      if (cmd.kind === "plantilla" && cmd.template) {
        let tpl = cmd.template;
        // Las plantillas de marketing se resuelven AL INSERTAR: los tokens
        // salen de la dirección de diseño del proyecto si ya existe.
        if (tpl.startsWith("__MARKETING_")) {
          try {
            const st = useForja.getState();
            const sid = st.activeSessionId;
            const ultimo = sid ? ultimoDisenoDe(leerMemoria(sid)) : null;
            tpl = resolverPlantillaMarketing(tpl, undefined, ultimo);
          } catch {
            tpl = resolverPlantillaMarketing(tpl);
          }
        }
        onChange(tpl);
      } else {
        onChange("");
      }
      onSlashCommand?.(cmd);
      requestAnimationFrame(() => ref.current?.focus());
    },
    [onChange, onSlashCommand]
  );

  const resize = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "0px";
    el.style.height = Math.min(el.scrollHeight, 200) + "px";
  }, []);

  useEffect(resize, [value, resize]);

  useEffect(() => {
    if (!streaming) ref.current?.focus();
  }, [streaming]);

  // detiene el dictado si el componente se desmonta
  useEffect(() => () => dictationRef.current?.stop(), []);

  const toggleDictation = useCallback(() => {
    if (dictating) {
      dictationRef.current?.stop();
      return;
    }
    if (!speechToTextSupported()) {
      toast.error("Tu navegador no soporta dictado por voz", {
        description: "Prueba Chrome, Edge o Safari.",
      });
      return;
    }
    baseRef.current = value ? value.replace(/\s+$/, "") + " " : "";
    setDictating(true);
    setToolsOpen(true);
    dictationRef.current = startDictation({
      onFinal: (text) => {
        const next = (baseRef.current + text).trimStart();
        baseRef.current = next ? next.replace(/\s+$/, "") + " " : "";
        onChange(next);
      },
      onPartial: (text) => {
        if (text) onChange(baseRef.current + text);
      },
      onError: (msg) => toast.error(msg),
      onEnd: () => {
        setDictating(false);
        dictationRef.current = null;
      },
    });
  }, [dictating, value, onChange]);

  const keyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Con el menú de comandos abierto, las flechas y Enter son suyos
    if (slashOpen && slashMatches.length) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        setSlashIndex((i) => moveSlashIndex(i, e.key === "ArrowDown" ? 1 : -1, slashMatches.length));
        return;
      }
      if (e.key === "Tab" || (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing)) {
        e.preventDefault();
        runSlash(slashMatches[Math.min(slashIndex, slashMatches.length - 1)]);
        return;
      }
    }
    if (slashOpen && e.key === "Escape") {
      e.preventDefault();
      setSlashDismissed(true);
      return;
    }
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      if (!streaming && !disabled) onSend();
    }
  };

  const onPaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const files = Array.from(e.clipboardData?.files ?? []).filter((f) => f.type.startsWith("image/"));
    if (files.length && onAttach) {
      e.preventDefault();
      onAttach(files);
    }
  };

  const hasAttachments = attachments.length > 0;
  const hasDocs = docs.length > 0;
  const canSend = !streaming && !disabled && (value.trim().length > 0 || hasAttachments || hasDocs);
  const hayModo = !!(agent || imageMode || dictating || consensus);

  const outputStyle = useForja((st) => st.settings.outputStyle);
  const setSettings = useForja((st) => st.setSettings);
  const ESTILOS = [
    { v: "normal" as const, label: "Normal", hint: "Equilibrado" },
    { v: "conciso" as const, label: "Conciso", hint: "Sin relleno ni preámbulos" },
    { v: "detallado" as const, label: "Detallado", hint: "Explica el razonamiento paso a paso" },
  ];

  return (
    <div className="safe-bottom pointer-events-auto sticky bottom-0 z-10 px-3 pb-3 pt-2 sm:px-6">
      <div className="mx-auto max-w-3xl">
        {slashOpen && (
          <SlashMenu
            commands={slashMatches}
            index={Math.min(slashIndex, Math.max(0, slashMatches.length - 1))}
            onPick={runSlash}
            onHover={setSlashIndex}
          />
        )}
        {/* Carcasa degradada (referencia del usuario: tarjeta aurora detrás
            del cuadro de escribir) + tarjeta interior cristal. La subida es
            animada pero reduced-motion la apaga (globals.css). El foco lo
            pinta .forja-compositor-card (globals.css): borde neutro más
            marcado — nada del acento, que aquí leía como rectángulo naranja. */}
        <div className={cn("forja-compositor-hero forja-anim-sube", disabled && "opacity-60")}>
        <div
          className={cn(
            "forja-compositor-card glass raise flex flex-col gap-1.5 rounded-3xl border border-border/60 p-2 transition"
          )}
        >
          {/* Documentos adjuntos (PDF/TXT con texto extraído) */}
          {hasDocs && (
            <div className="flex gap-2 overflow-x-auto px-1 pb-0.5 pt-1">
              {docs.map((d) => (
                <div
                  key={d.id}
                  className="group relative flex shrink-0 items-center gap-2 rounded-lg border border-border/60 bg-muted/40 px-2.5 py-2"
                  title={`${d.name} · ${d.chars.toLocaleString("es")} caracteres extraídos`}
                >
                  <FileText className="size-4 text-forja-secundario" />
                  <div className="min-w-0">
                    <p className="max-w-[140px] truncate text-[11.5px] font-medium">{d.name}</p>
                    <p className="text-[10px] text-muted-foreground">{d.chars.toLocaleString("es")} car.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveDoc?.(d.id)}
                    aria-label={`Quitar ${d.name}`}
                    className="relative -mr-1 -mt-6 flex size-5 after:absolute after:-inset-1.5 after:content-[''] items-center justify-center rounded-full border border-border bg-background text-foreground shadow-sm transition hover:bg-destructive hover:text-white"
                  >
                    <X className="size-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Miniaturas de imágenes adjuntas.
              Estas son imágenes recién añadidas que aún no se han enviado:
              `fileToAttachment` las devuelve con `dataUrl` ya relleno, así
              que no hace falta resolverlas desde IndexedDB aquí. */}
          {hasAttachments && (
            <div className="flex gap-2 overflow-x-auto px-1 pb-0.5 pt-1">
              {attachments.map((a) => (
                <div key={a.id} className="group relative shrink-0">
                  {a.dataUrl ? (
                    <img
                      src={a.dataUrl}
                      alt={a.name}
                      width={64}
                      height={64}
                      className="size-16 rounded-lg border border-border/60 object-cover"
                    />
                  ) : (
                    <div
                      className="size-16 animate-pulse rounded-lg border border-border/60 bg-muted/60"
                      aria-label={a.name}
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => onRemoveAttachment?.(a.id)}
                    aria-label={`Quitar ${a.name}`}
                    className="absolute -right-1.5 -top-1.5 flex size-5 after:absolute after:-inset-1.5 after:content-[''] items-center justify-center rounded-full border border-border bg-background text-foreground shadow-sm transition hover:bg-destructive hover:text-white"
                  >
                    <X className="size-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <input
            ref={fileRef}
            type="file"
            accept="image/*,application/pdf,.zip,.txt,.md,.csv,.tsv,.xlsx,.xls,.js,.mjs,.cjs,.ts,.tsx,.jsx,.html,.htm,.css,.scss,.json,.xml,.yml,.yaml,.toml,.ini,.py,.rb,.php,.java,.kt,.go,.rs,.c,.h,.cpp,.cs,.swift,.sh,.sql,.vue,.svelte,.log,.diff,.patch,text/csv,text/tab-separated-values,application/zip,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            multiple
            className="hidden"
            onChange={(e) => {
              const files = Array.from(e.target.files ?? []);
              if (files.length) onAttach?.(files);
              e.target.value = "";
            }}
          />

          {toolsOpen && (
            <div
              id="forja-chat-tools"
              className="flex gap-0.5 overflow-x-auto px-0.5"
              role="toolbar"
              aria-label="Opciones del chat"
            >
              <Tool
                caption="Adjuntar"
                label="Adjuntar archivos, código o un ZIP"
                title="Imágenes, PDF, código, hojas de cálculo y ZIP (un ZIP se abre entero aquí; nada sale de tu dispositivo)"
                disabled={streaming || disabled}
                onClick={() => fileRef.current?.click()}
              >
                <ImagePlus className="size-4" />
              </Tool>
              <Tool
                caption="Skills"
                label="Abrir skills"
                title="Skills"
                disabled={streaming}
                onClick={onOpenSkills}
              >
                <Puzzle className="size-4" />
              </Tool>
              <Tool
                caption="Agente"
                label="Modo agente"
                title="Modo agente: bucle plan → ejecutar → revisar"
                disabled={streaming}
                pressed={!!agent}
                activeClass="bg-forja-acento/10 text-forja-acento hover:bg-forja-acento/15 hover:text-forja-acento"
                onClick={onToggleAgent}
              >
                <IterationCw className="size-4" />
              </Tool>
              <Tool
                caption="Consenso"
                label="Modo consenso"
                title="Consenso: varios modelos responden a la vez y uno combina lo mejor de todos"
                disabled={streaming}
                pressed={!!consensus}
                activeClass="bg-forja-secundario/10 text-forja-secundario hover:bg-forja-secundario/15 hover:text-forja-secundario"
                onClick={onToggleConsensus}
              >
                <Users className="size-4" />
              </Tool>
              <Tool
                caption="Imagen"
                label="Modo imagen"
                title="Modo imagen: describe lo que quieres ver y se generará (gratis, sin clave)"
                disabled={streaming}
                pressed={!!imageMode}
                activeClass="bg-forja-terciario/10 text-forja-terciario hover:bg-forja-terciario/15 hover:text-forja-terciario"
                onClick={onToggleImageMode}
              >
                <ImageIcon className="size-4" />
              </Tool>
            </div>
          )}

          {/* Destello + texto (referencia: «✨ ¿Qué vamos a diseñar hoy?…»). */}
          <div className="flex items-start gap-1.5 px-1 pt-1">
            <Sparkles className="mt-2.5 size-4 shrink-0 text-forja-acento/80" aria-hidden />
            <textarea
              ref={ref}
              data-compositor
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onKeyDown={keyDown}
              onPaste={onPaste}
              placeholder={placeholder ?? t("placeholderMensaje")}
              aria-label={t("mensajeAria")}
              rows={1}
              disabled={disabled}
              aria-controls={slashOpen ? "forja-slash-menu" : undefined}
              className="max-h-[200px] min-h-[40px] min-w-0 flex-1 resize-none bg-transparent px-1 py-2 text-[16px] leading-relaxed outline-none placeholder:text-muted-foreground/70 disabled:cursor-not-allowed sm:text-sm"
            />
          </div>

          {/* Fila de círculos (referencia: +, carpeta, paleta, voz) y el
              enviar redondo oscuro con el aro del acento a la derecha. */}
          <div className="flex items-center gap-1 px-1 pb-1">
            <button
              type="button"
              onClick={() => setToolsOpen((v) => !v)}
              aria-expanded={toolsOpen}
              aria-controls="forja-chat-tools"
              title={toolsOpen ? t("ocultarOpciones") : t("masOpciones")}
              aria-label={toolsOpen ? t("ocultarOpciones") : t("masOpciones")}
              className={cn(
                CIRCULO,
                toolsOpen && "border-forja-acento/40 bg-muted text-foreground",
                hayModo && "ring-2 ring-forja-acento/35"
              )}
            >
              <Plus className={cn("size-4 transition-transform duration-200", toolsOpen && "rotate-45")} />
              {hayModo && (
                <span className="absolute right-0.5 top-0.5 flex gap-0.5">
                  {agent && <span className="size-1.5 rounded-full bg-forja-acento" />}
                  {imageMode && <span className="size-1.5 rounded-full bg-forja-terciario" />}
                  {consensus && <span className="size-1.5 rounded-full bg-forja-secundario" />}
                  {dictating && <span className="size-1.5 animate-pulse rounded-full bg-red-500" />}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={onOpenLibrary}
              title="Biblioteca de prompts"
              aria-label="Abrir biblioteca de prompts"
              disabled={streaming}
              className={cn(CIRCULO, "disabled:pointer-events-none disabled:opacity-40")}
            >
              <FolderOpen className="size-4" />
            </button>
            <button
              type="button"
              onClick={onOpenPalette}
              title="Biblioteca de diseño: paletas, bloques y letras"
              aria-label="Abrir biblioteca de diseño"
              disabled={streaming || !onOpenPalette}
              className={cn(CIRCULO, "disabled:pointer-events-none disabled:opacity-40")}
            >
              <Palette className="size-4" />
            </button>
            <button
              type="button"
              onClick={toggleDictation}
              title={dictating ? t("detenerGeneracion") : "Dictar por voz"}
              aria-label={dictating ? "Detener dictado" : "Dictar por voz"}
              aria-pressed={dictating}
              disabled={streaming}
              className={cn(
                CIRCULO,
                "disabled:pointer-events-none disabled:opacity-40",
                dictating && "border-red-400/60 bg-red-500/10 text-red-500"
              )}
            >
              {dictating ? <MicOff className="size-4 animate-pulse" /> : <Mic className="size-4" />}
            </button>
            <span className="flex-1" aria-hidden />
            {streaming ? (
              <Button
                size="icon"
                onClick={onStop}
                className="size-12 shrink-0 rounded-full border-0 bg-zinc-900 text-white shadow-lg ring-[3px] ring-forja-acento/70 ring-offset-2 ring-offset-card hover:bg-zinc-800 sm:size-11"
                title={t("detenerGeneracion")}
                aria-label={t("detenerGeneracion")}
              >
                <Square className="size-4 fill-current" />
              </Button>
            ) : (
              <Button
                size="icon"
                onClick={onSend}
                disabled={!canSend}
                className="forja-enviar sombra-acento size-12 shrink-0 rounded-full border-0 bg-zinc-900 text-white ring-[3px] ring-forja-acento/70 ring-offset-2 ring-offset-card hover:bg-zinc-800 disabled:opacity-40 sm:size-11"
                title={`${t("enviarMensaje")} (Enter)`}
                aria-label={t("enviarMensaje")}
              >
                <Send className="size-[18px] -translate-x-px translate-y-px" />
              </Button>
            )}
          </div>
        </div>
        </div>
        {/* Estilo de salida, aquí y no en Ajustes.
         *
         * Es lo que más se cambia sobre la marcha —una respuesta la quieres
         * corta y la siguiente explicada—, y estaba en un diálogo a tres
         * clics. Aquí se cambia sin salir de lo que estás escribiendo. */}
        <div className="mt-1.5 flex items-center justify-between gap-2">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            {/* Accesos móviles integrados (referencia del usuario, v4.82.0):
                donde estaba la barra de 4 pestañas ahora no hay nada — estos
                tres círculos ocupan la fila que ya existía bajo el campo.
                «Crear» no lleva botón: el compositor ES Crear. Los nombres
                accesibles conservan el prefijo «Pestaña»: hay E2E que buscan
                por «Pestaña Cerebro», «Pestaña Ecosistema», etc. */}
            {onPestana && (
              <div
                role="group"
                aria-label={t("navegacionPrincipal")}
                className="flex shrink-0 items-center gap-0.5 lg:hidden"
              >
                {(
                  [
                    { id: "cerebro", label: "pestanaCerebro", icon: <Brain className="size-4" /> },
                    { id: "estudio", label: "pestanaEstudio", icon: <Hammer className="size-4" /> },
                    { id: "ecosistema", label: "pestanaEcosistema", icon: <Layers className="size-4" /> },
                  ] as { id: PestanaMovil; label: Parameters<typeof t>[0]; icon: ReactNode }[]
                ).map((p2) => {
                  const activa = pestanaActiva === p2.id;
                  return (
                    <button
                      key={p2.id}
                      type="button"
                      onClick={() => onPestana(p2.id)}
                      aria-label={`${t("pestana")} ${t(p2.label)}`}
                      aria-current={activa ? "page" : undefined}
                      title={t(p2.label)}
                      className={cn(CIRCULO, "size-9 sm:size-9", activa && "border-forja-acento/40 bg-muted text-foreground ring-2 ring-forja-acento/35")}
                    >
                      {p2.icon}
                    </button>
                  );
                })}
              </div>
            )}
            <p className="hidden min-w-0 flex-1 truncate text-[11px] text-muted-foreground/60 sm:block">
              Enter envía · «/» abre los comandos · Pega un enlace de GitHub para abrirlo
            </p>
            {/* HUD de contexto (v3.32): estimación honesta (≈, chars/4) contra
             * una ventana de REFERENCIA ajustable en Ajustes — no un dato del
             * proveedor. Se pinta con la conversación ya empezada. */}
            {/* Solo con conversación: lo fijo sin nada escrito no es nada que medir. */}
            {hudCtx && hudCtx.tokens - (hudCtx.fijos ?? 0) > 0 && (
              <HudCtx tokens={hudCtx.tokens} ventana={hudCtx.ventana} fijos={hudCtx.fijos} />
            )}
          </div>
          <div
            role="radiogroup"
            aria-label="Estilo de respuesta"
            onKeyDown={(ev) =>
              teclasDeRadio(
                ev,
                ESTILOS.map((x) => x.v),
                ESTILOS.findIndex((x) => x.v === outputStyle),
                (v) => setSettings({ outputStyle: v })
              )
            }
            className="flex shrink-0 items-center gap-0.5 rounded-lg bg-muted/40 p-0.5"
          >
            {ESTILOS.map((e) => {
              const activo = outputStyle === e.v;
              // Ajustes antiguos sin estilo: «Normal» hace de elegido para que
              // el grupo siga teniendo una parada de Tab.
              const tabulable = activo || (!ESTILOS.some((x) => x.v === outputStyle) && e.v === "normal");
              return (
                <button
                  key={e.v}
                  type="button"
                  role="radio"
                  aria-checked={activo}
                  tabIndex={tabulable ? 0 : -1}
                  onClick={() => setSettings({ outputStyle: e.v })}
                  title={e.hint}
                  className={cn(
                    "rounded-md px-2 py-1 text-[10.5px] font-medium transition",
                    activo
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {e.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Medidor de contexto del compositor (idea D4 del PLAN-V7).
 *
 * Tres estados (ok / aviso ≥80% / rojo ≥95%) con el mismo lenguaje visual
 * que los chips de estado de la cabecera. El título explica qué es la
 * cifra y dónde se ajusta la ventana, para que nadie tome un «62%» por
 * un dato medido del proveedor. */
function HudCtx({ tokens, ventana, fijos = 0 }: { tokens: number; ventana: number; fijos?: number }) {
  const { pct, nivel } = calcularHud(tokens, ventana);
  const color: Record<NivelCtx, string> = {
    ok: "text-muted-foreground/70",
    aviso: "text-amber-500 dark:text-amber-400",
    rojo: "text-red-500 dark:text-red-400",
  };
  const barra: Record<NivelCtx, string> = {
    ok: "bg-forja-acento/60",
    aviso: "bg-amber-500",
    rojo: "bg-red-500",
  };
  const aviso =
    nivel === "rojo"
      ? " · casi lleno: hilo nuevo o resumen"
      : nivel === "aviso"
        ? " · considera comprimir"
        : "";
  return (
    <div
      className="flex shrink-0 items-center gap-1.5"
      title={
        `Lo que viaja en cada mensaje: ≈${fmtTokens(tokens)} tokens` +
        (fijos > 0
          ? ` (≈${fmtTokens(fijos)} de instrucciones fijas —prompt de sistema, skills y, con el agente, herramientas— y ≈${fmtTokens(Math.max(0, tokens - fijos))} de conversación)`
          : "") +
        ` contra tu ventana de referencia de ${fmtTokens(ventana)} tokens. Es una estimación local, no un dato del proveedor.${aviso}`
      }
      aria-label={`Contexto estimado: ${pct} por ciento de la ventana`}
    >
      <span className={cn("font-mono text-[10px] tabular-nums", color[nivel])}>
        ctx ≈{fmtTokens(tokens)} · {pct.toLocaleString("es")}%
      </span>
      <span
        aria-hidden="true"
        className="h-1 w-10 overflow-hidden rounded-full bg-muted"
      >
        <span
          className={cn("block h-full w-full origin-left rounded-full transition-transform", barra[nivel])}
          style={{ transform: `scaleX(${Math.min(100, pct) / 100})` }}
        />
      </span>
    </div>
  );
}

/** Botones circulares del compositor (referencia del usuario): 44 px en
 * móvil (44 px de objetivo táctil) y 40 px en escritorio. */
const CIRCULO =
  "relative flex size-11 shrink-0 items-center justify-center rounded-full border border-border/60 bg-card/80 text-muted-foreground transition hover:bg-muted hover:text-foreground sm:size-10";

function Tool({
  caption,
  label,
  title,
  onClick,
  disabled,
  pressed,
  activeClass,
  children,
}: {
  caption: string;
  label: string;
  title: string;
  onClick?: () => void;
  disabled?: boolean;
  pressed?: boolean;
  activeClass?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      aria-label={label}
      aria-pressed={pressed}
      className={cn(
        "flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-xl px-1 py-2.5 text-muted-foreground transition hover:bg-muted/80 hover:text-foreground disabled:pointer-events-none disabled:opacity-40",
        pressed && (activeClass ?? "bg-muted text-foreground")
      )}
    >
      {children}
      <span className="text-[9.5px] font-medium leading-none">{caption}</span>
    </button>
  );
}
