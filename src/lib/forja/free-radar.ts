/** Forja IA — Radar de modelos gratis
 * Catálogo curado de proveedores con capa gratuita, ofertas del momento
 * (algunas con fecha/límite) y páginas que rastrean modelos gratis.
 * La lista «en vivo» de OpenRouter se obtiene de /api/free-radar. */
import type { ProviderId } from "./types";

export type RadarSource = {
  id: string;
  name: string;
  /** proveedor con integración nativa en Forja (null = usar «Personalizado») */
  providerId: ProviderId | null;
  /** baseUrl OpenAI-compatible para configurar el proveedor Personalizado */
  customBase?: string;
  description: string;
  keyUrl?: string;
  models: string[];
  limits: string;
  type: "permanente" | "trial" | "temporal";
  /**
   * Qué te piden para darte la clave.
   *
   * Es el dato que más decide y el que no se veía: el radar te mandaba a por
   * una clave sin avisar de que ahí piden **teléfono**, o **tarjeta**. Mucha
   * gente se entera a mitad del registro y se da la vuelta. Y al revés: los
   * que no piden NADA valen oro para probar la app el primer día.
   *
   * `null` = no se ha comprobado. No se rellena a ojo: preferimos «sin dato»
   * a una etiqueta que mande a alguien a dar su número de teléfono por error.
   */
  registro?: Registro | null;
  /** cuándo se comprobó a mano por última vez (ISO) */
  verificadoEl?: string;
  docsUrl?: string;
};

/** Lo que hay que dar para conseguir la clave. */
export type Registro = "ninguno" | "email" | "telefono" | "tarjeta";

export const REGISTRO_LABEL: Record<Registro, string> = {
  ninguno: "Sin registro",
  email: "Email",
  telefono: "Teléfono",
  tarjeta: "Tarjeta",
};

export type RadarOffer = {
  id: string;
  title: string;
  detail: string;
  providerId: ProviderId | null;
  /** modelo a activar con 1 clic */
  modelId?: string;
  customBase?: string;
  /** etiqueta humana de vigencia, ej. «hasta el 30 sep» */
  endsLabel?: string;
  /** cuándo se comprobó a mano por última vez (ISO). Sin esto, una oferta que
   *  dice «Vigente» lo sigue diciendo dos años después. */
  verificadoEl?: string;
  url?: string;
  keyUrl?: string;
  hot?: boolean;
};

export type RadarPage = { id: string; name: string; url: string; note: string };

export type LiveModel = { id: string; name?: string; contextLength?: number };

/** Ids de novedades recientes: alimentan el badge de notificación del sidebar.
 * Al marcar como vistas (markRadarSeen) el badge desaparece. */
export const RADAR_NOVEDAD_IDS = [
  "offer-kimi-k3-free",
  "offer-kimi-trial",
  "offer-or-kimi-free-rotativo",
  "src-cerebras",
  "src-mistral",
  "src-github",
  "src-cohere",
  "src-sambanova",
  "src-vercel",
  "src-huggingface",
  "src-scaleway",
  "src-deepinfra",
  "src-novita",
  "src-kluster",
  "src-llm7",
  "src-modelscope",
  "src-dashscope",
  "src-ovhcloud",
  "src-siliconflow",
];

