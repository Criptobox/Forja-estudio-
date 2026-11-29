/** Forja IA — Escudo PII local (guardrail inspirado en el «PII Shield» de OrcaRouter).
 *
 * Detecta y enmascara parcialmente datos personales en lo que ENVÍAS al modelo:
 * correos, teléfonos (ES/internacionales), tarjetas (validadas con Luhn), IBAN
 * (validado con mod 97) y DNI/NIE (validado con mod 23). El texto que ves en la
 * burbuja no cambia — solo lo que viaja. Todo se calcula en tu navegador con
 * regex; nada se envía a ningún servidor.
 *
 * Guardianes: el contenido dentro de bloques de código vallados y código en
 * línea NO se enmascara (ahí los «datos» suelen ser ejemplos de prueba).
 */

export interface PiiFinding {
  type: "email" | "phone" | "card" | "iban" | "dni";
  /** muestra parcial de lo detectado, para el toast (ya enmascarada) */
  preview: string;
}

export interface PiiResult {
  masked: string;
  findings: PiiFinding[];
}

/** Algoritmo de Luhn: evita enmascarar números largos que no son tarjetas */
export function luhnValid(digits: string): boolean {
  const s = digits.replace(/[\s-]/g, "");
  if (!/^\d{13,16}$/.test(s)) return false;
  let sum = 0;
  let dbl = false;
  for (let i = s.length - 1; i >= 0; i--) {
    let d = s.charCodeAt(i) - 48;
    if (dbl) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    dbl = !dbl;
  }
  return sum % 10 === 0;
}

/* v4.71.3 Fase 2 (auditoría, ítem 24): el escudo enmascaraba IBAN y DNI sin
 * comprobar el dígito de control — cualquier letra tras 8 dígitos era
 * «DNI» y cualquier secuencia con formato de IBAN, «IBAN». Con el control,
 * los ejemplos inventados («código 12345678A», números de pedido con
 * formato de cuenta) dejan de estropearse: misma filosofía que Luhn arriba.
 * Nota de privacidad: es el compromiso conocido del escudo — lo que NO pasa
 * el checksum viaja tal cual; a cambio los números reales siempre llevan
 * su control correcto, así que el falso negativo práctico es mínimo. */

const LETRAS_DNI = "TRWAGMYFPDXBNJZSQVHLCKE";

/** DNI/NIE con letra de control correcta (mod 23). El NIE sustituye la
 * primera letra por su cifra: X→0, Y→1, Z→2. */
export function dniValid(match: string): boolean {
  const m = match.replace(/[\s-]/g, "").toUpperCase();
  const cuerpo = m.slice(0, -1);
  const letra = m.slice(-1);
  const num = cuerpo.replace(/^[XYZ]/, (c) => ({ X: "0", Y: "1", Z: "2" })[c] ?? c);
  if (!/^\d{8}$/.test(num)) return false;
  return LETRAS_DNI[Number(num) % 23] === letra;
}

/** IBAN con control correcto: los 4 primeros caracteres van al final, las
 * letras se expanden a números (A=10…Z=35) y el resto de dividir entre 97
 * debe ser 1 (ISO 13616). Se procesa carácter a carácter quedándonos con el
 * resto: nunca supera 969, así que Number basta y BigInt no hace falta. */
export function ibanValid(match: string): boolean {
  const s = match.replace(/[\s-]/g, "").toUpperCase();
  if (s.length < 15 || s.length > 34) return false;
  const reorden = s.slice(4) + s.slice(0, 4);
  if (!/^\d{2}[A-Z0-9]+$/.test(reorden)) return false;
  let resto = 0;
  for (const ch of reorden) {
    const bloque = ch >= "A" ? String(ch.charCodeAt(0) - 55) : ch;
    for (const d of bloque) resto = (resto * 10 + Number(d)) % 97;
  }
  return resto === 1;
}

/** Máscara del IBAN con sondeo acotado. El patrón puede absorber dígitos
 * pegados detrás («…1332 0» de un pedido, «…1332 4567» de otro número) y
 * entonces el control falla con razón para el string COMPLETO, pero el
 * IBAN real es el prefijo. Se prueba a recortar el tramo final (máximo 3
 * recortes de 1-4 dígitos): es seguro porque un IBAN empieza con dos letras
 * de país y dos de control que pasan mod 97 — un número cualquiera casi
 * nunca valida por accidente (con Luhn no se hace este sondeo porque ahí
 * salió peor, está documentado en el patrón de tarjeta). Si nada valida,
 * no se toca nada. */
