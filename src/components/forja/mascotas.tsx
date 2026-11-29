"use client";
/** Forja IA — Mascotas del asistente: mini avatares con nombre, favoritos y
 * el selector (estilo de la referencia del usuario: tarjetas con estrella y
 * chip de asistente).
 *
 * Flujo de confirmación (v4.80, referencia del usuario): tocar una mascota
 * la deja PENDIENTE y cierra el diálogo — la cápsula «Cancelar / Usar en mi
 * chat» aparece entonces en la BARRA DE ACCIÓN del chat (barra-accion.tsx),
 * entre «Tu idea» y «Proyectos», que es donde la referencia la pone. Sin
 * solapes posibles: la barra es una fila flex que reparte el espacio.
 * Los favoritos van en localStorage (`forja-mascotas-favoritas`); la mascota
 * activa, en el store (`settings.mascota`).
 *
 * v4.81.0 (portada calmada): el chip «Asistente · en línea» se retira — era
 * un segundo bloque de identidad bajo la mascota grande de la portada, se
 * veía cortado tras la cabecera en móvil y solo ocupaba. La mascota grande
 * pasa a ser ella misma el acceso al selector (welcome.tsx).
 */
import { useMemo, useState } from "react";
import { Star } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useForja } from "@/lib/forja/store";
import { useIdioma } from "@/lib/forja/idioma";
import { useMascotaPendiente } from "@/lib/forja/mascota-pendiente";
import { cn } from "@/lib/utils";

/* ───────── Las mascotas (SVG planos, viewBox 64, con parpadeo) ───────── */

interface MascotaDef {
  id: string;
  name: string;
  /** color de marca para el halo del chip y la tarjeta */
  color: string;
  /** descripción corta (una palabra de carácter) */
  rasgo: string;
}

export const MASCOTAS: MascotaDef[] = [
  { id: "lumen", name: "Lumen", color: "#f97316", rasgo: "El guía de la forja" },
  { id: "tofu", name: "Tofu", color: "#ea580c", rasgo: "Dulce y constante" },
  { id: "michi", name: "Michi", color: "#0d9488", rasgo: "Curiosa y rápida" },
  { id: "luna", name: "Luna", color: "#7c3aed", rasgo: "Serena y sabia" },
  { id: "pixel", name: "Pixel", color: "#0891b2", rasgo: "Traviesa y ligera" },
  { id: "brasa", name: "Brasa", color: "#dc2626", rasgo: "Enciende ideas" },
];

export function mascotaPorId(id: string | undefined): MascotaDef {
  return MASCOTAS.find((m) => m.id === id) ?? MASCOTAS[0];
}

/** Los ojos llevan clase `mascota-ojos`: globals.css les añade el parpadeo
 * (con prefers-reduced-motion apagado, como todo el movimiento del chat). */
function Ojos({ cy = 0 }: { cy?: number }) {
  return (
    <g className="mascota-ojos" transform={cy ? `translate(0 ${cy})` : undefined}>
      <circle cx="26" cy="30" r="2.6" fill="#1f2937" />
      <circle cx="38" cy="30" r="2.6" fill="#1f2937" />
    </g>
  );
}

function Boca({ d }: { d: string }) {
  return <path d={d} fill="none" stroke="#1f2937" strokeWidth="1.6" strokeLinecap="round" />;
}

/** El dibujo de cada mascota. `lumen` reutiliza la cara del robot de Chispa
 * en miniatura para que el chip y el hero se reconozcan como el mismo. */