export const RADAR_OFFERS: RadarOffer[] = [
  {
    id: "offer-kimi-k3-free",
    title: "Kimi K3 gratis en AiHubMix",
    detail:
      "Versión free y abierta de coding-kimi-k3 de Moonshot AI (2.8T · multimodal · pensamiento · tools · contexto 1.05M). " +
      "Límites: 5 req/min · 500 req/día · 1M tokens/día. Sin tarjeta. Funciona con tu clave de AiHubMix. " +
      "OJO: las cuentas sin recargar solo tienen 10 intentos gratis en TODO AiHubMix; tras una recarga pequeña la capa -free queda con límites diarios.",
    providerId: "aihubmix",
    modelId: "coding-kimi-k3-free",
    endsLabel: "Vigente",
    verificadoEl: "2026-08-28",
    url: "https://aihubmix.com/model/coding-kimi-k3-free",
    hot: true,
  },
  {
    id: "offer-kimi-trial",
    title: "Crédito de prueba de la API oficial de Kimi",
    detail:
      "Las cuentas nuevas de Kimi/Moonshot reciben crédito gratuito para la API oficial, " +
      "así puedes probar Kimi K3 completo a coste 0 mientras dure el crédito.",
    providerId: "kimi",
    customBase: "https://api.moonshot.ai/v1",
    modelId: "kimi-k3-preview",
    endsLabel: "Solo cuentas nuevas · validez limitada",
    url: "https://www.kimi.com/en/help/kimi-api/api-free-trial",
    keyUrl: "https://platform.moonshot.ai/console/api-keys",
  },
  {
    id: "offer-or-kimi-free-rotativo",
    title: "OpenRouter rota modelos :free sin avisar",
    detail:
      "Hoy hay 18 modelos :free (GLM-5.2, MiniMax M3, Nemotron 3 Ultra 550B, Inkling de Thinking Machines, Gemma 4…). " +
      "Entra al Radar → «En vivo» para ver la lista actualizada al momento.",
    providerId: "openrouter",
    endsLabel: "Rotan constantemente",
    url: "https://openrouter.ai/models?max_price=0",
  },
  {
    id: "offer-nvidia-credits",
    title: "NVIDIA NIM: 1000 créditos API al registrarte",
    detail:
      "build.nvidia.com regala 1000 créditos para probar modelos frontiers (Llama, DeepSeek, Nemotron) " +
      "vía API compatible con OpenAI. Ideal para probar modelos premium sin pagar.",
    providerId: "nvidia",
    customBase: "https://integrate.api.nvidia.com/v1",
    modelId: "moonshotai/kimi-k3",
    endsLabel: "Para cuentas nuevas",
    keyUrl: "https://build.nvidia.com",
  },
];

/* De dónde salen los `registro` de aquí abajo: del listado de itsfree.ai
 * (recopilado por @midudev), consultado el 2026-09-02. NO están medidos por
 * Forja: nadie de aquí se ha dado de alta en los 13 para comprobarlo. Los que
 * ese listado no cubre se quedan en `null` — «sin dato» — antes que rellenar a
 * ojo y mandar a alguien a dar su teléfono por una etiqueta inventada. */
