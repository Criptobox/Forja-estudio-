import { describe, expect, it } from "vitest";
import { PROVIDERS } from "../../src/lib/forja/providers";
import { FULL_FREE_TIER, TRIAL_FREE_TIER, FAILOVER_ORDER, isFreeModel } from "../../src/lib/forja/free-models";
import { RADAR_SOURCES } from "../../src/lib/forja/free-radar";
import { OFERTAS_BASE } from "../../src/lib/forja/ofertas";

/** Los proveedores traídos del catálogo libre free-llm-api-resources
 * (la lista mantenida por la comunidad que genera su tabla preguntando a la
 * API de cada proveedor). Primera ola (2026-07): GitHub Models, Cloudflare y
 * Cohere. Segunda ola (2026-11): Vercel AI Gateway, HuggingFace, SambaNova y
 * Scaleway — los dos primeros con crédito MENSUAL recurrente.
 *
 * La regla del failover ya exige que FAILOVER_ORDER cubra a PROVIDERS entero
 * (orden-fallback.test.ts); aquí se comprueba lo PARTICULAR de estos:
 * que son gratis de verdad según su capa, y que lo que se promete por escrito
 * (protocolo, URL, modelos) es coherente con lo que cada fuente documenta. */
describe("capas gratuitas de free-llm-api-resources", () => {
  const def = (id: string) => PROVIDERS.find((p) => p.id === id);

  it("los siete existen, hablan OpenAI y traen punto de partida", () => {
    for (const id of [
      "github-models",
      "cloudflare",
      "cohere",
      "vercel",
      "huggingface",
      "sambanova",
      "scaleway",
    ]) {
      const d = def(id);
      expect(d, id).toBeTruthy();
      expect(d?.protocol, id).toBe("openai");
      expect(d?.baseUrl.startsWith("https://"), id).toBe(true);
      expect(d?.defaultModels.length ?? 0, id).toBeGreaterThan(0);
      expect(d?.hint, id).toBeTruthy();
    }
  });

  it("GitHub Models: ids con editor delante y todos de la capa gratis", () => {
    const d = def("github-models");
    expect(d?.keyUrl).toContain("github.com");
    for (const m of d?.defaultModels ?? []) {
      // el formato de models.github.ai es «editor/modelo»
      expect(m.includes("/"), m).toBe(true);
      expect(isFreeModel("github-models", m), m).toBe(true);
    }
  });

  it("Cloudflare: cuota permanente (FULL_FREE_TIER) y la URL lleva el placeholder", () => {
    const d = def("cloudflare");
    expect(FULL_FREE_TIER).toContain("cloudflare");
    expect(d?.baseUrl).toContain("TU_CUENTA");
    // los @cf/… no llevan sufijo -free: son gratis por ser del free tier
    expect(isFreeModel("cloudflare", "@cf/openai/gpt-oss-120b")).toBe(true);
    expect(isFreeModel("cloudflare", "@cf/meta/llama-3.3-70b-instruct-fp8-fast")).toBe(true);
  });

  it("Cohere: clave de prueba (TRIAL_FREE_TIER) en su capa OpenAI-compatible", () => {
    const d = def("cohere");
    expect(TRIAL_FREE_TIER).toContain("cohere");
    expect(d?.baseUrl).toContain("cohere.ai/compatibility/v1");
    expect(isFreeModel("cohere", "command-a-03-2025")).toBe(true);
  });

  it("OpenRouter: todo lo de mano sigue siendo :free", () => {
    const d = def("openrouter");
    for (const m of d?.defaultModels ?? []) {
      expect(m.endsWith(":free"), m).toBe(true);
    }
    // el catálogo del 2026-11 sigue sin listar deepseek-chat-v3-0324 como gratis
    expect(d?.defaultModels).not.toContain("deepseek/deepseek-chat-v3-0324:free");
    // lo mejor del corte 2026-11: el 120B de OpenAI y MiniMax M2.5 entran
    expect(d?.defaultModels).toContain("openai/gpt-oss-120b:free");
    expect(d?.defaultModels).toContain("minimax/minimax-m2.5:free");
    // glm-4.5-air VOLVIÓ al catálogo (estaba fuera en el corte de 2026-07)
    expect(d?.defaultModels).toContain("z-ai/glm-4.5-air:free");
  });

  it("segunda ola: los cuatro son capa de crédito (TRIAL_FREE_TIER)", () => {
    for (const id of ["vercel", "huggingface", "sambanova", "scaleway"] as const) {
      expect(TRIAL_FREE_TIER, id).toContain(id);
      expect(isFreeModel(id, "cualquier-modelo"), id).toBe(true);
    }
  });

  it("Vercel AI Gateway: gateway de Vercel con ids de editor delante", () => {
    const d = def("vercel");
    expect(d?.baseUrl).toContain("ai-gateway.vercel.com");
    expect(d?.keyUrl).toContain("vercel.com");
    for (const m of d?.defaultModels ?? []) {
      expect(m.includes("/"), m).toBe(true);
    }
  });

  it("HuggingFace: el router de HF con token de acceso", () => {
    const d = def("huggingface");
    expect(d?.baseUrl).toContain("router.huggingface.co");
    expect(d?.keyUrl).toContain("huggingface.co/settings/tokens");
    for (const m of d?.defaultModels ?? []) {
      expect(m.includes("/"), m).toBe(true);
    }
  });

  it("SambaNova y Scaleway: URLs del catálogo y modelos con punto de partida", () => {
    expect(def("sambanova")?.baseUrl).toContain("api.sambanova.ai");
    expect(def("scaleway")?.baseUrl).toContain("api.scaleway.ai");
    expect(def("sambanova")?.defaultModels).toContain("Meta-Llama-3.3-70B-Instruct");
    expect(def("scaleway")?.defaultModels).toContain("gpt-oss-120b");
  });

  it("el failover cubre a la segunda ola en orden razonable", () => {
    for (const id of ["vercel", "huggingface", "sambanova", "scaleway"]) {
      expect(FAILOVER_ORDER, id).toContain(id);
    }
    // el crédito mensual recurrente (Vercel) va ANTES del crédito único (SambaNova)
    expect(FAILOVER_ORDER.indexOf("vercel")).toBeLessThan(FAILOVER_ORDER.indexOf("sambanova"));
  });

  it("tercera ola: DeepInfra, Novita y kluster son capa de crédito; LLM7 es capa permanente", () => {
    for (const id of ["deepinfra", "novita", "kluster"] as const) {
      expect(TRIAL_FREE_TIER, id).toContain(id);
      expect(FULL_FREE_TIER, id).not.toContain(id);
      expect(isFreeModel(id, "cualquier-modelo"), id).toBe(true);
    }
    // LLM7 es la única de la ola con capa 100% gratuita (30 req/min sin
    // token, 120 con token gratis): FULL, no TRIAL.
    expect(FULL_FREE_TIER, "llm7").toContain("llm7");
    expect(TRIAL_FREE_TIER, "llm7").not.toContain("llm7");
    expect(isFreeModel("llm7", "deepseek-r1-0528")).toBe(true);
  });

  it("DeepInfra, Novita, kluster y LLM7: URLs compatibles con OpenAI", () => {
    expect(def("deepinfra")?.baseUrl).toContain("api.deepinfra.com");
    expect(def("novita")?.baseUrl).toContain("api.novita.ai");
    expect(def("kluster")?.baseUrl).toContain("api.kluster.ai");
    expect(def("llm7")?.baseUrl).toContain("api.llm7.io");
    // los cuatro hablan OpenAI y todos traen punto de partida de modelos
    for (const id of ["deepinfra", "novita", "kluster", "llm7"]) {
      const d = def(id);
      expect(d?.protocol, id).toBe("openai");
      expect((d?.defaultModels ?? []).length, id).toBeGreaterThan(0);
      // y la promesa de crédito/free va acompañada de su «sin verificar» si
      // no está confirmada por la web oficial (regla de la casa)
      expect(d?.hint ?? "", `${id}: hint menciona su fuente`).toMatch(/catálogo|plugsky|tabla/i);
    }
  });

  it("Together e Hyperbolic quedan fuera de los proveedores a propósito", () => {
    // plugsky (2026-11): Together = API de pago con tarjeta, sin capa gratis.
    expect(PROVIDERS.find((p) => p.id === ("together" as string)), "together").toBeUndefined();
    // Hyperbolic: dos terceros discrepan tras su migración de oct-2026.
    expect(PROVIDERS.find((p) => p.id === ("hyperbolic" as string)), "hyperbolic").toBeUndefined();
  });

  it("la ficha de Together ya no promete crédito: avisa de que es de pago", () => {
    const t = OFERTAS_BASE.find((o) => o.id === "of-together");
    expect(t, "of-together").toBeTruthy();
    expect(t?.titulo, "título honesto").toMatch(/Sin capa gratis/);
    expect(t?.verificado, "sin sello de verificación").toBeNull();
  });

  it("el failover cubre a la tercera ola en orden razonable", () => {
    for (const id of ["deepinfra", "novita", "kluster", "llm7"]) {
      expect(FAILOVER_ORDER, id).toContain(id);
    }
    // la ola va después de la segunda (crédito mensual recurrente primero)
    expect(FAILOVER_ORDER.indexOf("scaleway")).toBeLessThan(FAILOVER_ORDER.indexOf("deepinfra"));
    // y antes de los locales
    expect(FAILOVER_ORDER.indexOf("llm7")).toBeLessThan(FAILOVER_ORDER.indexOf("ollama"));
  });

  it("cuarta ola: ModelScope y OVHcloud son capa permanente; DashScope y SiliconFlow de crédito", () => {
    for (const id of ["modelscope", "ovhcloud"] as const) {
      expect(FULL_FREE_TIER, id).toContain(id);
      expect(TRIAL_FREE_TIER, id).not.toContain(id);
      expect(isFreeModel(id, "cualquier-modelo"), id).toBe(true);
    }
    for (const id of ["dashscope", "siliconflow"] as const) {
      expect(TRIAL_FREE_TIER, id).toContain(id);
      expect(FULL_FREE_TIER, id).not.toContain(id);
      expect(isFreeModel(id, "cualquier-modelo"), id).toBe(true);
    }
  });

  it("cuarta ola: URLs compatibles con OpenAI de cada nube", () => {
    expect(def("modelscope")?.baseUrl).toContain("api-inference.modelscope.cn");
    expect(def("dashscope")?.baseUrl).toContain("dashscope-intl.aliyuncs.com");
    expect(def("ovhcloud")?.baseUrl).toContain("oai.endpoints.kepler.ai.cloud.ovh.net");
    expect(def("siliconflow")?.baseUrl).toContain("api.siliconflow.com");
    for (const id of ["modelscope", "dashscope", "ovhcloud", "siliconflow"]) {
      const d = def(id);
      expect(d?.protocol, id).toBe("openai");
      expect((d?.defaultModels ?? []).length, id).toBeGreaterThan(0);
      // lo que no está confirmado por la web oficial va marcado (regla de la casa)
      expect(d?.hint ?? "", `${id}: hint honesto`).toMatch(/plugsky|verific|TheRouter|catálogo/i);
    }
  });

  it("quedan fuera de la cuarta ola: Pollinations, Nebius, Puter y MiniMax", () => {
    // Pollinations mató su modo anónimo (verificado el 2026-11-27);
    // Nebius pide tarjeta según plugsky; Puter es SDK sin REST llana;
    // MiniMax solo da 0,50 $ por 7 días.
    for (const id of ["pollinations", "nebius", "puter", "minimax"]) {
      expect(PROVIDERS.find((p) => p.id === (id as string)), id).toBeUndefined();
    }
  });

  it("el failover cubre a la cuarta ola: permanente antes que prueba y que los locales", () => {
    for (const id of ["modelscope", "ovhcloud", "dashscope", "siliconflow"]) {
      expect(FAILOVER_ORDER, id).toContain(id);
    }
    expect(FAILOVER_ORDER.indexOf("llm7")).toBeLessThan(FAILOVER_ORDER.indexOf("modelscope"));
    expect(FAILOVER_ORDER.indexOf("ovhcloud")).toBeLessThan(FAILOVER_ORDER.indexOf("dashscope"));
    expect(FAILOVER_ORDER.indexOf("siliconflow")).toBeLessThan(FAILOVER_ORDER.indexOf("ollama"));
  });

  it("el radar y las ofertas cubren a la cuarta ola sin sellos falsos", () => {
    for (const id of ["src-modelscope", "src-dashscope", "src-ovhcloud", "src-siliconflow"]) {
      const s = RADAR_SOURCES.find((r) => r.id === id);
      expect(s, id).toBeTruthy();
      const nativa = PROVIDERS.find((p) => p.id === s?.providerId);
      expect(nativa, `${id} → ${String(s?.providerId)}`).toBeTruthy();
    }
    for (const id of ["of-modelscope", "of-dashscope", "of-ovhcloud", "of-siliconflow"]) {
      const o = OFERTAS_BASE.find((x) => x.id === id);
      expect(o, id).toBeTruthy();
      // ninguna de las cuatro está verificada a mano: sin sello
      expect(o?.verificado, id).toBeNull();
    }
  });

  it("el radar ya no las manda a «Personalizado»: son nativas", () => {
    for (const id of ["src-github", "src-cloudflare", "src-cohere", "src-sambanova", "src-vercel", "src-huggingface", "src-scaleway"]) {
      const s = RADAR_SOURCES.find((r) => r.id === id);
      expect(s, id).toBeTruthy();
      expect(s?.providerId, id).not.toBeNull();
      const nativa = PROVIDERS.find((p) => p.id === s?.providerId);
      expect(nativa, `${id} → ${String(s?.providerId)}`).toBeTruthy();
    }
  });

  it("el radar cubre a la tercera ola y todas las fuentes son nativas", () => {
    for (const id of ["src-deepinfra", "src-novita", "src-kluster", "src-llm7"]) {
      const s = RADAR_SOURCES.find((r) => r.id === id);
      expect(s, id).toBeTruthy();
      const nativa = PROVIDERS.find((p) => p.id === s?.providerId);
      expect(nativa, `${id} → ${String(s?.providerId)}`).toBeTruthy();
    }
  });

  it("las ofertas nuevas existen y las sin verificar se declaran así", () => {
    const gh = OFERTAS_BASE.find((o) => o.id === "of-github-models");
    const cf = OFERTAS_BASE.find((o) => o.id === "of-cloudflare-workers-ai");
    expect(gh, "of-github-models").toBeTruthy();
    expect(cf, "of-cloudflare-workers-ai").toBeTruthy();
    // el sello falso es lo que la regla de la casa prohíbe: sin enlace
    // verificado a mano, null — la tarjeta dice «Sin verificar»
    expect(gh?.verificado).toBeNull();
    expect(cf?.verificado).toBeNull();
    // segunda ola: las tres fichas nuevas, también sin sello falso
    const segunda = ["of-vercel-ai-gateway", "of-sambanova", "of-scaleway"];
    for (const id of segunda) {
      const o = OFERTAS_BASE.find((x) => x.id === id);
      expect(o, id).toBeTruthy();
      expect(o?.verificado, id).toBeNull();
    }
    // HF ya tenía ficha verificada: sigue con su sello, con la cifra citada del catálogo
    const hf = OFERTAS_BASE.find((o) => o.id === "of-huggingface");
    expect(hf?.verificado).not.toBeNull();
    expect(hf?.descripcion, "cifra del catálogo citada").toContain("0,10 $/mes");
  });
});
