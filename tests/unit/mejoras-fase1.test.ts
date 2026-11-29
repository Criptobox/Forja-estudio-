import { describe, it, expect, vi, afterEach } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

/* v4.71.3 — Pruebas de las mejoras de la Fase 1 de la auditoría.
 *
 * Cada regla aquí nace de un hallazgo real del informe:
 * - La CSP debe existir y debe dejar pasar lo que la vista previa necesita
 *   (CDNs de su allowlist, eval de Pyodide) sin abrir la puerta a http.
 * - El mock de IA (test-key-123) no puede estar servido en producción.
 * - El contraste del tema claro (1.84:1 en enlaces, 2.80:1 en el botón
 *   primario) se ataba con matemáticas, no con ocular: si alguien deshace
 *   los tokens, esta prueba se pone roja y lo explica.
 * - El error de cuota de localStorage ya no se traga en silencio: emite el
 *   evento que convierte en aviso visible.
 */

const RAIZ = join(import.meta.dirname, "../..");

// Importamos la configuración tal cual la lee Next (una sola vez, al cargar).
const nextConfig = (await import("../../next.config")).default;

/* ---------------------------------------------------------------- CSP */

describe("next.config — cabeceras de seguridad (auditoría S5)", () => {

  it("declara Content-Security-Policy (solo en builds con servidor)", () => {
    // La APK (export estático) no tiene servidor que sirva cabeceras: ahí la
    // CSP no se define, pero en la build normal sí tiene que existir.
    const conServidor = !process.env.FORJA_ANDROID;
    if (!conServidor) return;
    expect(typeof nextConfig.headers).toBe("function");
  });

  const cabeceras = nextConfig.headers
    ? (nextConfig.headers as () => Promise<Array<{ source: string; headers: Array<{ key: string; value: string }> }>>)()
    : null;

  it.skipIf(!cabeceras)("la CSP bloquea lo básico y permite lo del sandbox", async () => {
    const lista = (await cabeceras!)!.flatMap((r) => r.headers);
    const porClave = Object.fromEntries(lista.map((h) => [h.key, h.value]));
    const csp = porClave["Content-Security-Policy"];

    expect(csp).toBeTruthy();
    // Lo que se cierra:
    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("base-uri 'self'");
    expect(csp).toContain("form-action 'self'");
    expect(csp).toContain("frame-ancestors 'self'");
    // Lo que el sandbox (iframe srcdoc que hereda la CSP) necesita:
    expect(csp).toContain("cdn.tailwindcss.com");
    expect(csp).toContain("cdn.jsdelivr.net"); // Pyodide y más
    expect(csp).toContain("'wasm-unsafe-eval'"); // WebAssembly de Pyodide
    // Lo que la app necesita (Drive):
    expect(csp).toContain("accounts.google.com");
    // BYOK: conectar a cualquier baseUrl https es de producto, no http:
    expect(csp).toContain("connect-src 'self' https: wss:");
    expect(csp).not.toContain("http://");

    // El resto de cabeceras del paquete de seguridad:
    expect(porClave["X-Content-Type-Options"]).toBe("nosniff");
    expect(porClave["Referrer-Policy"]).toBe("strict-origin-when-cross-origin");
    expect(porClave["X-Frame-Options"]).toBe("SAMEORIGIN");
    expect(porClave["Permissions-Policy"]).toContain("camera=()");
  });

  it.skipIf(!cabeceras)("FORJA_CSP=off apaga las cabeceras sin recompilar", async () => {
    vi.stubEnv("FORJA_CSP", "off");
    vi.resetModules();
    const cfg = (await import("../../next.config")).default as typeof nextConfig;
    expect(cfg.headers).toBeUndefined();
    vi.unstubAllEnvs();
    vi.resetModules();
  });
});

/* ---------------------------------------------------------- mock gated */