export const RADAR_SOURCES: RadarSource[] = [
  {
    id: "src-aihubmix",
    name: "AiHubMix",
    providerId: "aihubmix",
    description:
      "Una sola clave para 27+ modelos gratis con sufijo -free. Incluye Kimi K3 free, GPT-5.5 free, Gemini Flash free y más. " +
      "Importante: cuenta nueva sin recargar = 10 intentos gratis totales (luego pide una recarga mínima).",
    keyUrl: "https://aihubmix.com/apikey",
    models: [
      "coding-kimi-k3-free",
      "gpt-5.5-free",
      "gpt-4.1-free",
      "gpt-4.1-mini-free",
      "gpt-4o-free",
      "gemini-3-flash-preview-free",
      "glm-4.7-flash-free",
      "deepseek-v3-free",
    ],
    limits: "Sin recargar: solo 10 intentos totales · tras recargar: según modelo (Kimi K3: 5 rpm · 500/día)",
    type: "permanente",
    // itsfree.ai no lo lista
    registro: null,
    verificadoEl: "2026-08-31",
    docsUrl: "https://doc.aihubmix.com/",
  },
  {
    id: "src-opencode",
    name: "OpenCode Zen",
    providerId: "opencode",
    description:
      "La pasarela de OpenCode: una clave y, además de los modelos de pago, varios con sufijo -free. " +
      "Los gratis rotan (algunos son «por tiempo limitado» mientras el laboratorio recoge opiniones), " +
      "así que el catálogo vivo manda: opencode.ai/zen/v1/models.",
    keyUrl: "https://opencode.ai/auth",
    models: ["deepseek-v4-flash-free", "mimo-v2.5-free"],
    limits: "Los -free no gastan saldo; el límite y la lista cambian a menudo, mira el catálogo",
    type: "temporal",
    registro: null,
    verificadoEl: "2026-10-24",
    docsUrl: "https://opencode.ai/docs/zen",
  },
  {
    id: "src-openrouter",
    name: "OpenRouter",
    providerId: "openrouter",
    description:
      "Decenas de modelos con :free que rotan cada semana. Con $10 de crédito comprado el límite diario sube de 50 a 1000 req/día.",
    keyUrl: "https://openrouter.ai/keys",
    models: [
      "z-ai/glm-5.2:free",
      "minimax/minimax-m3:free",
      "nvidia/nemotron-3-ultra-550b-a55b:free",
      "thinkingmachines/inkling:free",
      "google/gemma-4-31b-it:free",
      "inclusionai/ling-3.0-flash-fin:free",
    ],
    limits: "~18-30 modelos :free · 50 req/día (1000 con crédito)",
    type: "permanente",
    registro: "email",
    verificadoEl: "2026-08-31",
    docsUrl: "https://openrouter.ai/docs/limits",
  },
  {
    id: "src-tokenrouter",
    name: "TokenRouter",
    providerId: "tokenrouter",
    description:
      "Un solo endpoint compatible con OpenAI para varios proveedores. Los modelos con sufijo «-free» no cuestan nada; su propia página avisa de que la capacidad gratuita es limitada y ni la estabilidad ni la concurrencia están garantizadas.",
    keyUrl: "https://www.tokenrouter.com/",
    models: [
      "z-ai/glm-5.3-free",
      "deepseek/deepseek-v4-pro-0813-free",
      "qwen/qwen3.8-max-free",
    ],
    limits: "Capacidad gratuita limitada · sin garantía de estabilidad ni concurrencia",
    type: "permanente",
    // itsfree.ai no lo lista
    registro: null,
    verificadoEl: "2026-08-31",
    docsUrl: "https://www.tokenrouter.com/models/",
  },
  {
    id: "src-gemini",
    name: "Google AI Studio (Gemini)",
    providerId: "gemini",
    description:
      "Capa gratuita generosa con Gemini 2.5 Pro y Flash. La clave se saca en un minuto con cuenta Google.",
    keyUrl: "https://aistudio.google.com/app/apikey",
    models: ["gemini-2.5-pro", "gemini-2.5-flash", "gemini-2.5-flash-lite"],
    limits: "Flash: ~10-15 rpm · 250-500 req/día (varía por modelo/región)",
    type: "permanente",
    registro: "email",
    verificadoEl: "2026-08-31",
    docsUrl: "https://ai.google.dev/gemini-api/docs/rate-limits",
  },
  {
    id: "src-groq",
    name: "Groq",
    providerId: "groq",
    description:
      "Inferencia ultrarrápida gratis: Llama 3.3 70B, Kimi K2 Instruct (¡Kimi gratis!), Qwen3 y más.",
    keyUrl: "https://console.groq.com/keys",
    models: [
      "llama-3.3-70b-versatile",
      "moonshotai/kimi-k2-instruct",
      "qwen/qwen3-32b",
      "llama-3.1-8b-instant",
    ],
    limits: "~30k tokens/min · 1k req/día según modelo",
    type: "permanente",
    registro: "email",
    verificadoEl: "2026-08-31",
    docsUrl: "https://console.groq.com/docs/rate-limits",
  },
  {
    id: "src-zai",
    name: "GLM · Z.ai",
    providerId: "zai",
    description: "GLM-4.5-Flash es gratis: rápido y bueno para código y uso diario.",
    keyUrl: "https://z.ai/manage-apikey/apikey-list",
    models: ["glm-4.5-flash", "glm-4.5-air"],
    limits: "GLM-Flash gratis sin coste (límites suaves)",
    type: "permanente",
    registro: "telefono",
    verificadoEl: "2026-08-31",
  },
  {
    id: "src-cerebras",
    name: "Cerebras",
    providerId: "cerebras",
    customBase: "https://api.cerebras.ai/v1",
    description:
      "El free tier más rápido del mercado (inferencia a velocidad absurda): gpt-oss-120b y Llama 3.1 8B según su tabla gratis actual.",
    keyUrl: "https://cloud.cerebras.ai",
    models: ["gpt-oss-120b", "llama3.1-8b"],
    limits: "30 req/min · 900 req/hora · 14.400 req/día · 1M tokens/día",
    type: "permanente",
    registro: "tarjeta",
    verificadoEl: "2026-08-31",
    docsUrl: "https://inference-docs.cerebras.ai/support/pricing",
  },
  {
    id: "src-mistral",
    name: "Mistral La Plateforme",
    providerId: "mistral",
    customBase: "https://api.mistral.ai/v1",
    description: "Plan gratuito experimental: Mistral Small y la familia open-mistral completos.",
    keyUrl: "https://console.mistral.ai/api-keys",
    models: ["mistral-small-latest", "mistral-nemo", "codestral-latest"],
    limits: "1 req/s · 500.000 tokens/min · 1.000 millones de tokens/mes",
    type: "permanente",
    registro: "email",
    verificadoEl: "2026-08-31",
    docsUrl: "https://docs.mistral.ai/deployment/laplateforme/tier/",
  },
  {
    id: "src-github",
    name: "GitHub Models",
    providerId: "github-models",
    description:
      "Con tu cuenta de GitHub: GPT-5, Llama 4, DeepSeek, Phi y más con límites diarios gratis. Clave = token personal de GitHub.",
    keyUrl: "https://github.com/settings/personal-access-tokens",
    models: ["openai/gpt-5", "openai/gpt-4.1-mini", "openai/gpt-4o-mini", "meta/Llama-4-Scout-17B-16E-Instruct", "deepseek/DeepSeek-R1"],
    limits: "Gratis con GitHub · 50-150 req/día según modelo (más con pago verificado)",
    type: "permanente",
    // itsfree.ai no lo lista
    registro: null,
    verificadoEl: "2026-08-31",
    docsUrl: "https://docs.github.com/es/github-models",
  },
  {
    id: "src-sambanova",
    name: "SambaNova Cloud",
    providerId: "sambanova",
    description:
      "Crédito de 5 $ durante 3 meses: Llama 70B, Llama 4 Maverick y DeepSeek V3.2 en chips RDU propios, de lo más rápido que hay. Ya es proveedor nativo de Forja.",
    keyUrl: "https://cloud.sambanova.ai/apis",
    models: ["Meta-Llama-3.3-70B-Instruct", "Llama-4-Maverick-17B-128E-Instruct", "openai/gpt-oss-120b", "deepseek-ai/DeepSeek-V3.2"],
    limits: "5 $ de crédito por 3 meses (el free tier permanente que constaba ya no figura en el catálogo 2026-11)",
    type: "trial",
    registro: "email",
    verificadoEl: "2026-08-31",
    docsUrl: "https://docs.sambanova.ai/cloud/docs/get-started/overview",
  },
  {
    id: "src-vercel",
    name: "Vercel AI Gateway",
    providerId: "vercel",
    description:
      "Una sola clave para cientos de modelos (OpenAI, Anthropic, Google, Llama…) con 5 $ de crédito que SE RENUEVAN CADA MES mientras no pagues: lo más recurrente de todo el catálogo free-llm-api-resources.",
    keyUrl: "https://vercel.com/account/tokens",
    models: ["openai/gpt-4o-mini", "openai/gpt-5-mini", "google/gemini-2.5-flash", "meta-llama/llama-3.3-70b-instruct"],
    limits: "5 $/mes de crédito renovable",
    type: "permanente",
    // su página de registro no lo lista; el dato viene del catálogo externo
    registro: null,
    docsUrl: "https://vercel.com/docs/ai-gateway",
  },
  {
    id: "src-huggingface",
    name: "HuggingFace Inference",
    providerId: "huggingface",
    description:
      "El router de HuggingFace reparte tu petición entre proveedores (Novita, Together, Fireworks…) para casi cualquier modelo abierto. Las cuentas gratuitas llevan crédito mensual de inferencia.",
    keyUrl: "https://huggingface.co/settings/tokens",
    models: ["meta-llama/Llama-3.3-70B-Instruct", "deepseek-ai/DeepSeek-V3-0324", "Qwen/Qwen2.5-72B-Instruct"],
    limits: "Crédito mensual de inferencia (0,10 $/mes según el catálogo 2026-11)",
    type: "permanente",
    registro: "email",
    docsUrl: "https://huggingface.co/docs/inference-providers",
  },
  {
    id: "src-scaleway",
    name: "Scaleway Generative APIs",
    providerId: "scaleway",
    description:
      "Nube europea (Francia) con 1.000.000 de tokens de regalo: Gemma, Qwen3.5, GPT-OSS-120B, Devstral y Llama 3.3 con API compatible con OpenAI.",
    keyUrl: "https://console.scaleway.com/generative-api/models",
    models: ["gpt-oss-120b", "qwen3.5-397b-a17b", "mistral-small-3.2-24b-instruct-2506", "llama-3.3-70b-instruct"],
    limits: "1.000.000 de tokens gratis al crear la cuenta",
    type: "trial",
    // su página de registro no lo lista; el dato viene del catálogo externo
    registro: null,
    docsUrl: "https://www.scaleway.com/en/docs/ai-products/generative-apis/",
  },
  {
    id: "src-deepinfra",
    name: "DeepInfra",
    providerId: "deepinfra",
    description:
      "Inferencia a precio mínimo con DeepSeek-V4, Llama 3.3 70B y Qwen: crédito de bienvenida de 5 $ reportado por dos catálogos libres (sin verificación oficial) y 200 peticiones concurrentes. Ya es proveedor nativo de Forja.",
    keyUrl: "https://deepinfra.com/dash/api_keys",
    models: ["meta-llama/Llama-3.3-70B-Instruct", "deepseek-ai/DeepSeek-V4.1-Flash", "deepseek-ai/DeepSeek-V3.2"],
    limits: "Crédito de prueba de 5 $ (según catálogos libres 2026-11, sin verificar oficialmente)",
    type: "trial",
    // su página de registro no lo lista; el dato viene de catálogos externos
    registro: null,
    docsUrl: "https://deepinfra.com/docs",
  },
  {
    id: "src-novita",
    name: "Novita AI",
    providerId: "novita",
    description:
      "Más de 200 modelos abiertos tras una sola API compatible con OpenAI, con clave gratuita sin tarjeta: la tabla plugsky (2026-11) le asigna uso gratis con límites rotativos y créditos promocionales. Ya es proveedor nativo de Forja.",
    keyUrl: "https://novita.ai/dashboard/key",
    models: ["meta-llama/llama-3.3-70b-instruct"],
    limits: "Uso gratis con límites rotativos + créditos promocionales (plugsky 2026-11, sin verificar)",
    type: "trial",
    // su página de registro no lo lista; el dato viene del catálogo externo
    registro: null,
    docsUrl: "https://novita.ai/docs",
  },
  {
    id: "src-kluster",
    name: "kluster.ai",
    providerId: "kluster",
    description:
      "DeepSeek-R1 (razonamiento), Llama 4 Maverick (visión) y Qwen3 235B sin tarjeta, con API compatible con OpenAI. Crédito de prueba de 5 $ según la tabla plugsky — sin verificar. Límites de tasa sin publicar. Ya es proveedor nativo de Forja.",
    keyUrl: "https://platform.kluster.ai/apikeys",
    models: ["deepseek-ai/DeepSeek-R1", "meta-llama/Llama-4-Maverick-17B-128E", "qwen/qwen3-235b"],
    limits: "Crédito de prueba de 5 $ (según catálogos libres 2026-11); límites de tasa sin publicar",
    type: "trial",
    // su página de registro no lo lista; el dato viene del catálogo externo
    registro: null,
    docsUrl: "https://docs.kluster.ai",
  },
  {
    id: "src-llm7",
    name: "LLM7.io",
    providerId: "llm7",
    description:
      "La más abierta de todas: token gratuito en token.llm7.io a 120 req/min, la mayor subida por token gratis de todo el catálogo awesome-free-llm-apis (sin token también responde a 30 req/min anónimas). Sin tarjeta. Ya es proveedor nativo de Forja.",
    keyUrl: "https://token.llm7.io",
    models: ["deepseek-r1-0528", "gpt-4o-mini", "gemini-2.5-flash-lite", "mistral-small-3.1-24b"],
    limits: "30 req/min sin token · 120 req/min con token gratuito",
    type: "permanente",
    // el token se pide en token.llm7.io sin tarjeta; el modo anónimo ni cuenta necesita
    registro: null,
    docsUrl: "https://token.llm7.io",
  },
  {
    id: "src-modelscope",
    name: "ModelScope API-Inference",
    providerId: "modelscope",
    description:
      "El hub público de Alibaba pone ~50 modelos abiertos (Qwen, DeepSeek V4, GLM, MiniMax…) tras una API compatible con OpenAI y una capa gratis PERMANENTE: 2.000 llamadas al día agregadas, con tope de 200/día por modelo. Pide teléfono y vínculo con Alibaba Cloud. Ya es proveedor nativo de Forja.",
    keyUrl: "https://modelscope.cn/my/myaccesstoken",
    models: ["Qwen/Qwen3-32B", "deepseek-ai/DeepSeek-V4-Pro"],
    limits: "2.000 llamadas/día agregadas · tope de 200/día por modelo · concurrencia de 1",
    type: "permanente",
    registro: "telefono",
    docsUrl: "https://modelscope.ai/docs/model-service/API-Inference/intro",
  },
  {
    id: "src-dashscope",
    name: "Alibaba Model Studio (DashScope)",
    providerId: "dashscope",
    description:
      "La nube internacional de Alibaba regala 1.000.000 de tokens durante 90 días para el catálogo Qwen, con límites de 600 req/min y 1M tokens/min, según la tabla plugsky (2026-11) — sin verificar a mano. Ya es proveedor nativo de Forja.",
    keyUrl: "https://bailian.console.alibabacloud.com",
    models: ["qwen3.7-max"],
    limits: "1M de tokens gratis por 90 días · 600 req/min (según plugsky 2026-11)",
    type: "trial",
    // su página de registro no lo lista; el dato viene del catálogo externo
    registro: null,
    docsUrl: "https://www.alibabacloud.com/help/en/model-studio/getting-started/models",
  },
  {
    id: "src-ovhcloud",
    name: "OVHcloud AI Endpoints",
    providerId: "ovhcloud",
    description:
      "Nube europea (Francia) con capa gratis PERMANENTE sin fecha de fin: 2 req/min anónimas por IP y modelo, más margen con API key y sin tarjeta — verificado el 2026-11-27. Sus ids de modelo usan guiones bajos (Meta-Llama-3_3-70B-Instruct). Ya es proveedor nativo de Forja.",
    keyUrl: "https://docs.ovhcloud.com/en/guides/public-cloud/ai-machine-learning/ai-endpoints-getting-started",
    models: ["Meta-Llama-3_3-70B-Instruct"],
    limits: "2 req/min anónimas por IP y modelo · con API key, más (lo publica su doc)",
    type: "permanente",
    registro: "email",
    verificadoEl: "2026-11-27",
    docsUrl: "https://docs.ovhcloud.com/en/guides/public-cloud/ai-machine-learning/ai-endpoints-capabilities",
  },
  {
    id: "src-siliconflow",
    name: "SiliconFlow",
    providerId: "siliconflow",
    description:
      "Más de 200 modelos abiertos tras una API compatible con OpenAI, con clave sin tarjeta. Según TheRouter (2026-11) hay 3 modelos COMPLETAMENTE gratis sin límite de uso — los ids exactos los publica su consola, y el dato no lo confirma su doc: sin verificar. Ya es proveedor nativo de Forja.",
    keyUrl: "https://cloud.siliconflow.com/account/ak",
    models: ["Qwen/Qwen2.5-7B-Instruct", "Qwen/Qwen2-7B-Instruct"],
    limits: "3 modelos completamente gratis (según TheRouter 2026-11, sin verificar) + créditos de bienvenida según guías",
    type: "trial",
    registro: "email",
    docsUrl: "https://docs.siliconflow.com/en/api-reference/chat-completions/chat-completions",
  },
  {
    id: "src-cloudflare",
    name: "Cloudflare Workers AI",
    providerId: "cloudflare",
    description:
      "10.000 «neuronas» gratis al día: Llama 3.3 70B fast, GPT-OSS 120B, GLM, Kimi… Sustituye TU_CUENTA en la URL por tu Account ID.",
    keyUrl: "https://dash.cloudflare.com/profile/api-tokens",
    models: ["@cf/meta/llama-3.3-70b-instruct-fp8-fast", "@cf/openai/gpt-oss-120b", "@cf/qwen/qwen2.5-coder-32b-instruct"],
    limits: "10.000 neuronas/día gratis",
    type: "permanente",
    registro: "email",
    verificadoEl: "2026-08-31",
    docsUrl: "https://developers.cloudflare.com/workers-ai/platform/pricing/",
  },
  {
    id: "src-cohere",
    name: "Cohere",
    providerId: "cohere",
    description:
      "Command A y la familia Aya con clave de prueba gratuita que no caduca: sin tarjeta, solo email. Cuota mensual compartida entre modelos.",
    keyUrl: "https://dashboard.cohere.com/api-keys",
    models: ["command-a-03-2025", "command-a-reasoning-08-2025", "c4ai-aya-expanse-32b"],
    limits: "20 req/min · 1.000 req/mes (clave de prueba)",
    type: "permanente",
    registro: "email",
    verificadoEl: "2026-09-06",
    docsUrl: "https://docs.cohere.com/docs/compatibility-api",
  },
  {
    id: "src-nvidia",
    name: "NVIDIA NIM",
    providerId: "nvidia",
    customBase: "https://integrate.api.nvidia.com/v1",
    description: "Catálogo enorme en build.nvidia.com con 1000 créditos gratis al crear la cuenta.",
    keyUrl: "https://build.nvidia.com",
    models: ["meta/llama-3.3-70b-instruct", "deepseek-ai/deepseek-r1", "nvidia/llama-3.3-nemotron-super-49b-v1.5"],
    limits: "1000 créditos de prueba por cuenta",
    type: "trial",
    registro: "telefono",
    verificadoEl: "2026-08-31",
    docsUrl: "https://docs.api.nvidia.com",
  },
  {
    id: "src-ollama",
    name: "Ollama (local)",
    providerId: "ollama",
    description: "Modelos en tu propio equipo: gratis e ilimitado para siempre, funciona sin internet.",
    models: ["llama3.2", "qwen2.5", "qwen2.5-coder"],
    limits: "Ilimitado · 100% local",
    type: "permanente",
    // corre en tu equipo: no hay cuenta que crear
    registro: "ninguno",
    verificadoEl: "2026-08-31",
    docsUrl: "https://ollama.com/library",
  },
];

