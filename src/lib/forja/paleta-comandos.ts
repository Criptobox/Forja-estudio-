/** Forja IA — Lógica pura de la paleta de comandos (función nueva B1).
 *
 * Todo lo que se puede probar sin DOM vive aquí: el atajo que abre la
 * paleta (Ctrl/Cmd+K), el filtro por texto (tolerante a acentos y
 * mayúsculas, porque buscar «ambar» debe encontrar «Ámbar») y el orden
 * estable de resultados. El componente (`command-palette.tsx`) se limita
 * a montarlo dentro del diálogo de cmdk, que aporta navegación con
 * flechas, Enter, Escape y trampa de foco.
 */

export interface AccionPaleta {
  id: string;
  /** etiqueta visible (español de España) */
  etiqueta: string;
  /** grupo del listado («Conversación», «Apariencia», «Paneles», «Acento») */
  grupo: string;
  /** atajo de teclado si lo hay, para enseñarlo a la derecha */
  atajo?: string;
  /** texto extra para buscar (sin acentos, minúsculas) */
  palabras?: string[];
  ejecutar: () => void;
}

/** Minúsculas y sin diacríticos: «Ámbar» y «ambar» se comparan iguales.
 * NFD separa la vocal de su tilde y la clase Diacrítico la quita. */
export function normalizarTexto(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

/** Puntuación de una acción contra la búsqueda: 1 si la etiqueta (sin
 * acentos) contiene el texto, 0.5 si solo acierta en las palabras clave o
 * en el inicio de una palabra de la etiqueta, 0 si no pinta. Con búsqueda
 * vacía todo se muestra, en orden. */
export function puntuarAccion(valor: string, busqueda: string, palabras: string[] = []): number {
  const q = normalizarTexto(busqueda);
  if (!q) return 1;
  const etiqueta = normalizarTexto(valor);
  if (etiqueta.includes(q)) return 1;
  if (palabras.some((p) => normalizarTexto(p).includes(q))) return 0.5;
  const partes = etiqueta.split(/\s+/);
  if (partes.some((p) => p.startsWith(q))) return 0.5;
  return 0;
}

/** Filtra y ordena: primero los aciertos exactos en la etiqueta, luego los
 * de palabra clave, y a igual puntuación el orden de la lista (estable). */
export function accionesVisibles(acciones: AccionPaleta[], busqueda: string): AccionPaleta[] {
  return acciones
    .map((a, i) => ({ a, i, puntos: puntuarAccion(a.etiqueta, busqueda, a.palabras ?? []) }))
    .filter((x) => x.puntos > 0)
    .sort((x, y) => y.puntos - x.puntos || x.i - y.i)
    .map((x) => x.a);
}

/** ¿Este evento de teclado es el atajo de la paleta? Ctrl/Cmd + K, sin
 * Shift ni Alt (Shift+K queda libre para quien lo use en el compositor). */
export function esAtajoPaleta(ev: {
  ctrlKey: boolean;
  metaKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
  key: string;
}): boolean {
  if (ev.shiftKey || ev.altKey) return false;
  if (!ev.ctrlKey && !ev.metaKey) return false;
  return ev.key.toLowerCase() === "k";
}