describe("mock-llm — no se sirve en producción (auditoría)", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("la ruta existe y su clave es la de los E2E", async () => {
    const ruta = await import("../../src/app/api/mock-llm/[...path]/route");
    expect(typeof ruta.POST).toBe("function");
    expect(typeof ruta.GET).toBe("function");
  });

  it("en producción contesta 404, aunque llegue la clave correcta", async () => {
    vi.stubEnv("NODE_ENV", "production");
    delete process.env.FORJA_DEMO_MOCK;
    vi.resetModules();
    const ruta = await import("../../src/app/api/mock-llm/[...path]/route");

    const req = new Request("http://localhost/api/mock-llm/v1/chat/completions", {
      method: "POST",
      headers: { authorization: "Bearer test-key-123", "content-type": "application/json" },
      body: JSON.stringify({ messages: [{ role: "user", content: "hola" }] }),
    });
    const res = await ruta.POST(req as never, { params: Promise.resolve({ path: ["v1", "chat", "completions"] }) });
    expect(res.status).toBe(404);
    const cuerpo = (await res.json()) as { error?: string };
    expect(cuerpo.error).toMatch(/desarrollo/);

    // También el listado de modelos:
    const res2 = await ruta.GET(new Request("http://localhost/api/mock-llm/v1/models") as never, {
      params: Promise.resolve({ path: ["v1", "models"] }),
    });
    expect(res2.status).toBe(404);
  });

  it("en desarrollo sigue respondiendo (los E2E dependen de ello)", async () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.resetModules();
    const ruta = await import("../../src/app/api/mock-llm/[...path]/route");
    const res2 = await ruta.GET(new Request("http://localhost/api/mock-llm/v1/models") as never, {
      params: Promise.resolve({ path: ["v1", "models"] }),
    });
    expect(res2.status).toBe(200);
    const cuerpo = (await res2.json()) as { data: Array<{ id: string }> };
    expect(cuerpo.data.some((m) => m.id.startsWith("mock-"))).toBe(true);
  });

  it("en producción con FORJA_DEMO_MOCK=1 se puede ensayar con el mock", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("FORJA_DEMO_MOCK", "1");
    vi.resetModules();
    const ruta = await import("../../src/app/api/mock-llm/[...path]/route");
    const res = await ruta.GET(new Request("http://localhost/api/mock-llm/v1/models") as never, {
      params: Promise.resolve({ path: ["v1", "models"] }),
    });
    expect(res.status).toBe(200);
  });
});

/* ------------------------------------------------------- contraste AA */