/** Páginas que rastrean ofertas y capas gratis de modelos API */
export const RADAR_PAGES: RadarPage[] = [
  {
    id: "page-awesome",
    name: "awesome-free-llm-apis (GitHub)",
    url: "https://github.com/mnfst/awesome-free-llm-apis",
    note: "Lista mantenida por la comunidad: todas las APIs con capa gratuita permanente y sus límites.",
  },
  {
    id: "page-or-blog",
    name: "OpenRouter Blog — Free LLM APIs compared",
    url: "https://openrouter.ai/blog/tutorials/free-llm-apis-compared",
    note: "13 opciones gratis comparadas (actualizado 2026): velocidad, límites y trampas.",
  },
  {
    id: "page-edenai",
    name: "Eden AI — Best Free LLM APIs",
    url: "https://www.edenai.co/post/top-free-llm-tools-apis-and-open-source-models",
    note: "Top 11 proveedores con rate limits reales medidos (ago 2026).",
  },
  {
    id: "page-wotai",
    name: "woTai — live-probed free list",
    url: "https://wotai.co/blog/best-free-llm-apis",
    note: "Lista sondeada en vivo: ~57 modelos gratis funcionando hoy.",
  },
  {
    id: "page-aihubmix",
    name: "AiHubMix — catálogo -free",
    url: "https://aihubmix.com/models",
    note: "Filtra por «free»: 27+ modelos con sufijo -free y promos temporales.",
  },
];

