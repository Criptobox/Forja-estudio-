"use client";
/** Forja IA — Almacenamiento híbrido para el historial de sesiones.
 *
 * El problema (auditoría §27): TODO el estado persistido de la app —sesiones
 * con su historial completo incluido— vivía en la única clave
 * `forja-ai-v1` de localStorage. LocalStorage tiene un tope de ~5 MB en la
 * mayoría de los navegadores y cada `setItem` reescribe el blob entero: un
 * historial largo llena la cuota y, cuando persist no puede escribir, no se
 * guarda NADA (ni ajustes, ni claves, ni conversaciones) — el mismo
 * problema que ya resolvió `attachment-blob.ts` para los binarios.
 *
 * La solución: un `StateStorage` de zustand que reparte el estado al
 * escribir. Las claves grandes (`sessions`, `activeSessionId`) van a
 * IndexedDB (base `forja-sesiones`, sin el techo de 5 MB); el resto
 * (ajustes, proveedores, favoritos…) sigue en localStorage, donde el
 * panel de salud y la bóveda pueden verlo. Al leer, se vuelve a unir.
 *
 * Resistencia (el principio de la casa: «si algo sale mal, se conserva lo
 * viejo»):
 *  - Si IndexedDB no está (SSR, modo privado, permiso denegado) o falla la
 *    escritura, se escribe el estado COMPLETO en localStorage — el
 *    comportamiento de siempre. Nada se pierde, solo no mejora la cuota.
 *  - Si falla la lectura de IndexedDB, se devuelve la copia de localStorage
 *    tal cual (sin historial si este ya vivía en IDB; IDB disponible sí es,
 *    y volver a fallar después de haber funcionado es rarísimo).
 *  - El orden de escritura es primero IndexedDB y luego localStorage: si
 *    IDB funciona, la copia de localStorage queda LIGERA (sin sesiones);
 *    si no, queda completa. Nunca queda un estado a medio escribir.
 *
 * Nada de esto cambia la forma del estado persistido (mismo `version: 1`,
 * mismo `merge`): el reparto es físico, no de esquema. Solo `store.ts`
 * usa este módulo; nadie más lee `forja-ai-v1` directamente.
 */

const DB_NAME = "forja-sesiones";
const STORE = "estado";
const DB_VERSION = 1;

/** Claves del estado persistido que se mandan a IndexedDB. */
const CLAVES_IDB = ["sessions", "activeSessionId"] as const;

let dbPromise: Promise<IDBDatabase> | null = null;

function idbDisponible(): boolean {
  return typeof indexedDB !== "undefined" && typeof window !== "undefined";
}

function abrirDb(): Promise<IDBDatabase> {
  if (!idbDisponible()) return Promise.reject(new Error("IndexedDB no disponible"));
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error ?? new Error("No se pudo abrir IndexedDB"));
      req.onblocked = () => reject(new Error("IndexedDB bloqueado por otra pestaña"));
    });
    // Si la apertura falla, reseteamos la caché para que el próximo intento vuelva a probar.
    dbPromise.catch(() => {
      dbPromise = null;
    });
  }
  return dbPromise;
}

function conStore<T>(modo: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return abrirDb().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const tx = db.transaction(STORE, modo);
        const req = fn(tx.objectStore(STORE));
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      })
  );
}

/* ─── separación y unión del estado (puras, probadas) ──────────────────── */

export interface EstadoPartido {
  /** Copia ligera para localStorage (sin las claves que van a IDB), ya
   * serializada. `null` si el valor de entrada no era un objeto JSON. */
  base: string | null;
  /** JSON solo con las claves grandes, para IndexedDB. `null` si el estado
   * no traía ninguna (no debería pasar con el `partialize` actual). */
  sesiones: string | null;
}

/** Parte el JSON persistido en «ligero» y «sesiones». Nunca lanza: con un
 * cuerpo que no es un objeto, devuelve todo en `base` (sin IDB). */
