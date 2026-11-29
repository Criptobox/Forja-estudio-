"use client";
/** Forja IA — Boundary de error GLOBAL (v4.71.3, auditoría).
 *
 * Es el último chaleco: solo salta si lo que falla es el layout raíz
 * (layout.tsx) o el ThemeProvider — cosas que el boundary de segmento
 * (error.tsx) no puede cubrir porque viven por encima de él.
 *
 * Diferencias que importan y no son casuales:
 * - Debe traer sus PROPIOS tags <html> y <body>: aquí el layout raíz ya
 *   murió, así que nadie más los pinta.
 * - NO carga globals.css (no se puede importar CSS desde aquí en Next):
 *   los estilos van inline, lo mínimo para que no sea una pantalla blanca.
 * - `reset()` es lo único que puede intentar recuperar el árbol sin
 *   recargar; si el layout vuelve a fallar, la página se queda en este
 *   aviso en vez de en blanco, que es el objetivo.
 */

import { useEffect } from "react";

export default function ErrorGlobal({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[forja] error global", error.digest ?? "(sin digest)", error);
  }, [error]);

  return (
    <html lang="es">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b0d12",
          color: "#f4f1ed",
          fontFamily: "system-ui, sans-serif",
          padding: "24px",
          textAlign: "center",
        }}
      >
        <main role="alert" style={{ maxWidth: "30rem", display: "grid", gap: "16px" }}>
          <h1 style={{ fontSize: "1.25rem", fontWeight: 600, margin: 0 }}>
            Forja no pudo arrancar
          </h1>
          <p style={{ fontSize: "0.875rem", lineHeight: 1.6, margin: 0, opacity: 0.75 }}>
            Falló algo por encima de la interfaz. Tus datos siguen en el dispositivo. Recarga la
            página para volver a intentarlo; si sigue fallando, el digest de abajo ayuda a
            encontrar la causa.
          </p>
          {error.digest ? (
            <p style={{ fontFamily: "monospace", fontSize: "11px", margin: 0, opacity: 0.6 }}>
              referencia: {error.digest}
            </p>
          ) : null}
          <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={reset}
              style={{
                background: "#f97316",
                color: "#0d0e14",
                border: "none",
                borderRadius: "10px",
                padding: "8px 16px",
                fontSize: "0.875rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Reintentar
            </button>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{
                background: "transparent",
                color: "#f4f1ed",
                border: "1px solid #292f3d",
                borderRadius: "10px",
                padding: "8px 16px",
                fontSize: "0.875rem",
                cursor: "pointer",
              }}
            >
              Recargar
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
