"use client";
/** Forja IA — Barra de acción inferior del chat (la de la referencia del
 * usuario: «Tu idea» a la izquierda, «Proyectos» a la derecha y, cuando hay
 * una mascota pendiente de confirmar, la cápsula negra «Cancelar / Usar en
 * mi chat» ENTRE ambas).
 *
 * En la referencia la cápsula flotaba ENCIMA de la barra y tapaba los dos
 * botones («se ve superpuesto»). Aquí la barra es UNA fila flex: los botones
 * laterales son `shrink-0`, la cápsula lleva `min-w-0 flex-1` y sus botones
 * `truncate`, así es geométricamente imposible que tape a nadie — con
 * pantalla estrecha las etiquetas laterales se ocultan antes de pisar.
 *
 * v4.81.0 (portada calmada): en MÓVIL la barra solo existe cuando hay
 * selección pendiente (`max-sm:hidden` sin cápsula). Sin ella duplicaba a la
 * barra de pestañas («Proyectos» ≡ «Estudio») y dejaba la portada del chat
 * con tres filas de controles apilados bajo el compositor. En escritorio
 * sigue siempre visible (ahí no hay barra de pestañas y los E2E la usan).
 *
 * Movimiento: la barra entra deslizando desde abajo, la cápsula hace pop y
 * los iconos se inclinan al pasar el puntero — todo dentro de
 * prefers-reduced-motion: no-preference (globals.css), como el resto. */

import { useRouter } from "next/navigation";
import { FolderOpen, Lightbulb } from "lucide-react";
import { mascotaPorId } from "./mascotas";
import { useMascotaPendiente } from "@/lib/forja/mascota-pendiente";
import { useForja } from "@/lib/forja/store";
import { useIdioma } from "@/lib/forja/idioma";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export function BarraAccion() {
  const { t } = useIdioma();
  const router = useRouter();
  const setSettings = useForja((s) => s.setSettings);
  const pendiente = useMascotaPendiente((s) => s.id);
  const ponerPendiente = useMascotaPendiente((s) => s.poner);

  /** «Tu idea»: lleva el foco al compositor — escribir es siempre el paso 1. */
  const irAIdea = () => {
    const textarea = document.querySelector<HTMLTextAreaElement>("[data-compositor]");
    if (textarea) {
      textarea.focus();
      // el cursor al final, como quien retoma una frase
      const largo = textarea.value.length;
      textarea.setSelectionRange(largo, largo);
    }
  };

  /** Confirma la mascota pendiente: la aplica al chat y limpia la cápsula. */
  const usarEnMiChat = () => {
    if (!pendiente) return;
    const def = mascotaPorId(pendiente);
    setSettings({ mascota: def.id });
    ponerPendiente(null);
    toast.success(t("mascotaAplicada").replace(":nombre", def.name).replace(":name", def.name));
  };

  return (
    <div
      className={cn(
        "forja-barra-accion mx-auto flex w-full max-w-[min(36rem,calc(100%-16px))] items-center gap-1 rounded-full border border-border/60 bg-card/95 p-1.5 shadow-md backdrop-blur-sm",
        // v4.81.0 (portada calmada): en móvil solo se enseña con cápsula pendiente
        !pendiente && "max-sm:hidden"
      )}
      data-testid="barra-accion"
    >
      {/* Tu idea (izquierda): bombilla + etiqueta, como la referencia */}
      <button
        type="button"
        onClick={irAIdea}
        className="flex shrink-0 flex-col items-center gap-0.5 rounded-2xl px-2.5 py-1 text-muted-foreground transition hover:text-foreground focus-visible:outline-2 focus-visible:outline-forja-acento"
        title={t("barraTuIdea")}
      >
        <Lightbulb className="forja-ba-icono size-[18px]" aria-hidden />
        <span className="max-[400px]:hidden text-[10.5px] font-semibold leading-none">
          {t("barraTuIdea")}
        </span>
      </button>

      {/* Cápsula de confirmación (centro): SOLO con selección pendiente, y
          con las dos pastillas de la referencia — sin avatar ni nombre, que
          es lo que la llenaba. min-w-0 + truncate garantizan que nunca tape
          «Tu idea» ni «Proyectos», el solape que mostraba la referencia. */}
      {pendiente && (
        <div className="forja-capsula-accion flex min-w-0 flex-1 items-center justify-between gap-1 rounded-full bg-zinc-900 p-1 text-white shadow-xl dark:bg-zinc-800">
          <button
            type="button"
            onClick={() => ponerPendiente(null)}
            className="h-9 min-w-0 truncate rounded-full bg-white/12 px-2.5 text-[12.5px] font-semibold text-white/85 transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white/60"
          >
            {t("cancelar")}
          </button>
          <button
            type="button"
            onClick={usarEnMiChat}
            className="forja-gradient-bg h-9 min-w-0 shrink-0 rounded-full px-3.5 text-[12.5px] font-bold text-forja-tinta sombra-acento transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-forja-acento"
          >
            {t("usarEnMiChat")}
          </button>
        </div>
      )}

      {/* Proyectos (derecha): carpeta + etiqueta → abre el Estudio de diseño */}
      <button
        type="button"
        onClick={() => router.push("/forja")}
        className="flex shrink-0 flex-col items-center gap-0.5 rounded-2xl px-2.5 py-1 text-muted-foreground transition hover:text-foreground focus-visible:outline-2 focus-visible:outline-forja-acento"
        title={t("barraProyectos")}
      >
        <FolderOpen className="forja-ba-icono size-[18px]" aria-hidden />
        <span className="max-[400px]:hidden text-[10.5px] font-semibold leading-none">
          {t("barraProyectos")}
        </span>
      </button>
    </div>
  );
}
