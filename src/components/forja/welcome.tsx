"use client";
/** Forja IA — Empty state del chat: saludo, Chispa, una pregunta y atajos en
 * píldora junto al cuadro de escribir (calmado, el compositor manda). */
import type { LucideIcon } from "lucide-react";
import {
  Bug,
  Coffee,
  Globe,
  History,
  LayoutGrid,
  Puzzle,
  Sparkles,
  Telescope,
} from "lucide-react";
import { useSyncExternalStore, useState } from "react";
import { Button } from "@/components/ui/button";
import { Chispa } from "./chispa";
import { MiniMascota, SelectorMascotas } from "./mascotas";
import { useForja } from "@/lib/forja/store";
import { useIdioma, type ClaveIdioma } from "@/lib/forja/idioma";
import { PROVIDERS } from "@/lib/forja/providers";
import { makeModelKey } from "@/lib/forja/types";
import { cn } from "@/lib/utils";

/** Un solo camino: ejemplos que se envían tal cual y funcionan SIN IA (con
 * FORJA WEB los arma el equipo con la biblioteca). Nada de abrir paneles.
 * B4: la etiqueta sale del diccionario ES/EN; el texto ENVIADO no cambia
 * nunca (es lo que el modelo recibe, en el idioma del producto).
 *
 * v4.81.0 (portada calmada): solo DOS ejemplos — en un móvil, cuatro atajos
 * + la biblioteca eran tres filas de píldoras y la portada no cabía en una
 * pantalla: se veía «super cargada» y al hacer scroll el bloque quedaba
 * cortado tras la cabecera. Dos ejemplos bastan para enseñar el camino; el
 * compositor y su «+» siguen siendo el camino universal. */
const ATAJOS: { icon: LucideIcon; color: string; label: ClaveIdioma; text: string }[] = [
  { icon: Coffee, color: "#c2410c", label: "atajoCafeteria", text: "Hazme una app para mi cafetería con pedidos" },
  { icon: Globe, color: "#2563eb", label: "atajoBarberia", text: "Hazme una web para mi barbería" },
];

/** «Buenos días / tardes / noches» según la hora del dispositivo. En el
 * servidor (y en la hidratación) dice «Hola», así no hay desajuste. */
export function saludoPorHora(hora: number): string {
  if (hora >= 6 && hora < 14) return "Buenos días";
  if (hora >= 14 && hora < 21) return "Buenas tardes";
  return "Buenas noches";
}
const sinSuscripcion = () => () => {};
function useSaludo(): string {
  return useSyncExternalStore(
    sinSuscripcion,
    () => saludoPorHora(new Date().getHours()),
    () => "Hola"
  );
}

const PILDORA =
  /* v4.71.3 (auditoría, 2.5.5 objetivos táctiles): min-h-11 = 44px en móvil.
   * Antes min-h-10 (40px), por debajo de la referencia de Apple/Android. */
  "lift-card inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border/50 bg-muted/60 px-3.5 py-2 text-[13px] font-medium text-foreground/90 backdrop-blur-sm hover:border-forja-acento/40 hover:bg-card";

/* v4.71.3 (auditoría, 3.3 móvil): en pantallas estrechas la Chispa baja de
 * tamaño para que las píldoras de atajo no queden cortadas detrás del
 * compositor (captura 3 del informe). v4.81.0: 96 → 84 px — con la portada
 * calmada todo el bloque entra en una pantalla de 390×844 sin scroll.
 * En servidor y primera pasada vale 124 y corrige al hidratar, igual que
 * el saludo por hora. */
const CHISPA_ESCRITORIO = 124;
const CHISPA_MOVIL = 84;
const suscribirEstrecho = (cambiar: () => void) => {
  const mq = window.matchMedia("(max-width: 639px)");
  mq.addEventListener("change", cambiar);
  return () => mq.removeEventListener("change", cambiar);
};
function usePantallaEstrecha(): boolean {
  return useSyncExternalStore(
    suscribirEstrecho,
    () => window.matchMedia("(max-width: 639px)").matches,
    () => false
  );
}