function DibujoMascota({ id }: { id: string }) {
  switch (id) {
    case "tofu":
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <linearGradient id="mg-tofu" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fb923c" />
              <stop offset="1" stopColor="#ea580c" />
            </linearGradient>
          </defs>
          <circle cx="17" cy="14" r="7.5" fill="url(#mg-tofu)" />
          <circle cx="47" cy="14" r="7.5" fill="url(#mg-tofu)" />
          <circle cx="17" cy="14" r="3.4" fill="#fed7aa" />
          <circle cx="47" cy="14" r="3.4" fill="#fed7aa" />
          <circle cx="32" cy="33" r="19" fill="url(#mg-tofu)" />
          <ellipse cx="32" cy="38" rx="9" ry="6.5" fill="#fed7aa" />
          <Ojos />
          <Boca d="M28.5 38.5 q3.5 3.4 7 0" />
        </svg>
      );
    case "michi":
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <linearGradient id="mg-michi" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#14b8a6" />
              <stop offset="1" stopColor="#0d9488" />
            </linearGradient>
          </defs>
          <path d="M14 22 L13 8 L25 15 Z" fill="url(#mg-michi)" />
          <path d="M50 22 L51 8 L39 15 Z" fill="url(#mg-michi)" />
          <circle cx="32" cy="34" r="18.5" fill="url(#mg-michi)" />
          <Ojos />
          <path d="M30 37 L22 39 M34 37 L42 39" stroke="#0f766e" strokeWidth="1.4" strokeLinecap="round" />
          <Boca d="M29.5 39.5 q2.5 3 5 0" />
          <ellipse cx="32" cy="40" rx="3.2" ry="2.4" fill="#99f6e4" />
        </svg>
      );
    case "luna":
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <linearGradient id="mg-luna" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#a78bfa" />
              <stop offset="1" stopColor="#7c3aed" />
            </linearGradient>
          </defs>
          <path d="M18 16 Q14 6 24 10 Z" fill="url(#mg-luna)" />
          <path d="M46 16 Q50 6 40 10 Z" fill="url(#mg-luna)" />
          <ellipse cx="32" cy="35" rx="19" ry="20" fill="url(#mg-luna)" />
          <circle cx="25.5" cy="30" r="7" fill="#f5f3ff" />
          <circle cx="38.5" cy="30" r="7" fill="#f5f3ff" />
          <circle cx="25.5" cy="30.5" r="2.8" fill="#1f2937" />
          <circle cx="38.5" cy="30.5" r="2.8" fill="#1f2937" />
          <path d="M29.5 39 L34.5 39 L32 43.5 Z" fill="#fbbf24" />
          <path d="M24 50 Q32 46 40 50" fill="none" stroke="#6d28d9" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "pixel":
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <linearGradient id="mg-pixel" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#22d3ee" />
              <stop offset="1" stopColor="#0891b2" />
            </linearGradient>
          </defs>
          <path
            d="M12 52 Q12 54 14.5 52.5 Q17 51 19 53 Q21 55 23 53 Q26 50.5 28.5 53 Q31 55 33 53 Q36 50.5 38.5 53 Q40.5 55 43 53 Q45 51 47.5 52.5 Q50 54 50 52 L50 30 Q50 12 31 12 Q12 12 12 30 Z"
            fill="url(#mg-pixel)"
          />
          <Ojos />
          <Boca d="M29 39 q3 2.6 6 0" />
          <circle cx="21" cy="36" r="2.2" fill="#a5f3fc" opacity=".8" />
          <circle cx="43" cy="36" r="2.2" fill="#a5f3fc" opacity=".8" />
        </svg>
      );
    case "brasa":
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <linearGradient id="mg-brasa" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fbbf24" />
              <stop offset=".55" stopColor="#f97316" />
              <stop offset="1" stopColor="#dc2626" />
            </linearGradient>
          </defs>
          <path
            d="M32 6 Q44 18 42 30 Q48 26 48 34 Q48 48 32 56 Q16 48 16 34 Q16 26 22 30 Q20 18 32 6 Z"
            fill="url(#mg-brasa)"
          />
          <path d="M32 22 Q38 30 35 36 Q40 34 39 40 Q38 48 32 51 Q26 48 25 40 Q24 34 29 36 Q26 30 32 22 Z" fill="#fef3c7" />
          <Ojos cy={6} />
          <Boca d="M29.5 43.5 q2.5 2.4 5 0" />
        </svg>
      );
    default:
      /* lumen: el robot de siempre, en miniatura */
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <linearGradient id="mg-lumen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fafaf9" />
              <stop offset="1" stopColor="#d6d3d1" />
            </linearGradient>
          </defs>
          <path d="M32 4 L35 12 L29 12 Z" fill="#f97316" />
          <circle cx="32" cy="15" r="3" fill="#fdba74" />
          <rect x="13" y="16" width="38" height="36" rx="12" fill="url(#mg-lumen)" />
          <rect x="19" y="23" width="26" height="21" rx="9" fill="#292524" />
          <circle cx="26.5" cy="32.5" r="2.6" fill="#fbbf24" />
          <circle cx="37.5" cy="32.5" r="2.6" fill="#fbbf24" />
          <path d="M28 38.5 q4 3 8 0" fill="none" stroke="#fbbf24" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="24" y="52" width="16" height="7" rx="3.5" fill="#a8a29e" />
        </svg>
      );
  }
}

