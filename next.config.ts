import type { NextConfig } from "next";
import { execSync } from "node:child_process";
import pkg from "./package.json" with { type: "json" };

/** Commit del que salió esta build. En Vercel lo da la plataforma; en local se
 *  pregunta a git. Si no hay ninguno, se queda vacío y no se enseña nada. */
function commit(): string {
  const deVercel = process.env.VERCEL_GIT_COMMIT_SHA;
  if (deVercel) return deVercel.slice(0, 7);
  try {
    return execSync("git rev-parse --short HEAD", { encoding: "utf8" }).trim();
  } catch {
    return "";
  }
}

const nextConfig: NextConfig = {
  /* Cabeceras de seguridad (v4.71.3, auditoría S5: la app no tenía CSP).
   *
   * La CSP tiene una peculiaridad importante en esta app: la vista previa
   * (iframe con `srcdoc`) HEREDA la política del documento padre. Dentro de
   * ese iframe corre código generado que carga CDNs (Tailwind, jQuery,
   * Pyodide…), usa eval (Pyodide/WebAssembly) e importa módulos data:/blob:.
   * Así que el listado de CDNs no es arbitrario: replica la allowlist que la
   * propia app declara como «CDNs de uso común» en skill-permissions.ts,
   * añade los orígenes de Google (GIS y Drive Picker, usados por la app) y
   * deja eval/wasm solo porque el sandbox de Python no funciona sin ellos.
   *
   * Conectar a APIs es libre (https:) por diseño BYOK: quien usa la app
   * apunta su proveedor al baseUrl que quiera. Lo que sí se cierra: http
   * plano, objetos/plugin, framing ajeno y formularios a terceros.
   *
   * Sin `upgrade-insecure-requests` a propósito: reescribiría a https los
   * subrecursos http de las páginas de prueba servidas en localhost por el
   * motor (baseCdnPruebas) y rompería la vista previa en pruebas locales.
   *
   * `FORJA_CSP=off` la apaga por completo, para depurar una cabecera
   * sospechosa sin recompilar. En la APK (output export) no hay servidor
   * que sirva cabeceras: ahí no aplica y no se define. */
  ...(process.env.FORJA_ANDROID || process.env.FORJA_CSP === "off"
    ? {}
    : {
        async headers() {
          const CDNS_PREVIA = [
            "https://cdn.tailwindcss.com",
            "https://cdn.jsdelivr.net",
            "https://cdnjs.cloudflare.com",
            "https://unpkg.com",
            "https://esm.sh",
            "https://esm.run",
            "https://code.jquery.com",
            "https://ajax.googleapis.com",
            "https://storage.googleapis.com",
            "https://raw.githubusercontent.com",
          ];
          const GOOGLE_APP = [
            "https://accounts.google.com", // GIS (inicio de sesión de Drive)
            "https://apis.google.com", // Drive Picker
          ];
          const csp = [
            "default-src 'self'",
            `script-src 'self' 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval' data: blob: ${[...GOOGLE_APP, ...CDNS_PREVIA].join(" ")}`,
            `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com ${CDNS_PREVIA.join(" ")}`,
            "font-src 'self' data: https://fonts.gstatic.com",
            "img-src 'self' data: blob: https:",
            "media-src 'self' data: blob: https:",
            `connect-src 'self' https: wss:`,
            `frame-src 'self' ${GOOGLE_APP.join(" ")} https://drive.google.com`,
            "worker-src 'self' blob:",
            "object-src 'none'",
            "base-uri 'self'",
            "form-action 'self'",
            "frame-ancestors 'self'",
          ].join("; ");

          return [
            {
              source: "/:path*",
              headers: [
                { key: "Content-Security-Policy", value: csp },
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                { key: "X-Frame-Options", value: "SAMEORIGIN" },
                { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
                { key: "Strict-Transport-Security", value: "max-age=15552000" },
              ],
            },
          ];
        },
      }),
  /* «standalone» sirve para levantar el servidor por tu cuenta (npm start), y
   * es lo que se usa aquí para probar la build de verdad antes de subirla.
   *
   * En Vercel NO: allí el propio constructor hace su rastreo de archivos, y
   * los dos a la vez chocan. El síntoma exacto, del registro de Vercel:
   *
   *   Running onBuildComplete from Vercel
   *   Error: ENOENT: no such file or directory,
   *     path: '/vercel/path0/.next/next-server.js.nft.json'
   *
   * Compila entero, genera las 11 páginas, y revienta al final buscando un
   * archivo de rastreo que el modo standalone no deja donde Vercel lo espera.
   * Empezó al subir Next a 16.3.3; con 16.1.1 pasaba desapercibido.
   *
   * Vercel define VERCEL=1 en sus builds, así que ahí se apaga y en cualquier
   * otro sitio se queda como estaba. */
  ...(process.env.FORJA_ANDROID
    ? /* La APK de Android (android/forja-app) lleva la interfaz dentro, sin
       * servidor: exportación estática que la app sirve desde sus assets.
       * La lanza scripts/build-android-web.mjs, que aparta antes las rutas
       * de servidor (api/, share/), que no tienen sentido sin uno. */
      {
        output: "export" as const,
        trailingSlash: true,
        images: { unoptimized: true },
        // Los tipos ya los comprueba la build normal (y CI): aquí fallarían
        // por los tests que importan las rutas que se apartaron.
        typescript: { ignoreBuildErrors: true },
      }
    : process.env.VERCEL
      ? {}
      : { output: "standalone" as const }),
  /* La comprobación de tipos vuelve a estar encendida.
   *
   * Apagarla no era el problema: el registro de Vercel lo dejó por escrito —
   * decía «Skipping validation of types» y aun así fallaba. Lo que faltaba era
   * @types/node, que hasta a04ee29 llegaba de rebote porque bun-types lo pedía.
   * Al quitar bun-types (que no usaba nadie) se fue con él, quedó en el
   * lockfile sin que nadie lo reclamara —por eso `npm ci` aquí lo instalaba
   * igual y no había forma de reproducir el fallo— y el instalador de Vercel,
   * que sí limpia lo que sobra, lo descartó.
   *
   * Ahora está declarado en devDependencies, que es donde tenía que estar. */
  reactStrictMode: true,
  devIndicators: false,
  /* Datos de la build, para saber QUÉ copia se está usando. Sin esto no había
   * forma de distinguir un despliegue nuevo de uno servido desde la caché. */
  env: {
    NEXT_PUBLIC_FORJA_VERSION: pkg.version,
    NEXT_PUBLIC_FORJA_COMMIT: commit(),
    NEXT_PUBLIC_FORJA_BUILT: new Date().toISOString(),
  },
};

export default nextConfig;
