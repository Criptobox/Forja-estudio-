"use client";
/** FORJA IA — El iframe del motor Tinta (solo navegador).
 *
 * Se crea una vez, la primera vez que se usa, colgado del <body>: invisible
 * mientras dibuja (pero con su tamaño real, porque Tinta mide el contraste con
 * el DOM) y a pantalla completa mientras trabaja el equipo de agentes, que es
 * lo único que enseña. Solo acepta mensajes de ese iframe y del mismo origen. */
import { crearClienteTinta, type CanalTinta, type ClienteTinta } from "./cliente";
import { TINTA_VERSION } from "./version";
import { useForja } from "@/lib/forja/store";
import { ACCENTS, ACCENT_CUSTOM } from "@/lib/forja/accent";

/** La versión va en la dirección para que una copia nueva no se sirva desde caché. */
export const RUTA_MOTOR = `/tinta/motor.html?motor=1&v=${TINTA_VERSION}`;

/** Unificación visual: el cromo del editor Tinta adopta el acento y el TEMA vivo de
 * FORJA (parámetro `acc` saneado a hex de 6 y `tema=dark|light`). Así el editor
 * embebido deja de parecer «una app dentro de otra»: misma piel, mismo acento.
 * Si algo falla, la ruta queda como siempre — nunca bloquea el motor por un color. */
function rutaMotorConAcento(): string {
  const tema = (() => {
    try {
      return document.documentElement.classList.contains("dark") ? "dark" : "light";
    } catch {
      return "light";
    }
  })();
  try {
    const s = useForja.getState().settings;
    const hex = s.accent === ACCENT_CUSTOM ? s.accentCustom : (ACCENTS.find((a) => a.id === s.accent)?.hex ?? "");
    if (/^#[0-9a-fA-F]{6}$/.test(hex)) return `${RUTA_MOTOR}&acc=${encodeURIComponent(hex)}&tema=${tema}`;
  } catch {
    /* sin store montado: ruta normal con el tema del chat */
  }
  return `${RUTA_MOTOR}&tema=${tema}`;
}

/** Prefetch del motor en reposo: la primera apertura del editor baja 2.1 MB de golpe;
 *  con el HTML ya en caché HTTP, el editor abre al instante. Se inyecta UNA vez por
 *  página, en segundo plano y sin costo para quien va con datos justos (save-data o 2g). */
let prefetched = false;

export function prefetchMotor(): void {
  if (prefetched) return;
  prefetched = true;
  try {
    const con = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (con && (con.saveData === true || /^(slow-)?2g$/.test(con.effectiveType ?? ""))) return;
  } catch {
    /* sin Connection API: se hace el prefetch igual */
  }
  const link = document.createElement("link");
  link.rel = "prefetch";
  link.href = rutaMotorConAcento();
  link.setAttribute("fetchpriority", "low");
  document.head.appendChild(link);
}

let actual: { cliente: ClienteTinta; mostrar: (si: boolean) => void } | null = null;

const OCULTO = "position:fixed;inset:0;width:100vw;height:100dvh;border:0;z-index:2147483000;opacity:0;pointer-events:none;background:transparent";
const VISIBLE = "position:fixed;inset:0;width:100vw;height:100dvh;border:0;z-index:2147483000;opacity:1;pointer-events:auto;background:transparent";

export function motorTinta(): { cliente: ClienteTinta; mostrar: (si: boolean) => void } {
  if (actual) return actual;
  const marco = document.createElement("iframe");
  marco.src = rutaMotorConAcento();
  marco.title = "Motor de diseño Tinta";
  marco.setAttribute("aria-hidden", "true");
  marco.tabIndex = -1;
  marco.style.cssText = OCULTO;
  document.body.appendChild(marco);
  const canal: CanalTinta = {
    enviar: (m) => marco.contentWindow?.postMessage(m, window.location.origin),
    escuchar: (f) => {
      const h = (ev: MessageEvent) => {
        if (ev.source !== marco.contentWindow || ev.origin !== window.location.origin) return;
        f(ev.data);
      };
      window.addEventListener("message", h);
      return () => window.removeEventListener("message", h);
    },
  };
  const cliente = crearClienteTinta(canal);
  const mostrar = (si: boolean) => {
    marco.style.cssText = si ? VISIBLE : OCULTO;
    if (si) marco.removeAttribute("aria-hidden");
    else marco.setAttribute("aria-hidden", "true");
    marco.tabIndex = si ? 0 : -1;
    if (si) marco.focus();
  };
  actual = { cliente, mostrar };
  return actual;
}