export function partirEstado(valor: string): EstadoPartido {
  try {
    const obj = JSON.parse(valor) as Record<string, unknown>;
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
      return { base: valor, sesiones: null };
    }
    const grandes: Record<string, unknown> = {};
    let alguna = false;
    for (const clave of CLAVES_IDB) {
      if (clave in obj) {
        grandes[clave] = obj[clave];
        alguna = true;
      }
      delete obj[clave];
    }
    return {
      base: JSON.stringify(obj),
      sesiones: alguna ? JSON.stringify(grandes) : null,
    };
  } catch {
    return { base: valor, sesiones: null };
  }
}

/** Une la copia ligera de localStorage con la parte de sesiones de IndexedDB.
 * IDB manda cuando tiene las dos claves: se escribe después de localStorage,
 * así que es la copia nueva. Nunca lanza; `null` si no hay nada que leer. */
export function unirEstado(base: string | null, sesiones: string | null): string | null {
  if (!sesiones) return base;
  try {
    const grande = JSON.parse(sesiones) as Record<string, unknown>;
    if (!base) return JSON.stringify(grande);
    const ligero = JSON.parse(base) as Record<string, unknown>;
    return JSON.stringify({ ...ligero, ...grande });
  } catch {
    // Cuerpo a medio escribir o corrupto: manda lo que se pueda leer.
    return base ?? sesiones;
  }
}

/* ─── lecturas/escrituras de localStorage, sin lanzar ──────────────────── */

function leerLocal(name: string): string | null {
  try {
    return window.localStorage.getItem(name);
  } catch {
    return null;
  }
}

function escribirLocal(name: string, value: string): void {
  try {
    window.localStorage.setItem(name, value);
  } catch (e) {
    // Misma señal que `safeLocalStorage` (aviso-cuota.tsx la convierte en
    // toast): con el reparto esto solo pasa si los AJUSTES no caben.
    console.warn("[forja] No se pudo persistir en localStorage (¿cuota llena?)", e);
    try {
      window.dispatchEvent(new CustomEvent("forja:cuota-almacen"));
    } catch {
      /* ignore */
    }
  }
}

function borrarLocal(name: string): void {
  try {
    window.localStorage.removeItem(name);
  } catch {
    /* ignore */
  }
}

/* ─── el StateStorage que zustand consume ──────────────────────────────── */

async function guardarEstadoIdb(name: string, sesiones: string): Promise<boolean> {
  try {
    await conStore("readwrite", (s) => s.put(sesiones, name));
    return true;
  } catch {
    return false;
  }
}

async function leerEstadoIdb(name: string): Promise<string | null> {
  try {
    const v = (await conStore<string | undefined>("readonly", (s) => s.get(name))) as
      | string
      | undefined;
    return typeof v === "string" ? v : null;
  } catch {
    return null;
  }
}

async function borrarEstadoIdb(name: string): Promise<void> {
  try {
    await conStore("readwrite", (s) => s.delete(name));
  } catch {
    /* ignore */
  }
}

/** El almacenamiento híbrido: misma interfaz que `safeLocalStorage`
 * (StateStorage de zustand), con las sesiones en IndexedDB. */
export function almacenHibrido() {
  return {
    getItem: (name: string): Promise<string | null> => {
      const local = leerLocal(name);
      if (!idbDisponible()) return Promise.resolve(local);
      return leerEstadoIdb(name).then((idb) => unirEstado(local, idb));
    },
    setItem: (name: string, value: string): Promise<void> => {
      const { base, sesiones } = partirEstado(value);
      // Cuerpo sin sesiones o no-JSON, o IDB no disponible: comportamiento
      // de siempre (todo a localStorage, sin lanzar).
      if (!sesiones || !base || !idbDisponible()) {
        escribirLocal(name, value);
        return Promise.resolve();
      }
      // Primero IDB; si entra, la copia de localStorage queda ligera.
      // Si no, la copia de localStorage queda completa (lo de siempre).
      return guardarEstadoIdb(name, sesiones).then((ok) => {
        escribirLocal(name, ok ? base : value);
      });
    },
    removeItem: (name: string): Promise<void> => {
      borrarLocal(name);
      if (!idbDisponible()) return Promise.resolve();
      return borrarEstadoIdb(name);
    },
  };
}
