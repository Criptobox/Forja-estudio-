/** Forja IA — Guardián común de las rutas de servidor.
 *
 * Forja es una app de navegador, pero tiene tres rutas que corren en el
 * servidor. Cuando la despliegas en Vercel esas rutas quedan expuestas a
 * internet, y hasta ahora solo el proxy comprobaba algo — y lo que comprobaba
 * (el `Origin`) no sirve contra `curl`, que sencillamente no lo manda.
 *
 * Aquí está la política, en un solo sitio y probada:
 *
 *  - `Origin` presente y de otro host → 403. Corta el abuso desde otra web.
 *  - `FORJA_ACCESS_CODE` definido → hay que mandar `x-forja-code` con ese valor.
 *  - Rutas que tocan el disco del servidor (`/api/repos`) → en producción
 *    exigen `FORJA_ACCESS_CODE` sí o sí. Sin él la ruta queda apagada, porque
 *    abierta permite leer y escribir los repositorios que hayas clonado.
 *
 * En desarrollo local no estorba nada: sin código configurado y sin producción,
 * todo pasa igual que antes.
 */

import { createHash, timingSafeEqual } from "node:crypto";

/** Igualdad en tiempo constante (hash previo: iguala longitudes). */
function igualSeguro(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

export type GuardOutcome =
  | { ok: true }
  | { ok: false; status: number; error: string; hint?: string };

export interface GuardInput {
  /** cabecera Origin de la petición, si la hay */
  origin: string | null;
  /** cabecera Host de la petición */
  host: string | null;
  /** cabecera x-forja-code de la petición */
  code: string | null;
  /** valor de FORJA_ACCESS_CODE en el entorno, si lo hay */
  accessCode: string | null;
  /** true si NODE_ENV === "production" */
  isProduction: boolean;
  /** true para rutas que leen o escriben en el disco del servidor */
  touchesDisk?: boolean;
}

/** Decide si una petición puede seguir. Pura: se prueba sin levantar nada. */
export function evaluateGuard(input: GuardInput): GuardOutcome {
  const { origin, host, code, accessCode, isProduction, touchesDisk } = input;

  // 1. Si viene de una página web, tiene que ser la nuestra.
  if (origin) {
    let originHost: string;
    try {
      originHost = new URL(origin).host;
    } catch {
      return { ok: false, status: 403, error: "Origen no válido" };
    }
    if (!host || originHost !== host) {
      return { ok: false, status: 403, error: "Origen no permitido" };
    }
  }

  const configurado = accessCode?.trim() || null;

  // 2. Las rutas que tocan el disco no pueden quedar abiertas en producción.
  if (touchesDisk && isProduction && !configurado) {
    return {
      ok: false,
      status: 503,
      error: "Esta función está desactivada en este despliegue",
      hint:
        "Repo Studio en modo descargado lee y escribe archivos en el servidor. " +
        "Para habilitarlo define la variable de entorno FORJA_ACCESS_CODE y ponla " +
        "en Ajustes → Chat. Sin ella la ruta queda cerrada a propósito.",
    };
  }

  // 3. Con código configurado, hay que traerlo.
  if (configurado && !igualSeguro(code?.trim() ?? "", configurado)) {
    return {
      ok: false,
      status: 401,
      error: "Código de acceso requerido",
      hint: "Configúralo en Ajustes → Chat con el mismo valor que FORJA_ACCESS_CODE.",
    };
  }

  return { ok: true };
}

/** Política de builds de Repo Studio (auditoría §26).
 *
 * `build`/`buildFromFiles` ejecutan `npm/yarn/pnpm install` —es decir,
 * scripts `postinstall` de terceros— y el script `build` del proyecto, en
 * el propio servidor. El guardián de disco ya exige `FORJA_ACCESS_CODE` en
 * producción, pero demostrar que sabes el código no convierte en de fiar
 * el proyecto que se manda a construir: sigue siendo ejecución de código
 * arbitrario en la máquina que sirve la app. Así que fuera de desarrollo
 * la puerta queda CERRADA por defecto, aunque el código de acceso sea
 * correcto; un self-host que entiende y asume el riesgo puede abrirla con
 * `FORJA_ENABLE_BUILDS=1`. En desarrollo (`next dev`) todo sigue igual.
 *
 * Pura y probada: la ruta le pasa `NODE_ENV === "production"` y el valor
 * crudo de `FORJA_ENABLE_BUILDS`. */
export function evaluaBuilds(input: {
  isProduction: boolean;
  optIn: string | null;
}): GuardOutcome {
  if (!input.isProduction) return { ok: true };
  const opta = input.optIn === "1" || input.optIn === "true";
  if (opta) return { ok: true };
  return {
    ok: false,
    status: 503,
    error: "Construir está desactivado en este despliegue",
    hint:
      "Ejecutar «npm install» + build de terceros en el servidor permite código arbitrario " +
      "(postinstall). En producción solo se activa definiendo la variable de entorno " +
      "FORJA_ENABLE_BUILDS=1; en desarrollo funciona como siempre.",
  };
}

/** Lee las cabeceras de una petición y aplica la política. */
export function guardRequest(
  req: { headers: { get(name: string): string | null } },
  opts: { touchesDisk?: boolean } = {}
): GuardOutcome {
  return evaluateGuard({
    origin: req.headers.get("origin"),
    host: req.headers.get("host"),
    code: req.headers.get("x-forja-code"),
    accessCode: process.env.FORJA_ACCESS_CODE ?? null,
    isProduction: process.env.NODE_ENV === "production",
    touchesDisk: opts.touchesDisk,
  });
}

/** Respuesta lista para devolver cuando el guardián rechaza. */
export function guardResponse(outcome: Extract<GuardOutcome, { ok: false }>): Response {
  return Response.json(
    { error: outcome.error, ...(outcome.hint ? { hint: outcome.hint } : {}) },
    { status: outcome.status }
  );
}
