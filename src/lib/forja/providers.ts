/** Forja IA — Registro de proveedores (BYOK: trae tu propia clave) */
import type { ProviderDef, ProviderId } from "./types";

export const PROVIDERS: ProviderDef[] = [
  {
    id: "aihubmix",
    name: "AiHubMix",
    tagline: "Una clave para todo · Kimi K3 gratis y 27+ modelos -free",
    protocol: "openai",
    baseUrl: "https://aihubmix.com/v1",
    keyUrl: "https://aihubmix.com/apikey",
    docsUrl: "https://doc.aihubmix.com/",
    defaultModels: [
      "coding-kimi-k3-free",
      "gpt-5.5-free",
      "gpt-4.1-free",
      "gpt-4.1-mini-free",
      "gpt-4.1-nano-free",
      "gpt-4o-free",
      "gemini-3-flash-preview-free",
      "glm-4.7-flash-free",
      "deepseek-v3-free",
      "ling-2.6-flash-free",
      "step-3.5-flash-free",
      "xiaomi-mimo-v2.5-free",
    ],
    color: "#8B5CF6",
    featured: true,
  },
  {
    id: "opencode",
    name: "OpenCode Zen",
    tagline: "Pasarela de OpenCode · modelos «-free» · se intenta sin clave",
    protocol: "openai",
    baseUrl: "https://opencode.ai/zen/v1",
    keyUrl: "https://opencode.ai/auth",
    docsUrl: "https://opencode.ai/docs/zen",
    hint: "Pulsa «Probar» sin clave: Forja IA lo intenta en modo anónimo y carga solo los «-free» del catálogo vivo. Si Zen exige clave (a veces lo hace), créala gratis en opencode.ai/auth y pégala aquí.",
    // Sin modelos fijados a propósito: los «-free» de Zen se retiran sin aviso
    // (deepseek-v4-flash-free y mimo-v2.5-free ya devolvían «Model is
    // unavailable»). «Probar» carga el catálogo vivo y se queda solo con los
    // que responden de verdad.
    defaultModels: [],
    color: "#0EA5E9",
    featured: true,
    keyOptional: true,
  },
  {
    id: "kimi",
    name: "Kimi · Moonshot",
    tagline: "API oficial · Kimi K3 y K2 · crédito de prueba al registrarte",
    protocol: "openai",
    baseUrl: "https://api.moonshot.ai/v1",
    keyUrl: "https://platform.moonshot.ai/console/api-keys",
    docsUrl: "https://platform.moonshot.ai/docs",
    hint: "Pega la clave de platform.moonshot.ai. En China cambia la URL a https://api.moonshot.cn/v1.",
    // Los dos kimi-k2-*-preview constaban retirados el 2026-05-25. «-preview»
    // se queda: que un catálogo de terceros no lo tenga fichado no prueba que
    // esté muerto, y solo se quita lo que una fuente dice que se retiró.
    defaultModels: [
      "kimi-k3",
      "kimi-k3-preview",
      "kimi-k2.7-code",
      "kimi-k2.6",
      "kimi-k2.5",
      "moonshot-v1-128k",
      "moonshot-v1-32k",
    ],
    color: "#2563EB",
  },
  {
    id: "nvidia",
    name: "NVIDIA NIM",
    tagline: "Kimi K3, DeepSeek R1, Gemma · créditos al crear la cuenta",
    protocol: "openai",
    baseUrl: "https://integrate.api.nvidia.com/v1",
    keyUrl: "https://build.nvidia.com/settings/api-keys",
    docsUrl: "https://docs.api.nvidia.com",
    hint: "Clave nvapi-… de build.nvidia.com (pide verificar el teléfono): 40 peticiones/min. El id es el de la ficha (org/nombre, ej. moonshotai/kimi-k3). También vale pegar la URL o el snippet Python de Build.",
    defaultModels: [
      "moonshotai/kimi-k3",
      "deepseek-ai/deepseek-r1",
      "google/gemma-2-27b-it",
      "qwen/qwen2.5-72b-instruct",
    ],
    color: "#76B900",
  },
  {
    id: "openai",
    name: "OpenAI",
    tagline: "GPT-5, GPT-4.1, o3 · sin capa gratuita",
    protocol: "openai",
    baseUrl: "https://api.openai.com/v1",
    keyUrl: "https://platform.openai.com/api-keys",
    defaultModels: ["gpt-4o", "gpt-4.1", "gpt-4.1-mini", "gpt-5", "gpt-5-mini", "o3"],
    color: "#10A37F",
  },
  {
    id: "anthropic",
    name: "Anthropic",
    tagline: "Claude Opus, Sonnet y Haiku · con caché de prompt",
    protocol: "anthropic",
    baseUrl: "https://api.anthropic.com",
    keyUrl: "https://console.anthropic.com/settings/keys",
    // Los identificadores actuales van SIN sufijo de fecha; los de la lista
    // anterior («claude-sonnet-4-5-20250929», «claude-3-5-haiku-20241022»…)
    // eran de generaciones pasadas y algunos ya no se sirven, así que el
    // desplegable ofrecía modelos muertos. La lista real siempre se puede
    // recargar desde el proveedor con el botón de «actualizar modelos».
    defaultModels: [
      "claude-opus-5",
      "claude-sonnet-5",
      "claude-haiku-5-5",
      "claude-opus-4-8",
    ],
    color: "#D97757",
  },
  {
    id: "gemini",
    name: "Google Gemini",
    tagline: "Capa gratuita generosa · Gemini Flash incluido",
    protocol: "gemini",
    baseUrl: "https://generativelanguage.googleapis.com/v1beta",
    keyUrl: "https://aistudio.google.com/app/apikey",
    hint: "Cuota diaria POR MODELO (catálogo 2026-11): Gemini 3.1 Flash-Lite da 500 req/día; el resto de Flash, 20 req/día. Si te quedas sin cuota, cambia a Flash-Lite.",
    // Punto de partida cuando aún no se ha pulsado «Actualizar modelos», que es
    // lo que pregunta a Google por la lista real. Comprobado en agosto de 2026;
    // la serie 2.5 se quedó atrás y no aparecía nada de la 3.x.
    defaultModels: [
      "gemini-3.8-flash",
      "gemini-3.7-flash",
      "gemini-3.6-flash",
      "gemini-3.5-flash-lite",
      "gemini-3.1-flash-lite",
      "gemini-3.1-pro-preview",
    ],
    color: "#4285F4",
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    tagline: "Chat y Reasoner, precio imbatible",
    protocol: "openai",
    baseUrl: "https://api.deepseek.com/v1",
    keyUrl: "https://platform.deepseek.com/api_keys",
    defaultModels: ["deepseek-chat", "deepseek-reasoner"],
    color: "#4D6BFE",
  },
  {
    id: "openrouter",
    name: "OpenRouter",
    tagline: "Cientos de modelos · decenas gratis con :free",
    protocol: "openai",
    baseUrl: "https://openrouter.ai/api/v1",
    keyUrl: "https://openrouter.ai/keys",
    hint: "Capa gratuita: 20 req/min y 50 req/día compartidas entre los :free (1.000/día si acumulas $10 en la cuenta).",
    defaultModels: [
      // Lista :free del catálogo libre free-llm-api-resources (2026-11,
      // generado desde la API de OpenRouter). La lista viva la trae
      // «Actualizar modelos»; esto es solo el punto de partida.
      "openai/gpt-oss-120b:free",
      "meta-llama/llama-3.3-70b-instruct:free",
      "qwen/qwen3-coder:free",
      "qwen/qwen3-next-80b-a3b-instruct:free",
      "nvidia/nemotron-3-super-120b-a12b:free",
      "nvidia/nemotron-3-nano-30b-a3b:free",
      "minimax/minimax-m2.5:free",
      "google/gemma-4-31b-it:free",
      "google/gemma-4-26b-a4b-it:free",
      "openai/gpt-oss-20b:free",
      // «deepseek/deepseek-chat-v3-0324:free» sigue sin listarse como gratis.
      // «z-ai/glm-4.5-air:free» volvió al catálogo (estaba fuera en el corte
      // de 2026-07): rota sin aviso, la lista viva manda.
      "z-ai/glm-4.5-air:free",
    ],
    color: "#6467F2",
  },
  {
    id: "tokenrouter",
    name: "TokenRouter",
    tagline: "Un endpoint para varios proveedores · modelos con «-free»",
    protocol: "openai",
    baseUrl: "https://api.tokenrouter.com/v1",
    keyUrl: "https://www.tokenrouter.com/",
    docsUrl: "https://www.tokenrouter.com/models/",
    hint: "Pega el snippet OpenAI (base_url + api_key + model). También vale tokenrouter.me o api.tokenrouter.io.",
    // Punto de partida: la lista real se trae con «Modelos» en Ajustes, que es
    // lo único fiable — el catálogo de un router cambia cada pocas semanas.
    defaultModels: [
      "z-ai/glm-5.3-free",
      "deepseek/deepseek-v4-pro-0813-free",
      "qwen/qwen3.8-max-free",
    ],
    color: "#22D3EE",
  },
  {
    id: "groq",
    name: "Groq",
    tagline: "Inferencia ultrarrápida · capa gratuita generosa",
    protocol: "openai",
    baseUrl: "https://api.groq.com/openai/v1",
    keyUrl: "https://console.groq.com/keys",
    // Los dos llama constaban retirados el 2026-08-16 y qwen3-32b el
    // 2026-07-17. Los vivos los dice `npm run modelos`.
    defaultModels: [
      "gpt-oss-120b",
      "gpt-oss-20b",
      "qwen3.8-27b",
      "qwen3.6-27b",
      "moonshotai/kimi-k2-instruct",
    ],
    color: "#F55036",
  },
  {
    id: "cerebras",
    name: "Cerebras",
    tagline: "El free tier más rápido · Llama, Qwen y GPT-OSS",
    protocol: "openai",
    baseUrl: "https://api.cerebras.ai/v1",
    keyUrl: "https://cloud.cerebras.ai",
    docsUrl: "https://inference-docs.cerebras.ai",
    hint: "Capa gratuita permanente: 30 req/min · 900 req/hora · 14.400 req/día · 1M tokens/día. Crea la clave en cloud.cerebras.ai.",
    // La tabla gratis del catálogo (2026-11) queda en dos: gpt-oss-120b y
    // Llama 3.1 8B. Llama 3.3 70B, Llama 4 Scout y Qwen 3 32B siguen
    // disponibles pero ya NO figuran como gratis: fuera del punto de partida.
    defaultModels: [
      "gpt-oss-120b",
      "llama3.1-8b",
    ],
    color: "#F15A24",
  },
  {
    id: "mistral",
    name: "Mistral",
    tagline: "La Plateforme · Small, Nemo y Codestral con plan experimental",
    protocol: "openai",
    baseUrl: "https://api.mistral.ai/v1",
    keyUrl: "https://console.mistral.ai/api-keys",
    docsUrl: "https://docs.mistral.ai",
    hint: "Plan experimental gratis: 1 req/s · 500.000 tokens/min · 1.000 millones de tokens/mes. Pide teléfono y opt-in de datos para entrenar. Clave en console.mistral.ai. Codestral tiene además endpoint propio gratuito (codestral.mistral.ai): 30 req/min · 2.000 req/día.",
    // pixtral-12b-2409 constaba retirado desde el 2025-12-31.
    defaultModels: [
      "mistral-small-latest",
      "mistral-medium-latest",
      "magistral-medium-latest",
      "codestral-latest",
      "devstral-medium-latest",
    ],
    color: "#FF8205",
  },
  {
    id: "xai",
    name: "xAI",
    tagline: "Grok con información en tiempo real",
    protocol: "openai",
    baseUrl: "https://api.x.ai/v1",
    keyUrl: "https://console.x.ai",
    // grok-4, grok-3 y grok-3-mini constaban retirados (mayo y febrero de
    // 2026) y seguían ofreciéndose. Sustituidos por los vivos que da el
    // catálogo; `npm run modelos` vuelve a comprobarlo.
    defaultModels: ["grok-4.6", "grok-4.5", "grok-4.3", "grok-4.20"],
    color: "#FFFFFF",
  },
  {
    id: "zai",
    name: "GLM · Z.ai",
    tagline: "GLM-Flash gratis y superación de código",
    protocol: "openai",
    baseUrl: "https://api.z.ai/api/paas/v4",
    keyUrl: "https://z.ai/manage-apikey/apikey-list",
    defaultModels: ["glm-4.5-flash", "glm-4.6", "glm-4.5-air"],
    color: "#3B82F6",
  },
  /* ——— capas gratuitas traídas del catálogo libre free-llm-api-resources
   * (la lista mantenida por la comunidad que genera su tabla preguntando a la
   * API de cada proveedor; revisada el 2026-11-29). Las tres hablan el
   * protocolo OpenAI, así que entran por el mismo camino que el resto. ———
   */
  {
    id: "github-models",
    name: "GitHub Models",
    tagline: "Con tu cuenta de GitHub: GPT-5, Llama 4, DeepSeek y Phi gratis",
    protocol: "openai",
    baseUrl: "https://models.github.ai/inference",
    keyUrl: "https://github.com/settings/personal-access-tokens",
    docsUrl: "https://docs.github.com/es/github-models",
    hint: "La clave es un token personal (PAT) de GitHub, sin scopes extra para los modelos públicos. Capa gratuita con límites por día según tu plan de Copilot. Los ids llevan el editor delante (openai/gpt-5, meta/Llama-…): el catálogo real lo trae «Actualizar modelos».",
    defaultModels: [
      "openai/gpt-5",
      "openai/gpt-5-mini",
      "openai/gpt-5-nano",
      "openai/gpt-4.1",
      "openai/gpt-4.1-mini",
      "openai/gpt-4o",
      "openai/gpt-4o-mini",
      "openai/o3",
      "openai/o4-mini",
      "meta/Llama-4-Scout-17B-16E-Instruct",
      "meta/Llama-4-Maverick-17B-128E-Instruct-FP8",
      "meta/Llama-3.3-70B-Instruct",
      "meta/Meta-Llama-3.1-405B-Instruct",
      "meta/Meta-Llama-3.1-8B-Instruct",
      "deepseek/DeepSeek-R1",
      "deepseek/DeepSeek-V3-0324",
      "microsoft/MAI-DS-R1",
      "microsoft/Phi-4",
      "mistral-ai/Mistral-Small-3.1",
    ],
    color: "#24292F",
    featured: true,
  },
  {
    id: "cloudflare",
    name: "Cloudflare Workers AI",
    tagline: "10.000 neuronas/día gratis · GPT-OSS, GLM, Kimi y Llama",
    protocol: "openai",
    baseUrl: "https://api.cloudflare.com/client/v4/accounts/TU_CUENTA/ai/v1",
    keyUrl: "https://dash.cloudflare.com/profile/api-tokens",
    docsUrl: "https://developers.cloudflare.com/workers-ai/",
    hint: "Sustituye TU_CUENTA en la URL por tu Account ID (dash.cloudflare.com → Overview) y crea un token con permiso «Workers AI» como clave. La cuota diaria de neuronas cubre los modelos de chat; «Actualizar modelos» trae tu catálogo real.",
    defaultModels: [
      "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
      "@cf/openai/gpt-oss-120b",
      "@cf/openai/gpt-oss-20b",
      "@cf/nvidia/nemotron-3-120b-a12b",
      "@cf/google/gemma-4-26b-a4b-it",
      "@cf/zai-org/glm-5.2",
      "@cf/zai-org/glm-4.7-flash",
      // el catálogo del 2026-11 lista kimi-k2.5, no k2.6: corregido
      "@cf/moonshotai/kimi-k2.5",
      "@cf/qwen/qwen3-30b-a3b-fp8",
      "@cf/qwen/qwen2.5-coder-32b-instruct",
      "@cf/meta/llama-3.2-3b-instruct",
    ],
    color: "#F6821F",
  },
  {
    id: "cohere",
    name: "Cohere",
    tagline: "Command A y Aya · clave de prueba: 20 req/min · 1.000 req/mes",
    protocol: "openai",
    baseUrl: "https://api.cohere.ai/compatibility/v1",
    keyUrl: "https://dashboard.cohere.com/api-keys",
    docsUrl: "https://docs.cohere.com/docs/compatibility-api",
    hint: "Clave de prueba gratuita (solo email, sin tarjeta) que no caduca: 20 peticiones/min y 1.000 al mes compartidas entre modelos. La URL es su capa compatible con OpenAI; «Actualizar modelos» trae tu catálogo.",
    defaultModels: [
      "command-a-03-2025",
      "command-a-reasoning-08-2025",
      "command-a-translate-08-2025",
      "command-a-plus-05-2026",
      "command-a-vision-07-2025",
      "command-r-plus-08-2024",
      "command-r-08-2024",
      "command-r7b-12-2024",
      "c4ai-aya-expanse-32b",
      "c4ai-aya-vision-32b",
    ],
    color: "#39594D",
  },
  /* ——— segunda ola del catálogo libre free-llm-api-resources (2026-11-29).
   * Vercel y HuggingFace son los ÚNICOS de toda la sección «Free Providers»
   * con crédito mensual RECURRENTE (5 $ y 0,10 $ al mes): se renuevan solos
   * mientras no pagues, algo que ni Groq ni Cerebras dan. SambaNova (5 $ por
   * 3 meses) y Scaleway (1M de tokens) son los de prueba más jugosos. Los
   * cuatro hablan OpenAI y entran por el mismo camino que el resto. ——— */
  {
    id: "vercel",
    name: "Vercel AI Gateway",
    tagline: "5 $ de crédito CADA mes · cientos de modelos con una clave",
    protocol: "openai",
    baseUrl: "https://ai-gateway.vercel.com/v1",
    keyUrl: "https://vercel.com/account/tokens",
    docsUrl: "https://vercel.com/docs/ai-gateway",
    hint: "La clave es un token de Vercel (vercel.com/account/tokens). Crédito mensual de 5 $ según el catálogo free-llm-api-resources: se renueva mientras no pagues, y llega para mucho chat si usas los modelos pequeños. Los ids llevan editor delante (openai/gpt-5-mini, google/gemini-…): «Actualizar modelos» trae el catálogo.",
    defaultModels: [
      "openai/gpt-4o-mini",
      "openai/gpt-5-mini",
      "google/gemini-2.5-flash",
      "meta-llama/llama-3.3-70b-instruct",
    ],
    color: "#0070F3",
  },
  {
    id: "huggingface",
    name: "HuggingFace",
    tagline: "Créditos de inferencia cada mes · todo el catálogo abierto",
    protocol: "openai",
    baseUrl: "https://router.huggingface.co/v1",
    keyUrl: "https://huggingface.co/settings/tokens",
    docsUrl: "https://huggingface.co/docs/inference-providers",
    hint: "Crea un token de acceso (permiso de lectura) en settings/tokens y pégalo aquí. Las cuentas gratuitas reciben crédito mensual de inferencia (0,10 $/mes según el catálogo): su router reparte el trabajo entre proveedores (Novita, Together, Fireworks…). «Actualizar modelos» trae el catálogo real.",
    defaultModels: [
      "meta-llama/Llama-3.3-70B-Instruct",
      "deepseek-ai/DeepSeek-V3-0324",
      "Qwen/Qwen2.5-72B-Instruct",
      "mistralai/Mistral-7B-Instruct-v0.3",
    ],
    color: "#FFD21E",
  },
  {
    id: "sambanova",
    name: "SambaNova Cloud",
    tagline: "5 $ de crédito · Llama 70B y DeepSeek a velocidad récord",
    protocol: "openai",
    baseUrl: "https://api.sambanova.ai/v1",
    keyUrl: "https://cloud.sambanova.ai/apis",
    docsUrl: "https://docs.sambanova.ai/cloud/docs/get-started/overview",
    hint: "Clave gratuita en cloud.sambanova.ai/apis: crédito de 5 $ durante 3 meses (catálogo free-llm-api-resources, 2026-11). De las inferencias más rápidas que hay en chips propios RDU: ideal para Llama grande con respuestas al instante.",
    defaultModels: [
      "Meta-Llama-3.3-70B-Instruct",
      "Llama-4-Maverick-17B-128E-Instruct",
      "DeepSeek-R1-Distill-Llama-70B",
      "openai/gpt-oss-120b",
      "deepseek-ai/DeepSeek-V3.2",
    ],
    color: "#00A3E0",
  },
  {
    id: "scaleway",
    name: "Scaleway",
    tagline: "1 millón de tokens gratis · Gemma, Qwen, GPT-OSS y Llama",
    protocol: "openai",
    baseUrl: "https://api.scaleway.ai/v1",
    keyUrl: "https://console.scaleway.com/generative-api/models",
    docsUrl: "https://www.scaleway.com/en/docs/ai-products/generative-apis/",
    hint: "Crédito de 1.000.000 de tokens al crear la cuenta (catálogo free-llm-api-resources, 2026-11). La clave se genera en la consola de Generative APIs. Nube europea (Francia): los ids llevan el nombre a secas (gpt-oss-120b, llama-3.3-70b-instruct).",
    defaultModels: [
      "gpt-oss-120b",
      "qwen3-coder-30b-a3b-instruct",
      "qwen3.5-397b-a17b",
      "mistral-small-3.2-24b-instruct-2506",
      "llama-3.3-70b-instruct",
    ],
    color: "#510DCD",
  },
  /* ——— tercera ola del catálogo libre (2026-11-29). El repo original
   * free-llm-api-resources ya no es accesible; la fuente es la tabla
   * plugsky.com/free-llm-api (54 proveedores, corte 2026-11) y el catálogo
   * awesome-free-llm-apis (mantenido, 2k★). Together e Hyperbolic quedan
   * FUERA a propósito: plugsky lista Together como API de pago con tarjeta y
   * sin capa gratis, y de Hyperbolic dos terceros discrepan (uno aún le da
   * 1 $ de prueba, otro cuenta que su migración de octubre de 2026 cerró la
   * entrada a cuentas gratis) — la regla de la casa: cuando hay duda, no se
   * promete nada. ——— */
  {
    id: "deepinfra",
    name: "DeepInfra",
    tagline: "Crédito de bienvenida · DeepSeek y Llama a precio mínimo",
    protocol: "openai",
    baseUrl: "https://api.deepinfra.com/v1/openai",
    keyUrl: "https://deepinfra.com/dash/api_keys",
    docsUrl: "https://deepinfra.com/docs",
    hint: "Crédito de bienvenida de 5 $ según dos catálogos libres (plugsky y Tokonomics, 2026-11) — no consta en su documentación oficial: sin verificar a mano, la cifra vigente la publica su consola. 200 peticiones concurrentes. Tras el crédito es de lo más barato que hay (DeepSeek-V4-Flash a 0,06 $/1M de entrada según su tabla de precios).",
    defaultModels: [
      "meta-llama/Llama-3.3-70B-Instruct",
      "deepseek-ai/DeepSeek-V4.1-Flash",
      "deepseek-ai/DeepSeek-V3.2",
    ],
    color: "#1E293B",
  },
  {
    id: "novita",
    name: "Novita AI",
    tagline: "Uso gratis con límites rotativos · 200+ modelos abiertos",
    protocol: "openai",
    baseUrl: "https://api.novita.ai/v3/openai",
    keyUrl: "https://novita.ai/dashboard/key",
    docsUrl: "https://novita.ai/docs",
    hint: "Clave gratuita sin tarjeta en novita.ai/dashboard/key. La tabla plugsky (2026-11) le asigna uso gratis con límites rotativos y créditos promocionales; los límites y los modelos elegibles cambian a menudo — la consola manda. Sin verificar a mano. «Actualizar modelos» trae el catálogo real.",
    defaultModels: ["meta-llama/llama-3.3-70b-instruct"],
    color: "#0E9F6E",
  },
  {
    id: "kluster",
    name: "kluster.ai",
    tagline: "DeepSeek-R1, Llama 4 Maverick y Qwen3 235B · sin tarjeta",
    protocol: "openai",
    baseUrl: "https://api.kluster.ai/v1",
    keyUrl: "https://platform.kluster.ai/apikeys",
    docsUrl: "https://docs.kluster.ai",
    hint: "Clave gratuita en platform.kluster.ai/apikeys (requiere cuenta; no consta tarjeta). Crédito de prueba de 5 $ según la tabla plugsky (2026-11) — sin verificar a mano. Límites de tasa sin publicar: el catálogo awesome-free-llm-apis recomienda espaciar las peticiones si llega un 429.",
    defaultModels: [
      "deepseek-ai/DeepSeek-R1",
      "meta-llama/Llama-4-Maverick-17B-128E",
      "qwen/qwen3-235b",
    ],
    color: "#7C3AED",
  },
  {
    id: "llm7",
    name: "LLM7.io",
    tagline: "Token gratuito a 120 req/min · sin tarjeta ni registro",
    protocol: "openai",
    baseUrl: "https://api.llm7.io/v1",
    keyUrl: "https://token.llm7.io",
    docsUrl: "https://token.llm7.io",
    hint: "La más abierta del catálogo awesome-free-llm-apis: el token gratuito de token.llm7.io da 120 req/min, la mayor subida por token gratis de todo su catálogo (sin token también responde a 30 req/min anónimas, pero Forja necesita el campo de clave para poder enviar la petición). Sin tarjeta. Los modelos de abajo son el punto de partida del catálogo; «Actualizar modelos» trae la lista viva.",
    defaultModels: [
      "deepseek-r1-0528",
      "gpt-4o-mini",
      "gemini-2.5-flash-lite",
      "mistral-small-3.1-24b",
      "qwen2.5-coder-32b",
    ],
    color: "#D97706",
  },
  /* ——— cuarta ola de los catálogos libres (2026-11-29). Fuentes: la tabla
   * plugsky.com/free-llm-api (54 proveedores, corte 2026-11), freellmapihub
   * (verificaciones del 2026-11-27), la propia doc de cada nube y guías de
   * terceros revisadas en octubre-noviembre de 2026. Quedan FUERA a
   * propósito: Pollinations (mató su modo anónimo: ahora exige clave y su
   * crédito va por «Quests»), Nebius (pide tarjeta según plugsky), Puter
   * (SDK sin API REST llana), MiniMax (0,50 $ por 7 días) y Ollama Cloud
   * (sin capa gratis clara) — la regla de la casa: cuando hay duda, no se
   * promete nada. ——— */
  {
    id: "modelscope",
    name: "ModelScope",
    tagline: "2.000 llamadas gratis al día · ~50 modelos abiertos",
    protocol: "openai",
    baseUrl: "https://api-inference.modelscope.cn/v1",
    keyUrl: "https://modelscope.cn/my/myaccesstoken",
    docsUrl: "https://modelscope.ai/docs/model-service/API-Inference/intro",
    hint: "Token de acceso de tu cuenta de ModelScope (pide teléfono y vincular una cuenta de Alibaba Cloud). Capa gratis PERMANENTE: 2.000 llamadas al día agregadas entre todos los modelos, con tope de 200/día POR MODELO (cuota dinámica) y concurrencia de una petición; los modelos que muestran «ModelScope» como proveedor son gratis con tu token. Ante un 429: cambia de modelo o espera al día siguiente. «Actualizar modelos» trae el catálogo vivo.",
    defaultModels: [
      "Qwen/Qwen3-32B",
      "deepseek-ai/DeepSeek-V4-Pro",
    ],
    color: "#3B2CB3",
  },
  {
    id: "dashscope",
    name: "Alibaba Model Studio",
    tagline: "1M de tokens gratis por 90 días · Qwen a 600 req/min",
    protocol: "openai",
    baseUrl: "https://dashscope-intl.aliyuncs.com/compatible-mode/v1",
    keyUrl: "https://bailian.console.alibabacloud.com",
    docsUrl: "https://www.alibabacloud.com/help/en/model-studio/getting-started/models",
    hint: "Nube INTERNACIONAL de Alibaba (la de China usa dashscope.aliyuncs.com/compatible-mode/v1): clave sin tarjeta en la consola de Model Studio. 1.000.000 de tokens gratis durante 90 días según la tabla plugsky (2026-11), con 600 req/min y 1M tokens/min — sin verificar a mano: las condiciones vigentes las publica su consola. «Actualizar modelos» trae el catálogo Qwen vivo.",
    defaultModels: ["qwen3.7-max"],
    color: "#FF6A00",
  },
  {
    id: "ovhcloud",
    name: "OVHcloud AI Endpoints",
    tagline: "Capa gratis permanente · nube europea (Francia)",
    protocol: "openai",
    baseUrl: "https://oai.endpoints.kepler.ai.cloud.ovh.net/v1",
    keyUrl: "https://docs.ovhcloud.com/en/guides/public-cloud/ai-machine-learning/ai-endpoints-getting-started",
    docsUrl: "https://docs.ovhcloud.com/en/guides/public-cloud/ai-machine-learning/ai-endpoints-capabilities",
    hint: "Capa gratis PERMANENTE sin fecha de fin (verificada el 2026-11-27): 2 req/min anónimas por IP y modelo; con API key de OVHcloud hay más margen — el número exacto lo publica su doc, y no pide tarjeta. La clave se crea siguiendo su guía de inicio. Ojo: sus ids de modelo usan guiones bajos (Meta-Llama-3_3-70B-Instruct). «Actualizar modelos» trae el catálogo vivo.",
    defaultModels: ["Meta-Llama-3_3-70B-Instruct"],
    color: "#1350DC",
  },
  {
    id: "siliconflow",
    name: "SiliconFlow",
    tagline: "3 modelos completamente gratis · 200+ con una clave",
    protocol: "openai",
    baseUrl: "https://api.siliconflow.com/v1",
    keyUrl: "https://cloud.siliconflow.com/account/ak",
    docsUrl: "https://docs.siliconflow.com/en/api-reference/chat-completions/chat-completions",
    hint: "Clave sin tarjeta en la consola (la global usa api.siliconflow.com; la china, api.siliconflow.cn). Según TheRouter (2026-11) hay 3 modelos COMPLETAMENTE gratis sin límite de uso — los ids exactos los publica su consola, y el dato no lo confirma su doc: sin verificar a mano. Los créditos de bienvenida que citan guías de terceros también van sin verificar. «Actualizar modelos» trae el catálogo real.",
    defaultModels: [
      "Qwen/Qwen2.5-7B-Instruct",
      "Qwen/Qwen2-7B-Instruct",
    ],
    color: "#6E29F6",
  },
  {
    id: "ollama",
    name: "Ollama (local)",
    tagline: "Modelos locales en tu equipo, sin coste",
    protocol: "openai",
    baseUrl: "http://localhost:11434/v1",
    defaultModels: ["llama3.2", "qwen2.5", "mistral"],
    color: "#A3A3A3",
    directByDefault: true,
    keyless: true,
    hint: "Ejecuta Ollama en este equipo y permite el origen: OLLAMA_ORIGINS=*",
  },
  {
    id: "lmstudio",
    name: "LM Studio (local)",
    tagline: "Servidor local de LM Studio, compatible OpenAI",
    protocol: "openai",
    baseUrl: "http://localhost:1234/v1",
    defaultModels: [],
    color: "#9855FF",
    directByDefault: true,
    keyless: true,
    docsUrl: "https://lmstudio.ai/",
  },
  /* ---------- runtimes locales ----------
   *
   * Mismo patrón que LM Studio, y por el mismo motivo: `defaultModels: []`.
   * A un servidor local no se le adivina qué modelos tiene descargados — se
   * le pregunta con «Probar». Escribir aquí una lista de nombres sería
   * repetir el fallo de los sugeridos de OpenRouter: proponer modelos que no
   * existen en TU máquina.
   *
   * El puerto es el que trae cada proyecto de fábrica; si lo cambiaste, se
   * edita la URL base y ya. */
  {
    id: "llamacpp",
    name: "llama.cpp (local)",
    tagline: "El motor sobre el que corre casi todo lo demás",
    protocol: "openai",
    baseUrl: "http://localhost:8080/v1",
    defaultModels: [],
    color: "#E8A33D",
    directByDefault: true,
    keyless: true,
    hint: "Arranca el servidor: llama-server -m modelo.gguf --port 8080",
    docsUrl: "https://github.com/ggml-org/llama.cpp",
  },
  {
    id: "jan",
    name: "Jan (local)",
    tagline: "Alternativa libre a ChatGPT, 100% sin conexión",
    protocol: "openai",
    baseUrl: "http://localhost:1337/v1",
    defaultModels: [],
    color: "#4F46E5",
    directByDefault: true,
    keyless: true,
    hint: "Activa el servidor local en Jan (Settings → Local API Server).",
    docsUrl: "https://jan.ai",
  },
  {
    id: "vllm",
    name: "vLLM (local)",
    tagline: "Motor de producción para tu propia GPU",
    protocol: "openai",
    baseUrl: "http://localhost:8000/v1",
    defaultModels: [],
    color: "#22C55E",
    directByDefault: true,
    keyless: true,
    hint: "vllm serve <modelo> levanta la API compatible en el puerto 8000.",
    docsUrl: "https://docs.vllm.ai",
  },
  {
    id: "mlx",
    name: "MLX (local, Mac)",
    tagline: "Lo más rápido en un Mac con chip M",
    protocol: "openai",
    baseUrl: "http://localhost:8080/v1",
    defaultModels: [],
    color: "#0EA5E9",
    directByDefault: true,
    keyless: true,
    hint: "mlx_lm.server levanta la API compatible. Solo en Mac Apple Silicon.",
    docsUrl: "https://github.com/ml-explore/mlx",
  },
  {
    id: "llamafile",
    name: "llamafile (local)",
    tagline: "Un solo archivo que es modelo y servidor a la vez",
    protocol: "openai",
    baseUrl: "http://localhost:8080/v1",
    defaultModels: [],
    color: "#F97316",
    directByDefault: true,
    keyless: true,
    hint: "Descargas el .llamafile, le das permisos y lo ejecutas. Sin instalar nada.",
    docsUrl: "https://github.com/Mozilla-Ocho/llamafile",
  },
  /** Un .gguf que corre dentro de la propia pestaña (llama.cpp compilado a
   * WebAssembly). No hay URL ni clave: los «modelos» son los archivos que
   * eliges en su panel, guardados en el almacenamiento del sitio. */
  {
    id: "gguf",
    name: "Modelo local (.gguf)",
    tagline: "Corre en tu navegador: sin servidor, sin clave y sin conexión",
    protocol: "openai",
    baseUrl: "local://navegador",
    defaultModels: [],
    color: "#10B981",
    directByDefault: true,
    keyless: true,
    hint: "Elige un archivo .gguf (mejor 1-4B en Q4_K_M). Corre con WebGPU si tu navegador lo tiene; si no, en la CPU.",
    docsUrl: "https://github.com/ngxson/wllama",
  },
  /** llama.cpp compilado para el móvil, dentro de la APK de Android. La app
   * lo arranca en 127.0.0.1 con una clave por sesión; la URL y la clave las
   * pone su panel, no el usuario. Solo aparece dentro de la APK. */
  {
    id: "nativo",
    name: "Modelo nativo (Android)",
    tagline: "llama.cpp compilado para tu móvil: más rápido que en el navegador",
    protocol: "openai",
    baseUrl: "http://127.0.0.1:8080/v1",
    defaultModels: [],
    color: "#22C55E",
    directByDefault: true,
    keyless: true,
    hint: "Importa un .gguf y arráncalo desde este panel. Solo funciona dentro de la app Android de Forja.",
    docsUrl: "https://github.com/ggml-org/llama.cpp",
  },
  /** El OpenCode oficial corriendo en el móvil: dentro de la APK de Forja IA (se
   * instala y arranca solo, ver opencode-nativo.ts) o en la app «OpenCode Mobile».
   * Es el motor quien accede a los modelos gratis de OpenCode: sin clave de API.
   * La «clave» es la contraseña local del motor, que en la APK lleva el puente. */
  {
    id: "opencode-motor",
    name: "OpenCode (motor del móvil)",
    tagline: "Modelos gratis de OpenCode sin clave de API · por la app OpenCode Mobile",
    protocol: "openai",
    baseUrl: "http://127.0.0.1:4096",
    defaultModels: [],
    color: "#0EA5E9",
    directByDefault: true,
    keyless: true,
    featured: true,
    hint: "En la app Android de Forja IA el motor se instala y arranca desde aquí, sin clave ni contraseña: sus modelos gratis se cargan solos. En el navegador hace falta la app OpenCode Mobile: copia su contraseña (Ajustes → Conectar con Forja IA), pégala en «API key» y pulsa «Probar».",
    docsUrl: "https://github.com/Criptobox/OpenCode-mobile",
  },
  {
    id: "custom",
    name: "Personalizado",
    tagline: "Cualquier API compatible con OpenAI",
    protocol: "openai",
    baseUrl: "https://",
    defaultModels: [],
    color: "#F472B6",
    hint: "Pega la URL base (…/v1) y la clave de cualquier proveedor OpenAI-compatible.",
  },
];

export const PROVIDER_MAP: Record<ProviderId, ProviderDef> = Object.fromEntries(
  PROVIDERS.map((p) => [p.id, p])
) as Record<ProviderId, ProviderDef>;

export function getProvider(id: ProviderId): ProviderDef {
  return PROVIDER_MAP[id];
}