function maskIban(m: string): string {
  const candidatos = [m];
  for (let i = 0; i < 3; i++) {
    const cortado = candidatos[candidatos.length - 1].replace(/[ ]?\d{1,4}$/, "");
    if (cortado.length < 15 || cortado === candidatos[candidatos.length - 1]) break;
    candidatos.push(cortado);
  }
  for (const c of candidatos) {
    if (ibanValid(c)) {
      return c.slice(0, 2) + "** **** **** " + c.replace(/\s/g, "").slice(-4) + m.slice(c.length);
    }
  }
  return m;
}

function maskKeep(text: string, keepHead: number, keepTail: number, ch = "*"): string {
  const n = text.length;
  const head = text.slice(0, keepHead);
  const tail = keepTail > 0 ? text.slice(n - keepTail) : "";
  return head + ch.repeat(Math.max(3, n - keepHead - keepTail)) + tail;
}

function maskEmail(m: string): string {
  const at = m.indexOf("@");
  const local = m.slice(0, at);
  const domain = m.slice(at);
  return (local[0] ?? "*") + "***" + domain;
}

const PATTERNS: { type: PiiFinding["type"]; re: RegExp; mask: (m: string) => string }[] = [
  {
    type: "email",
    // correos estándar (no dentro de URLs ya filtradas por el guardián)
    re: /\b[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{2,}\.[A-Za-z]{2,}\b/g,
    mask: maskEmail,
  },
  {
    type: "card",
    // El patrón captura como mucho 16 dígitos desde un límite de palabra. Si
    // algo pegado por delante hace que la ventana no valide con Luhn, NO se
    // enmascara. Es a propósito: se intentó buscar la tarjeta dentro de la
    // ventana probando subsecuencias finales, y el remedio salió peor —
    // «el pedido 1234 5678 9012 3456 7» pasaba a enmascararse. Antes de
    // estropear texto del usuario, se prefiere el límite conocido, que está
    // documentado en `tests/unit/propiedades/perimetro.prop.ts`.
    re: /\b(?:\d[ -]?){13,16}\b/g,
    mask: (m) => {
      const digits = m.replace(/\D/g, "");
      return luhnValid(digits) ? "**** **** **** " + digits.slice(-4) : m;
    },
  },
  {
    type: "iban",
    re: /\b[A-Z]{2}\d{2}(?:[ ]?\d{4}){3,6}[ ]?\d{1,4}\b/g,
    mask: maskIban,
  },
  {
    type: "dni",
    re: /\b(?:[XYZ]\d{7}|[HLKLMNPQRSTUVWX]\d{7}|\d{8})[-\s]?[A-Z]\b/g,
    mask: (m) => (dniValid(m) ? maskKeep(m, 2, 1) : m),
  },
  {
    type: "phone",
    // +34 6xx … · ES móvil 6/7 · fijo 9/8 · EE.UU. (xxx) xxx-xxxx · genérico +ccc
    re:
      /\+(?:\d{1,3}[ .-]?)?(?:\(\d{1,4}\)[ .-]?)?\d{3}(?:[ .-]?\d{2,4}){2,4}\b|\b[679]\d{2}[ .-]?\d{3}[ .-]?\d{3}\b|\b\(\d{3}\)\s?\d{3}[-.]\d{4}\b/g,
    mask: (m) => "***" + m.replace(/\D/g, "").slice(-3),
  },
];

/** Detecta sin modificar (para contadores/avisos) */
export function detectPII(text: string): PiiFinding[] {
  const out: PiiFinding[] = [];
  const { masked } = guard(text);
  for (const { type, re, mask } of PATTERNS) {
    re.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = re.exec(masked))) {
      const preview = mask(m[0]);
      /* La máscara que no cambia significa «el validador no pasó» (Luhn,
       * mod 23, mod 97): no era un dato real, no se cuenta como hallazgo. */
      if (preview === m[0]) continue;
      out.push({ type, preview });
    }
  }
  return out;
}