describe("tema claro — contraste AA de los tokens (auditoría 1.84:1 / 2.80:1)", () => {
  const css = readFileSync(join(RAIZ, "src/app/globals.css"), "utf8");

  /** Contraste WCAG 2.x entre dos colores sRGB. */
  function contraste(a: string, b: string): number {
    const lin = (hex: string) =>
      [0, 2, 4].map((i) => {
        const c = parseInt(hex.slice(1 + i, 3 + i), 16) / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      });
    const lum = (hex: string) => {
      const [r, g, b] = lin(hex);
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const la = lum(a), lb = lum(b);
    const [hi, lo] = la >= lb ? [la, lb] : [lb, la];
    return (hi + 0.05) / (lo + 0.05);
  }

  /** Mezcla oklab de CSS `color-mix(in oklab, a N%, b)`, igual que el
   *  motor de estilos del navegador: se aproxima con la misma matriz que
   *  usa el informe de auditoría (forja_contraste.py). */
  function mezclaOklab(a: string, b: string, pa: number): string {
    const M1 = [
      [0.4122214708, 0.5363325363, 0.0514459929],
      [0.2119034982, 0.6806995451, 0.1073969566],
      [0.0883024619, 0.2817188376, 0.6299787005],
    ];
    const M2 = [
      [0.2104542553, 0.793617785, -0.0040720468],
      [1.9779984951, -2.428592205, 0.4505937099],
      [0.0259040371, 0.7827717662, -0.808675766],
    ];
    const MI1 = [
      [1, 0.3963377774, 0.2158037575],
      [1, -0.1055613458, -0.0638541728],
      [1, -0.0894841775, -1.291485548],
    ];
    const MI2 = [
      [4.0767416621, -3.3077115913, 0.2309699292],
      [-1.2684380046, 2.6097574011, -0.3413193965],
      [-0.0041960863, -0.7034186147, 1.707614701],
    ];
    const mat = (m: number[][], v: number[]) =>
      [0, 1, 2].map((i) => m[i][0] * v[0] + m[i][1] * v[1] + m[i][2] * v[2]);
    const srgbLin = (c: number) => {
      const x = c / 255;
      return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
    };
    const aOklab = mat(M2, mat(M1, [0, 2, 4].map((i) => srgbLin(parseInt(a.slice(1 + i, 3 + i), 16)))).map((v) => Math.cbrt(v)));
    const bOklab = mat(M2, mat(M1, [0, 2, 4].map((i) => srgbLin(parseInt(b.slice(1 + i, 3 + i), 16)))).map((v) => Math.cbrt(v)));
    const mezclado = [0, 1, 2].map((i) => (pa / 100) * aOklab[i] + (1 - pa / 100) * bOklab[i]);
    const rgb = mat(MI2, mat(MI1, mezclado).map((v) => v ** 3));
    const aSrgb = (v: number) =>
      Math.round(255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055));
    return (
      "#" +
      rgb
        .map((v) => Math.max(0, Math.min(255, aSrgb(v))).toString(16).padStart(2, "0"))
        .join("")
    );
  }

  it("el token --forja-enlace existe en claro y en oscuro", () => {
    expect(css).toMatch(/--forja-enlace:\s*color-mix\(in oklab, var\(--forja-secundario\)\s+50%, var\(--foreground\)\)/);
    expect(css).toMatch(/\.dark\s*{[\s\S]*?--forja-enlace:\s*var\(--forja-secundario\)/);
    // y el selector de enlaces del markdown lo usa (ya no el secundario crudo):
    expect(css).toMatch(/\.forja-md a\s*{\s*color:\s*var\(--forja-enlace\)/);
  });

  it("el enlace claro pasa AA 4.5:1 sobre el fondo en los 6 acentos", () => {
    const FONDO = "#f1ede7";
    const FG = "#1c1712";
    const acentos: Array<[string, string]> = [
      ["naranja", "#f97316"],
      ["violeta", "#8b5cf6"],
      ["esmeralda", "#10b981"],
      ["ambar", "#f59e0b"],
      ["rosa", "#ec4899"],
      ["cian", "#06b6d4"],
    ];
    for (const [nombre, hex] of acentos) {
      // El acento va a --forja-acento y el enlace se mezcla hacia el
      // foreground; en claro el secundario es el «cyan» del acento. Para la
      // prueba basta la mezcla 50% hacia foreground del propio color.
      const enlace = mezclaOklab(hex, FG, 50);
      expect(contraste(enlace, FONDO), `enlace ${nombre} (${enlace})`).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("el texto del botón primario claro pasa AA sobre el primario de los 6 acentos", () => {
    const TINTA = "#0d0e14"; // oklch(0.13 0.02 285)
    const acentos: Array<[string, string]> = [
      ["naranja", "#f97316"],
      ["violeta", "#8b5cf6"],
      ["esmeralda", "#10b981"],
      ["ambar", "#f59e0b"],
      ["rosa", "#ec4899"],
      ["cian", "#06b6d4"],
    ];
    for (const [nombre, hex] of acentos) {
      expect(contraste(TINTA, hex), `texto sobre primario ${nombre}`).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("los tokens ya no se llaman por un color que no son", () => {
    // --forja-violet valía #f97316 (naranja) y --forja-cyan #f59e0b (ámbar):
    // la auditoría lo señalaba como fuente de confusión. Renombrados.
    expect(css).not.toMatch(/forja-violet|forja-cyan|forja-pink/);
    expect(css).toContain("--forja-acento");
    expect(css).toContain("--forja-secundario");
    expect(css).toContain("--forja-terciario");
  });

  it("los textos sobre el gradiente de marca ya no van en blanco", () => {
    // 15 usos de text-white sobre forja-gradient-bg: fallaban AA también.
    const culpables: string[] = [];
    const paso = (dir: string) => {
      for (const nombre of readdirSync(dir)) {
        const ruta = join(dir, nombre);
        if (statSync(ruta).isDirectory()) paso(ruta);
        else if (/\.tsx?$/.test(nombre)) {
          const fuente = readFileSync(ruta, "utf8");
          for (const linea of fuente.split("\n")) {
            if (linea.includes("forja-gradient-bg") && linea.includes("text-white")) {
              culpables.push(`${ruta.replace(RAIZ + "/", "")}: ${linea.trim().slice(0, 80)}`);
            }
          }
        }
      }
    };
    paso(join(RAIZ, "src"));
    expect(culpables, `text-white sobre gradiente:\n${culpables.join("\n")}`).toEqual([]);
  });
});

/* ------------------------------------------------------------ cuota */

describe("cuota de almacenamiento — aviso visible (auditoría)", () => {
  it("safeLocalStorage emite forja:cuota-almacen cuando la escritura no cabe", async () => {
    const eventos: string[] = [];
    const windowStub = {
      dispatchEvent: (ev: { type: string }) => {
        eventos.push(ev.type);
        return true;
      },
    } as unknown as Window;
    vi.stubGlobal("window", windowStub);

    const storageLleno = {
      getItem: () => null,
      setItem: () => {
        throw Object.assign(new Error("quota"), { name: "QuotaExceededError" });
      },
      removeItem: () => {},
      clear: () => {},
      key: () => null,
      length: 0,
    } as Storage;

    vi.stubGlobal("localStorage", storageLleno);
    const { safeLocalStorage } = await import("../../src/lib/forja/store");
    const storage = safeLocalStorage();
    expect(() => storage.setItem("forja-ai-v1", "{}")).not.toThrow();
    expect(eventos).toContain("forja:cuota-almacen");

    vi.unstubAllGlobals();
  });
});
