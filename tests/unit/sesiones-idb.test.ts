/** Auditoría §27 — el historial de sesiones sale de la clave única de
 * localStorage y pasa a IndexedDB, con degradación elegante a localStorage
 * cuando IDB no está o falla. Se prueban las funciones puras de reparto y
 * el `almacenHibrido` completo contra un IndexedDB falso mínimo. */
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { partirEstado, unirEstado, almacenHibrido } from "../../src/lib/forja/sesiones-idb";

/* ─── funciones puras: partir y unir ───────────────────────────────────── */

describe("partirEstado", () => {
  it("saca sessions y activeSessionId; el resto se queda en la base ligera", () => {
    const estado = {
      sessions: [{ id: "s1", title: "Hola", messages: [] }],
      activeSessionId: "s1",
      providers: { openai: { apiKey: "sk-x" } },
      settings: { theme: "dark" },
      favorites: [],
    };
    const { base, sesiones } = partirEstado(JSON.stringify(estado));
    const ligero = JSON.parse(base!) as Record<string, unknown>;
    expect(ligero.sessions).toBeUndefined();
    expect(ligero.activeSessionId).toBeUndefined();
    expect(ligero.providers).toEqual({ openai: { apiKey: "sk-x" } });
    expect(ligero.settings).toEqual({ theme: "dark" });
    const grandes = JSON.parse(sesiones!) as Record<string, unknown>;
    expect(grandes.sessions).toEqual([{ id: "s1", title: "Hola", messages: [] }]);
    expect(grandes.activeSessionId).toBe("s1");
  });

  it("un cuerpo que no es un objeto JSON va entero a base y nunca a IDB", () => {
    expect(partirEstado("no soy json")).toEqual({ base: "no soy json", sesiones: null });
    expect(partirEstado("")).toEqual({ base: "", sesiones: null });
  });

  it("un array o un número tampoco se parten (no son objetos de estado)", () => {
    expect(partirEstado(JSON.stringify([1, 2])).sesiones).toBeNull();
    expect(partirEstado(JSON.stringify(42)).sesiones).toBeNull();
  });

  it("un objeto sin sesiones no produce parte de IDB", () => {
    const { base, sesiones } = partirEstado(JSON.stringify({ settings: { a: 1 } }));
    expect(sesiones).toBeNull();
    expect(JSON.parse(base!)).toEqual({ settings: { a: 1 } });
  });
});

describe("unirEstado", () => {
  const base = JSON.stringify({ providers: { p: 1 }, settings: { theme: "light" } });
  const sesiones = JSON.stringify({ sessions: [{ id: "s9" }], activeSessionId: "s9" });

  it("une las dos mitades y las sesiones de IDB mandan", () => {
    const union = JSON.parse(unirEstado(base, sesiones)!) as Record<string, unknown>;
    expect(union.providers).toEqual({ p: 1 });
    expect(union.sessions).toEqual([{ id: "s9" }]);
    expect(union.activeSessionId).toBe("s9");
  });

  it("sin parte de IDB, manda la copia de localStorage tal cual", () => {
    expect(unirEstado(base, null)).toBe(base);
  });

  it("sin copia local (primera vez tras limpiar), manda solo la parte de sesiones", () => {
    expect(JSON.parse(unirEstado(null, sesiones)!)).toEqual({
      sessions: [{ id: "s9" }],
      activeSessionId: "s9",
    });
  });

  it("con las dos nulas no hay nada que leer", () => {
    expect(unirEstado(null, null)).toBeNull();
  });

  it("una mitad corrupta no tumba la lectura: manda la otra", () => {
    expect(unirEstado(base, "{corrupto")).toBe(base);
    expect(JSON.parse(unirEstado(null, sesiones)!)).toEqual(JSON.parse(sesiones));
  });
});

/* ─── almacenHibrido contra un IndexedDB falso ─────────────────────────── */

/** IndexedDB falso: un Map por tienda, peticiones que resuelven en
 * microtarea, con interruptor de fallo. Suficiente para el adaptador
 * (open + upgrade + put/get/delete) y nada más. */
function crearIdbFalso() {
  const tiendas = new Map<string, Map<string, unknown>>();
  const estado = { fallarApertura: false, fallarOperacion: false };
  const db = {
    objectStoreNames: { contains: (n: string) => tiendas.has(n) },
    createObjectStore: (n: string) => void tiendas.set(n, new Map()),
    transaction: (_n: string, _m: string) => ({
      objectStore: () => ({
        put: (v: unknown, k: string) =>
          peticion(() => {
            if (estado.fallarOperacion) throw new Error("fallo forzado de operación");
            tiendas.get(_n)!.set(k, v);
            return k;
          }),
        get: (k: string) =>
          peticion(() => {
            if (estado.fallarOperacion) throw new Error("fallo forzado de operación");
            return tiendas.get(_n)!.get(k);
          }),
        delete: (k: string) =>
          peticion(() => {
            tiendas.get(_n)!.delete(k);
            return undefined;
          }),
      }),
    }),
  };
  function peticion<T>(trabajo: () => T) {
    const s = {
      result: undefined as unknown,
      onsuccess: null as ((e: unknown) => void) | null,
      onerror: null as ((e: unknown) => void) | null,
      onupgradeneeded: null as ((e: unknown) => void) | null,
    };
    queueMicrotask(() => {
      try {
        if (estado.fallarApertura || estado.fallarOperacion) throw new Error("fallo forzado");
        s.result = trabajo();
        // como en el IDB real: upgrade primero, éxito después (solo open usa
        // onupgradeneeded; en el resto es null y no pasa nada).
        s.onupgradeneeded?.({ target: s });
        s.onsuccess?.({ target: s });
      } catch {
        s.onerror?.({ target: s });
      }
    });
    return s;
  }
  const idb = {
    open: (_nombre: string, _version: number) => {
      const s = peticion(() => db);
      return Object.assign(s, {
        onupgradeneeded: null as ((e: unknown) => void) | null,
      });
    },
  };
  return { idb, tiendas, estado };
}

