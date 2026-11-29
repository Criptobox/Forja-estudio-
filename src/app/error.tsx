"use client";
/** Forja IA — Boundary de error de segmento (v4.71.3, auditoría).
 *
 * Hasta ahora un fallo de render en cualquier componente del árbol mataba la
 * página entera con la pantalla blanca de Next y sin forma de recuperarse:
 * la conversación seguía en localStorage, pero quien la usaba no lo sabía.
 *
 * Este boundary corta el daño al segmento: enseña qué pasó (con el mensaje
 * y el digest para el reporte), ofrece reintentar el segmento y salir a una
 * conversación nueva. NO toca el estado de zustand: la sesión sobrevive.
 *
 * Notas de diseño:
 * - `reset()` reintenta el render del segmento sin recargar la página.
 * - El botón «recargar» sí recarga: cubre los fallos de hidratación donde
 *   un reset a medias puede volver a caer en el mismo estado corrupto.
 * - Se registra el error por consola para que el puente de diagnóstico
 *   (diagnostics.ts) lo capture igual que el resto de errores de la app.
 */

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { RefreshCw, TriangleAlert } from "lucide-react";

export default function ErrorSegmento({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // El digest es el id que Next pone en el log del servidor: con él se
    // puede cruzar lo que vio quien usa la app con lo que quedó registrado.
    console.error("[forja] error de segmento", error.digest ?? "(sin digest)", error);
  }, [error]);

  return (
    <main
      id="contenido"
      role="alert"
      className="flex min-h-dvh flex-col items-center justify-center gap-5 bg-background px-6 text-center"
    >
      <div className="flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
        <TriangleAlert className="size-7" aria-hidden />
      </div>
      <div className="max-w-md space-y-2">
        <h1 className="text-xl font-semibold tracking-tight">Algo se torció al pintar esta vista</h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Tus conversaciones y tus claves siguen guardadas en este dispositivo: el fallo es de
          pantalla, no de datos. Puedes reintentarlo o recargar la app entera.
        </p>
      </div>
      {error.digest ? (
        <p className="font-mono text-[11px] text-muted-foreground">
          referencia: <span data-testid="error-digest">{error.digest}</span>
        </p>
      ) : null}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button onClick={reset} className="gap-1.5">
          <RefreshCw className="size-4" aria-hidden /> Reintentar
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            window.location.href = "/";
          }}
        >
          Empezar de nuevo
        </Button>
        <Button variant="ghost" onClick={() => window.location.reload()}>
          Recargar la app
        </Button>
      </div>
    </main>
  );
}