/** Mascota en miniatura: el chip, las tarjetas y el hero usan el mismo dibujo. */
export function MiniMascota({ id, size = 36, className }: { id: string; size?: number; className?: string }) {
  return (
    <span
      className={cn("inline-flex shrink-0 items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      <DibujoMascota id={id} />
    </span>
  );
}

/* ───────── Favoritos (localStorage, sin cuentas) ───────── */

const CLAVE_FAV = "forja-mascotas-favoritas";

function leerFavoritas(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const bruto = JSON.parse(window.localStorage.getItem(CLAVE_FAV) ?? "[]");
    return Array.isArray(bruto) ? bruto.filter((x) => typeof x === "string").slice(0, MASCOTAS.length) : [];
  } catch {
    return [];
  }
}

/* ───────── El selector con la cápsula de confirmación ───────── */

export function SelectorMascotas({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const { t } = useIdioma();
  const mascotaActiva = useForja((s) => s.settings.mascota);
  const ponerPendiente = useMascotaPendiente((s) => s.poner);
  const [favoritas, setFavoritas] = useState<string[]>([]);
  /** favoritas ya cargadas para esta apertura (se recargan en cada apertura) */
  const [favCargadas, setFavCargadas] = useState(false);

  /* favoritas se leen al abrir (cliente), así no desajusta la hidratación.
     Ajuste en render — el patrón aprobado para estado derivado de props. */
  if (open && !favCargadas) {
    setFavoritas(leerFavoritas());
    setFavCargadas(true);
  } else if (!open && favCargadas) {
    setFavCargadas(false);
  }

  const orden = useMemo(() => {
    const favs = favoritas.map((id) => mascotaPorId(id));
    const resto = MASCOTAS.filter((m) => !favoritas.includes(m.id));
    return [...favs, ...resto].filter((m, i, all) => all.findIndex((x) => x.id === m.id) === i);
  }, [favoritas]);

  const alternarFavorita = (id: string) => {
    setFavoritas((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id].slice(0, 3);
      try {
        window.localStorage.setItem(CLAVE_FAV, JSON.stringify(next));
      } catch {
        /* sin storage: la preferencia vive solo en esta sesión */
      }
      return next;
    });
  };

  /** Tocar una tarjeta la deja pendiente y cierra: la cápsula de confirmación
   * aparece en la barra de acción del chat, como en la referencia. */
  const elegirPendiente = (id: string) => {
    ponerPendiente(id);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="forja-sheet-mascotas max-h-[86dvh] gap-0 overflow-hidden rounded-t-3xl p-0 sm:max-w-md sm:rounded-3xl"
        role="dialog"
      >
        <div className="border-b border-border/60 px-5 pb-3.5 pt-4">
          <DialogTitle className="dialogo-titulo">{t("mascotasTitulo")}</DialogTitle>
          <DialogDescription className="mt-1 text-[12.5px] leading-snug text-muted-foreground">
            {t("mascotasSub")}
          </DialogDescription>
        </div>

        <div className="grid max-h-[52dvh] grid-cols-2 gap-3 overflow-y-auto px-4 py-4 sm:max-h-none">
          {orden.map((m) => {
            const fav = favoritas.includes(m.id);
            const activa = m.id === mascotaActiva;
            return (
              <div
                key={m.id}
                className="forja-tarjeta-mascota lift-card relative rounded-3xl border border-border/50 p-2 transition"
              >
                <button
                  type="button"
                  onClick={() => elegirPendiente(m.id)}
                  className="flex w-full flex-col items-center gap-1.5 rounded-2xl px-2 pb-2.5 pt-3 text-center"
                  title={`${m.name} · ${m.rasgo} — ${t("usarEnMiChat")}`}
                >
                  <span
                    className="flex size-20 items-center justify-center rounded-2xl"
                    style={{ background: `color-mix(in srgb, ${m.color} 10%, var(--card))` }}
                  >
                    <MiniMascota id={m.id} size={62} />
                  </span>
                  <span className="text-[13.5px] font-semibold leading-tight">{m.name}</span>
                  <span className="text-[10.5px] leading-tight text-muted-foreground">{m.rasgo}</span>
                  {activa && (
                    <span className="mt-0.5 rounded-full bg-forja-acento/15 px-2 py-0.5 text-[10px] font-semibold text-forja-acento">
                      En mi chat
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => alternarFavorita(m.id)}
                  aria-label={fav ? t("mascotaFavoritaQuitar") : t("mascotaFavorita")}
                  aria-pressed={fav}
                  className={cn(
                    "absolute right-2 top-2 flex size-8 items-center justify-center rounded-full border border-border/60 bg-background/90 text-muted-foreground shadow-sm transition hover:text-foreground",
                    fav && "border-transparent bg-amber-100 text-amber-500 dark:bg-amber-400/20"
                  )}
                >
                  <Star className={cn("size-4", fav && "fill-amber-400 text-amber-500")} />
                </button>
              </div>
            );
          })}
        </div>

      </DialogContent>
    </Dialog>
  );
}