/** Referencia local por si /api/free-radar no puede salir a la red */
export const RADAR_OPENROUTER_FALLBACK: LiveModel[] = [
  { id: "thinkingmachines/inkling:free", contextLength: 1048576 },
  { id: "nvidia/nemotron-3.5-lightning:free", contextLength: 1000000 },
  { id: "nvidia/nemotron-3-ultra-550b-a55b:free", contextLength: 1000000 },
  { id: "dots-studio/dots-3-note-preview:free", contextLength: 512000 },
  { id: "minimax/minimax-m3:free", contextLength: 1048576 },
  { id: "z-ai/glm-5.2:free", contextLength: 256000 },
  { id: "inclusionai/ling-3.0-flash-fin:free", contextLength: 262144 },
  { id: "poolside/laguna-s-2.1:free", contextLength: 262144 },
  { id: "google/gemma-4-31b-it:free", contextLength: 262144 },
  { id: "google/gemma-4-26b-a4b-it:free", contextLength: 262144 },
  { id: "minimax/minimax-m2.7:free", contextLength: 196608 },
  { id: "cohere/north-mini-code:free", contextLength: 256000 },
  { id: "nvidia/nemotron-3-super-120b-a12b:free", contextLength: 262144 },
  { id: "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free", contextLength: 256000 },
  { id: "liquid/lfm-2.5-2.6b:free", contextLength: 65536 },
  { id: "thinkingmachines/inkling-small:free", contextLength: 1048576 },
  { id: "poolside/laguna-xs-2.1:free", contextLength: 262144 },
  { id: "nvidia/nemotron-3.5-content-safety:free", contextLength: 128000 },
];

export function unseenRadarCount(seenIds: string[]): number {
  const set = new Set(seenIds);
  return RADAR_NOVEDAD_IDS.filter((id) => !set.has(id)).length;
}