export function Welcome({
  onPick,
  onBiblioteca,
  onOpenSettings,
  onOpenSkills,
  recent,
  onResume,
  onOpenRadar,
  onFill,
}: {
  onPick: (text: string) => void;
  /** abre la biblioteca de diseño (bloques, paletas, letras) para armar la app a mano */
  onBiblioteca?: () => void;
  onOpenSettings: () => void;
  onOpenSkills?: () => void;
  /** última conversación con mensajes, para «Continuar» (D3, PLAN-V7) */
  recent?: { id: string; title: string } | null;
  /** reanudar esa conversación (la activa, con su contexto delante) */
  onResume?: (id: string) => void;
  /** abrir el radar de modelos gratis (su nombre accesible no puede
   * contener «Radar»: hay E2E que localizan el botón de la cabecera por
   * ese nombre sin scope y el modo estricto los mataría) */
  onOpenRadar?: () => void;
  /** rellenar el compositor SIN enviar (para el arrancador de errores) */
  onFill?: (text: string) => void;
}) {
  const providers = useForja((s) => s.providers);
  const settings = useForja((s) => s.settings);
  const setSettings = useForja((s) => s.setSettings);
  const anyProvider = PROVIDERS.some((p) => {
    const c = providers[p.id];
    return c?.enabled && (!!c.apiKey.trim() || !!p.keyless || !!p.keyOptional);
  });
  const firstReady = PROVIDERS.find((p) => {
    const c = providers[p.id];
    return c?.enabled && (!!c.apiKey.trim() || !!p.keyless || !!p.keyOptional) && c.models.length > 0;
  });

  const useFirstDefault = () => {
    if (!firstReady) return;
    setSettings({ defaultModelKey: makeModelKey(firstReady.id, providers[firstReady.id].models[0]) });
  };

  const saludo = useSaludo();
  const estrecha = usePantallaEstrecha();
  const { t } = useIdioma();
  const mascotaId = useForja((s) => s.settings.mascota);
  const [selectorAbierto, setSelectorAbierto] = useState(false);
  const mascotaPropia = mascotaId && mascotaId !== "lumen";

  return (
    /* v4.71.3 (auditoría, 3.3 móvil): overflow-x-clip en vez de overflow-hidden
       — el deco horizontal se contiene igual, pero si el bloque no cabe ya no
       se recorta detrás del compositor: crece y el scroll lo alcanza. Y el
       centrado va con my-auto (centrado seguro): si falta espacio, el bloque
       se ancla arriba y las píldoras quedan siempre al alcance, nunca
       ocultas bajo el cuadro de escribir. Los márgenes compactan solo en
       móvil (sm: conserva el aire de escritorio). */
    <div className="relative flex min-h-full flex-col items-center overflow-x-clip px-4 pb-3 pt-3 sm:pb-4 sm:pt-8">
      {/* El velo de color de arriba ya no va aquí: lo pinta la columna entera
          (chat-app.tsx) para que empiece detrás de la cabecera y no deje una
          franja de otro tono alrededor de la cápsula. */}
      <div className="relative my-auto flex w-full max-w-[34rem] flex-col items-center text-center">
        <p
          className="stagger-in text-[13px] text-muted-foreground"
          style={{ "--stagger": 0 } as React.CSSProperties}
          data-testid="saludo"
        >
          {saludo}
        </p>

        {/* v4.74.0 (pulido visual): «chispa-escenario» añade el halo de acento
            detrás de la mascota — el pseudo-elemento lo pinta globals.css.
            v4.81.0 (portada calmada): la mascota ES el chip de asistente —
            tocarla abre el selector. Antes había DOS bloques de identidad
            (mascota grande + chip «Asistente · en línea») y en móvil el chip
            quedaba cortado tras la cabecera: duplicado que solo ocupaba. */}
        <div className="stagger-in chispa-escenario mt-2 mb-3 flex flex-col items-center sm:mt-6 sm:mb-7" style={{ "--stagger": 1 } as React.CSSProperties}>
          <p className="chispa-bocadillo mb-2" aria-hidden>
            ¿Creamos algo? ✨
          </p>
          <button
            type="button"
            onClick={() => setSelectorAbierto(true)}
            title={t("cambiarMascota")}
            aria-label={t("cambiarMascota")}
            className="mascota-levita rounded-full transition active:scale-95"
          >
            {mascotaPropia ? (
              <MiniMascota id={mascotaId} size={estrecha ? CHISPA_MOVIL : CHISPA_ESCRITORIO} />
            ) : (
              <Chispa estado="inicio" size={estrecha ? CHISPA_MOVIL : CHISPA_ESCRITORIO} titulo="Lumen, el guía de Forja, te saluda" />
            )}
          </button>
          <div className="chispa-suelo" aria-hidden />
        </div>

        <h2
          className="stagger-in text-balance text-[1.6rem] font-semibold tracking-tight sm:text-[1.9rem]"
          style={{ "--stagger": 2 } as React.CSSProperties}
        >
          {t("bienvenidaTitulo")} <span className="forja-gradient-text">{t("bienvenidaTituloRemate")}</span>?
        </h2>
        <p
          className="stagger-in mx-auto mt-1.5 max-w-xs text-pretty text-[13px] leading-relaxed text-muted-foreground"
          style={{ "--stagger": 3 } as React.CSSProperties}
        >
          {t("bienvenidaSub")}
        </p>

        {!anyProvider && (
          <p
            className="stagger-in mt-3 text-[12px] text-muted-foreground"
            style={{ "--stagger": 4 } as React.CSSProperties}
          >
            {t("tienesClave")}{" "}
            <button type="button" onClick={onOpenSettings} className="font-medium text-foreground underline underline-offset-2">
              {t("conectarOpcional")}
            </button>
          </p>
        )}

        {anyProvider && !settings.defaultModelKey && firstReady && (
          <div className="mt-5">
            <Button size="sm" className="forja-gradient-bg h-8 border-0 text-forja-tinta" onClick={useFirstDefault}>
              <Sparkles className="size-3.5" /> {t("activar")} {providers[firstReady.id].models[0]}
            </Button>
          </div>
        )}
      </div>

      {/* Abajo, pegado al cuadro de escribir: los atajos y, si hay algo real
          que retomar, la fila contextual (D3, PLAN-V7). */}
      <div className="relative mt-4 w-full max-w-[34rem] space-y-2.5 sm:mt-6">
        <div
          className="stagger-in flex flex-wrap justify-center gap-1.5 sm:gap-2"
          style={{ "--stagger": 5 } as React.CSSProperties}
          aria-label={t("atajosGrupo")}
          role="group"
        >
          {ATAJOS.map((a) => (
            <button key={a.label} type="button" className={PILDORA} onClick={() => onPick(a.text)} title={a.text}>
              <a.icon className="size-4" style={{ color: a.color }} aria-hidden />
              {t(a.label)}
            </button>
          ))}
          {onBiblioteca && (
            <button
              type="button"
              className={cn(PILDORA, "border-forja-acento/40 text-forja-enlace")}
              onClick={onBiblioteca}
              title="Elige tú los bloques, las paletas y las letras: más de 500 bloques, 100 paletas y 22 tipografías, sin IA"
              data-testid="atajo-biblioteca"
            >
              <LayoutGrid className="size-4" aria-hidden />
              {t("bibliotecaDiseno")}
            </button>
          )}
        </div>

        {recent && onResume && (
          <div
            className="stagger-in flex flex-wrap justify-center gap-2"
            style={{ "--stagger": 6 } as React.CSSProperties}
          >
            <button
              type="button"
              onClick={() => onResume(recent.id)}
              title={`Volver a «${recent.title}», con su contexto delante`}
              className={cn(PILDORA, "max-w-full bg-card/70")}
            >
              <History className="size-4 shrink-0 text-orange-500" aria-hidden />
              <span className="truncate">{t("continuar")} «{recent.title}»</span>
            </button>
            {onOpenRadar && (
              <button type="button" onClick={onOpenRadar} title="Ofertas y novedades de modelos gratis" className={cn(PILDORA, "bg-card/70")}>
                <Telescope className="size-4 text-cyan-500" aria-hidden />
                {t("modelosGratisHoy")}
              </button>
            )}
            {onFill && (
              <button
                type="button"
                onClick={() =>
                  onFill(
                    "Tengo este error, ¿qué significa y cómo lo arreglo?\n\n```\n(pégalo aquí)\n```"
                  )
                }
                title="Pega un stack trace y te lo traduce"
                className={cn(PILDORA, "bg-card/70")}
              >
                <Bug className="size-4 text-red-500" aria-hidden />
                {t("descifrarError")}
              </button>
            )}
          </div>
        )}

        {onOpenSkills && anyProvider && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={onOpenSkills}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] text-muted-foreground transition hover:text-foreground"
            >
              <Puzzle className="size-3.5 text-forja-acento" />
              {t("skillsPie")}
            </button>
          </div>
        )}
      </div>

      <SelectorMascotas open={selectorAbierto} onOpenChange={setSelectorAbierto} />
    </div>
  );
}