/** Sustituye zonas protegidas por tokens \u0000n\u0000 (como en compress.ts) */
function guard(text: string): { masked: string; restore: (s: string) => string } {
  const vault: string[] = [];
  const keep = (m: string) => {
    const idx = vault.push(m) - 1;
    return `\u0000${idx}\u0000`;
  };
  const masked = text
    .replace(/```[\s\S]*?```/g, keep)
    .replace(/`[^`\n]+`/g, keep)
    .replace(/data:[a-z/+.-]+;base64,[A-Za-z0-9+/=]+/g, keep);
  return { masked, restore: (s) => s.replace(/\u0000(\d+)\u0000/g, (_, i) => vault[Number(i)] ?? "") };
}

/** Enmascara los PII del texto. Idempotente: los trozos ya enmascarados no re-casan. */
export function maskPII(text: string): PiiResult {
  if (!text || text.length < 7) return { masked: text, findings: [] };
  const { masked, restore } = guard(text);
  const findings: PiiFinding[] = [];
  let out = masked;
  for (const { type, re, mask } of PATTERNS) {
    re.lastIndex = 0;
    out = out.replace(re, (m) => {
      const replacement = mask(m);
      /* Igual que arriba: si la máscara no cambia, el control no pasó y se
       * deja el texto original (Luhn, mod 23, mod 97). */
      if (replacement === m) return m;
      findings.push({ type, preview: replacement });
      return replacement;
    });
  }
  return { masked: restore(out), findings };
}

/** Etiquetas en español para el toast */
export const PII_LABELS: Record<PiiFinding["type"], string> = {
  email: "correo",
  phone: "teléfono",
  card: "tarjeta",
  iban: "IBAN",
  dni: "DNI/NIE",
};

/* ------------------------------------------------------------------ */
/* El escudo aplicado a una conversación                               */
/* ------------------------------------------------------------------ */

/** Un turno tal como entra al escudo. */
export interface TurnoEscudo {
  role: string;
  /** lo que el usuario ESCRIBIÓ */
  content: string;
}

export interface ResultadoEscudo {
  /** los contenidos ya enmascarados, en el mismo orden */
  contenidos: string[];
  total: number;
  tipos: PiiFinding["type"][];
  /** true si algo se encontró en el ÚLTIMO mensaje del usuario (el que acaba
   * de escribir), false si todo venía de mensajes anteriores */
  enEsteMensaje: boolean;
}

/**
 * Aplica el escudo a los mensajes del usuario de una conversación.
 *
 * Dos cosas que aquí NO se hacen, y las dos son a propósito:
 *
 * · **No se toca lo que el usuario adjuntó.** Un correo dentro de un HTML es
 *   contenido del proyecto, no un dato personal escrito en una frase. Cuando
 *   se enmascaraba, el modelo veía `co***@ejemplo.com` en el código y te
 *   devolvía el archivo con el correo roto: el escudo estropeaba tu trabajo
 *   creyendo que te protegía. Los archivos se adjuntan a propósito.
 *
 * · **No se tocan las respuestas del modelo.** Enmascarar lo que él mismo
 *   escribió no protege nada —ya salió y volvió— y le rompe su propio código
 *   en la siguiente vuelta.
 *
 * Se dice además DÓNDE se encontró, porque el aviso daba a entender que era en
 * lo que acababas de escribir aunque vinera de diez mensajes atrás.
 */
export function escudoHistorial(mensajes: readonly TurnoEscudo[], activo: boolean): ResultadoEscudo {
  const contenidos = mensajes.map((m) => m.content);
  if (!activo) return { contenidos, total: 0, tipos: [], enEsteMensaje: false };

  const tipos = new Set<PiiFinding["type"]>();
  let total = 0;
  let enEsteMensaje = false;
  const ultimoUsuario = mensajes.map((m) => m.role).lastIndexOf("user");

  for (let i = 0; i < mensajes.length; i++) {
    if (mensajes[i].role !== "user") continue;
    const r = maskPII(mensajes[i].content);
    if (!r.findings.length) continue;
    contenidos[i] = r.masked;
    total += r.findings.length;
    for (const f of r.findings) tipos.add(f.type);
    if (i === ultimoUsuario) enEsteMensaje = true;
  }
  return { contenidos, total, tipos: [...tipos], enEsteMensaje };
}