describe("almacenHibrido (StateStorage de zustand)", () => {
  // Un único fake para todo el fichero: el adaptador cachea la conexión de
  // IndexedDB a nivel de módulo (como en el navegador, donde la base ya
  // existe entre visitas), así que los tests comparten la misma base y por
  // test se limpia su contenido, no el objeto.
  const idbFalso = crearIdbFalso();
  const mapaLocal = new Map<string, string>();

  beforeEach(() => {
    idbFalso.tiendas.clear();
    idbFalso.tiendas.set("estado", new Map()); // como una base ya "instalada"
    idbFalso.estado.fallarApertura = false;
    idbFalso.estado.fallarOperacion = false;
    mapaLocal.clear();
    vi.stubGlobal(
      "window",
      {
        localStorage: {
          getItem: (k: string) => mapaLocal.get(k) ?? null,
          setItem: (k: string, v: string) => void mapaLocal.set(k, v),
          removeItem: (k: string) => void mapaLocal.delete(k),
        },
        dispatchEvent: () => true,
      }
    );
    vi.stubGlobal("indexedDB", idbFalso.idb);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  const estadoCompleto = JSON.stringify({
    sessions: [{ id: "s1", title: "Proyecto", messages: [{ role: "user", content: "hola" }] }],
    activeSessionId: "s1",
    providers: { openai: { apiKey: "sk-x" } },
    settings: { theme: "dark" },
  });
  const almacen = () => almacenHibrido();

  it("sin IndexedDB disponible: escribe todo en localStorage y lo lee de ahí (comportamiento de siempre)", async () => {
    vi.stubGlobal("indexedDB", undefined); // typeof -> "undefined"
    await almacen().setItem("forja-ai-v1", estadoCompleto);
    const local = mapaLocal.get("forja-ai-v1")!;
    expect(JSON.parse(local)).toEqual(JSON.parse(estadoCompleto)); // completo, con sesiones
    await expect(almacen().getItem("forja-ai-v1")).resolves.toBe(local);
  });

  it("IDB que falla al guardar: el estado COMPLETO cae en localStorage, nada se pierde", async () => {
    idbFalso.estado.fallarOperacion = true;
    await almacen().setItem("forja-ai-v1", estadoCompleto);
    const local = JSON.parse(mapaLocal.get("forja-ai-v1")!) as Record<string, unknown>;
    expect(local.sessions).toBeDefined(); // no se separó: copia completa
    expect(local.providers).toBeDefined();
    await expect(almacen().getItem("forja-ai-v1")).resolves.toBe(mapaLocal.get("forja-ai-v1"));
  });

  it("flujo feliz: las sesiones van a IDB y la copia de localStorage queda ligera", async () => {
    await almacen().setItem("forja-ai-v1", estadoCompleto);
    const ligero = JSON.parse(mapaLocal.get("forja-ai-v1")!) as Record<string, unknown>;
    expect(ligero.sessions).toBeUndefined();
    expect(ligero.settings).toEqual({ theme: "dark" });
    const enIdb = idbFalso.tiendas.get("estado")!;
    expect(enIdb.size).toBe(1);
    const grande = JSON.parse(enIdb.get("forja-ai-v1") as string) as Record<string, unknown>;
    expect(grande.sessions).toEqual(JSON.parse(estadoCompleto).sessions);
    // la lectura vuelve a unir el estado completo (el orden de las claves
    // cambia: primero la base ligera, luego las sesiones de IDB)
    const leido = JSON.parse((await almacen().getItem("forja-ai-v1"))!) as Record<string, unknown>;
    expect(leido).toEqual(JSON.parse(estadoCompleto));
  });

  it("migración real: usuario viejo con todo en localStorage; al primer guardado el historial pasa a IDB", async () => {
    // instalación vieja: localStorage tiene el estado entero, IDB está vacío
    mapaLocal.set("forja-ai-v1", estadoCompleto);
    await expect(almacen().getItem("forja-ai-v1")).resolves.toBe(estadoCompleto); // se hidrata completo
    await almacen().setItem("forja-ai-v1", estadoCompleto); // primer guardado tras la actualización
    expect(JSON.parse(mapaLocal.get("forja-ai-v1")!).sessions).toBeUndefined(); // quedó ligera
    expect(idbFalso.tiendas.get("estado")!.size).toBe(1); // el historial vive en IDB
    const leido = JSON.parse((await almacen().getItem("forja-ai-v1"))!) as Record<string, unknown>;
    expect(leido).toEqual(JSON.parse(estadoCompleto)); // y se sigue leyendo completo
  });

  it("IDB que falla DESPUÉS de haber funcionado: la lectura cae a la copia ligera sin lanzar", async () => {
    await almacen().setItem("forja-ai-v1", estadoCompleto); // guardado feliz: local ligera + IDB
    idbFalso.estado.fallarOperacion = true; // IDB se estropea
    await expect(almacen().getItem("forja-ai-v1")).resolves.toBe(mapaLocal.get("forja-ai-v1"));
  });

  it("delItem borra las dos mitades", async () => {
    await almacen().setItem("forja-ai-v1", estadoCompleto);
    await almacen().removeItem("forja-ai-v1");
    expect(mapaLocal.has("forja-ai-v1")).toBe(false);
    expect(idbFalso.tiendas.get("estado")!.size).toBe(0);
    await expect(almacen().getItem("forja-ai-v1")).resolves.toBeNull();
  });
});
