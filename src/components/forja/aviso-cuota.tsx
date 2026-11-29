"use client";
/** Forja IA — Aviso de cuota de almacenamiento (v4.71.3, auditoría).
 *
 * El store principal (store.ts) ya aguantaba el QuotaExceededError sin
 * romperse, pero lo TRAGABA: la conversación seguía en memoria, aparentaba
 * todo normal, y lo nuevo nunca llegaba a localStorage. Al recargar, el
 * usuario perdía lo que no se llegó a escribir — sin ningún aviso previo.
 *
 * Este componente convierte ese fallo en información:
 * 1. Escucha `forja:cuota-almacen`, el evento que emite safeLocalStorage
 *    cuando una escritura no cabe.
 * 2. Al montar consulta `navigator.storage.estimate()`: si el uso pasa del
 *    90% del presupuesto, avisa ANTES de que la primera escritura falle.
 *
 * El aviso se muestra como toast con id fijo (sonner no lo apila) y con un
 * refrenado de una hora: si cada escritura falla en bucle, no se vuelve a
 * avisar hasta que pase esa hora o el usuario lo cierre.
 */

import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { HardDriveDownload } from "lucide-react";

const EVENTO_CUOTA = "forja:cuota-almacen";
/** Un aviso por hora como máximo: el fallo puede repetir en cada escritura. */
const CADA_MS = 60 * 60 * 1000;
/** Umbral de precaución: por encima del 90% del presupuesto se advierte. */
const UMBRAL = 0.9;

export function AvisoCuota() {
  const ultimoAviso = useRef(0);

  useEffect(() => {
    const avisar = (uso?: number, total?: number) => {
      const ahora = Date.now();
      if (ahora - ultimoAviso.current < CADA_MS) return;
      ultimoAviso.current = ahora;
      toast.warning("El almacenamiento del navegador está lleno", {
        id: "forja-cuota",
        icon: <HardDriveDownload className="size-4" />,
        description:
          "La app sigue funcionando, pero lo nuevo NO se guarda para la próxima visita. " +
          "Borra conversaciones con adjuntos grandes (o exporta y limpia) para liberar espacio." +
          (uso !== undefined && total !== undefined
            ? ` (en uso: ${Math.round(uso / 1024 / 1024)} MB de ~${Math.round(total / 1024 / 1024)} MB)`
            : ""),
        duration: 12_000,
      });
    };

    const onEvento = () => avisar();
    window.addEventListener(EVENTO_CUOTA, onEvento);

    // Vigilancia preventiva: cuánto queda del presupuesto de origen.
    let temporizador: ReturnType<typeof setInterval> | null = null;
    const comprobar = () => {
      navigator.storage
        ?.estimate?.()
        .then((est) => {
          if (est.usage != null && est.quota != null && est.quota > 0 && est.usage / est.quota >= UMBRAL) {
            avisar(est.usage, est.quota);
          }
        })
        .catch(() => {
          /* sin estimate() (navegador antiguo): solo queda el evento */
        });
    };
    comprobar();
    // Cada 10 minutos es suficiente: la cuota no cambia cada segundo.
    temporizador = setInterval(comprobar, 10 * 60 * 1000);

    return () => {
      window.removeEventListener(EVENTO_CUOTA, onEvento);
      if (temporizador) clearInterval(temporizador);
    };
  }, []);

  return null;
}
