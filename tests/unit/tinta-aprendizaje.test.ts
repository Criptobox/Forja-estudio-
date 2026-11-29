import { describe, expect, it, beforeEach } from "vitest";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const TintaEquipo = require("../../tinta/web/js/tinta-equipo.js");

/** Un localStorage de juguete: suficiente para probar que el aprendizaje
 *  se guarda, se lee y decide preferencias sin depender del navegador. */
const memoria = new Map<string, string>();
const localStorage = {
  getItem: (k: string) => memoria.get(k) ?? null,
  setItem: (k: string, v: string) => void memoria.set(k, String(v)),
  removeItem: (k: string) => void memoria.delete(k),
};
(globalThis as Record<string, unknown>).localStorage = localStorage;

const limpia = () => memoria.clear();

describe("autoaprendizaje del equipo de Tinta", () => {
  beforeEach(limpia);

  it("lo aceptado entra en las queridas del sector", () => {
    TintaEquipo.aprendizaje.guarda({ ev: "aceptado", sector: "tienda", paleta: "musgo", modo: "dark" });
    TintaEquipo.aprendizaje.guarda({ ev: "aceptado", sector: "tienda", paleta: "noche", modo: "dark" });
    const pref = TintaEquipo.aprendizaje.preferencia("tienda");
    expect(pref.queridas).toContain("musgo");
    expect(pref.queridas).toContain("noche");
    expect(pref.vetadas).toEqual([]);
  });

  it("lo aceptado en otro sector no contamina este", () => {
    TintaEquipo.aprendizaje.guarda({ ev: "aceptado", sector: "tienda", paleta: "musgo" });
    expect(TintaEquipo.aprendizaje.preferencia("comida").queridas).toEqual([]);
  });

  it("una paleta rechazada dos veces se veta; aceptada después, se perdona", () => {
    TintaEquipo.aprendizaje.guarda({ ev: "descartado", sector: "tienda", paleta: "lavanda" });
    expect(TintaEquipo.aprendizaje.preferencia("tienda").vetadas).toEqual([]);   // una sola vez no basta
    TintaEquipo.aprendizaje.guarda({ ev: "descartado", sector: "tienda", paleta: "lavanda" });
    expect(TintaEquipo.aprendizaje.preferencia("tienda").vetadas).toEqual(["lavanda"]);
    TintaEquipo.aprendizaje.guarda({ ev: "aceptado", sector: "tienda", paleta: "lavanda" });
    TintaEquipo.aprendizaje.guarda({ ev: "aceptado", sector: "tienda", paleta: "lavanda" });
    expect(TintaEquipo.aprendizaje.preferencia("tienda").vetadas).toEqual([]);   // 2 aceptos > 2 rechazos
  });

  it("las queridas van por más aceptos primero", () => {
    for (let i = 0; i < 3; i++) TintaEquipo.aprendizaje.guarda({ ev: "aceptado", sector: "comida", paleta: "cafe" });
    TintaEquipo.aprendizaje.guarda({ ev: "aceptado", sector: "comida", paleta: "mandarina" });
    expect(TintaEquipo.aprendizaje.preferencia("comida").queridas[0]).toBe("cafe");
  });

  it("el historial tiene tope y guarda la idea recortada", () => {
    for (let i = 0; i < 90; i++) TintaEquipo.aprendizaje.guarda({ ev: "aceptado", sector: "salud", paleta: "aqua", idea: "x".repeat(200) });
    const lista = TintaEquipo.aprendizaje.lee();
    expect(lista.length).toBeLessThanOrEqual(80);
    expect((lista.at(-1) as { idea: string }).idea.length).toBeLessThanOrEqual(80);
  });

  it("las fuentes aceptadas entran en la preferencia y las rechazadas dos veces se vetan", () => {
    TintaEquipo.aprendizaje.guarda({ ev: "aceptado", sector: "hogar", fuente: "redondeada" });
    TintaEquipo.aprendizaje.guarda({ ev: "aceptado", sector: "hogar", fuente: "redondeada" });
    TintaEquipo.aprendizaje.guarda({ ev: "descartado", sector: "hogar", fuente: "tecnica" });
    TintaEquipo.aprendizaje.guarda({ ev: "descartado", sector: "hogar", fuente: "tecnica" });
    const pref = TintaEquipo.aprendizaje.preferencia("hogar");
    expect(pref.fuentes.queridas[0]).toBe("redondeada");
    expect(pref.fuentes.vetadas).toEqual(["tecnica"]);
  });

  it("el modo aprendido se inclina solo con señal clara (2 o más aceptos de un lado)", () => {
    TintaEquipo.aprendizaje.guarda({ ev: "aceptado", sector: "hogar", paleta: "terracota", modo: "dark" });
    expect(TintaEquipo.aprendizaje.preferencia("hogar").modo).toBeNull();          // un solo acepto no basta
    TintaEquipo.aprendizaje.guarda({ ev: "aceptado", sector: "hogar", paleta: "noche", modo: "dark" });
    TintaEquipo.aprendizaje.guarda({ ev: "aceptado", sector: "hogar", paleta: "carbon", modo: "light" });
    expect(TintaEquipo.aprendizaje.preferencia("hogar").modo).toBe("dark");        // 2 oscuros > 1 claro
  });

  it("sin storage el equipo decide como siempre y no se rompe", () => {
    (globalThis as Record<string, unknown>).localStorage = undefined;
    try {
      expect(TintaEquipo.aprendizaje.lee()).toEqual([]);
      expect(() => TintaEquipo.aprendizaje.guarda({ ev: "aceptado", sector: "tienda", paleta: "musgo" })).not.toThrow();
      expect(TintaEquipo.aprendizaje.preferencia("tienda")).toEqual({ queridas: [], vetadas: [], fuentes: { queridas: [], vetadas: [] }, modo: null });
    } finally {
      (globalThis as Record<string, unknown>).localStorage = localStorage;
    }
  });

  describe("integración en plan()", () => {
    /** Un env mínimo del motor: sector salud (sin ambiente en el brief, sin fuente de sector)
     *  y paletas claras/oscuras para poder ver la inclinación aprendida. */
    const env = {
      sectorOf: (i: string) => (/salud|cita|m[eé]dic|resultad/i.test(i) ? { id: "salud", name: "Salud" } : null),
      templates: [{
        id: "t-salud", sector: "salud", name: "Salud simple", desc: "app de salud", brief: "app de salud",
        palette: "aqua", font: "", mode: "light", background: null, texts: {},
        blocks: [{ id: "b-hero" }, { id: "b-lista" }]
      }],
      problems: () => [] as unknown[],
      palettes: [
        { id: "aqua", name: "Aqua", dark: false },
        { id: "bruma", name: "Bruma", dark: false },
        { id: "noche", name: "Noche", dark: true },
        { id: "carbon", name: "Carbón", dark: true }
      ],
      fonts: [{ id: "humanista" }, { id: "editorial" }, { id: "redondeada" }],
      roleOf: () => "otro",
      byId: {} as Record<string, unknown>,
      family: (p: { id: string }) => p.id.split("-")[0]
    };
    const IDEA = "una app para pedir citas medicas y ver mis resultados";
    const vetaTodoMenos = (fuente: string) => {
      ["jakarta", "geometrica", "humanista", "redondeada", "elegante", "tecnica", "clasica"].filter(f => f !== fuente).forEach(f => {
        TintaEquipo.aprendizaje.guarda({ ev: "descartado", sector: "salud", fuente: f });
        TintaEquipo.aprendizaje.guarda({ ev: "descartado", sector: "salud", fuente: f });
      });
    };

    it("sin memoria, la plantilla manda: paleta y modo claros", () => {
      const plan = TintaEquipo.plan(env, IDEA);
      expect(plan.A.mode).toBe("light");
      expect(plan.A.palette).toBe("aqua");
    });

    it("con el modo aprendido, el equipo sale oscuro con paleta oscura", () => {
      TintaEquipo.aprendizaje.guarda({ ev: "aceptado", sector: "salud", paleta: "noche", modo: "dark" });
      TintaEquipo.aprendizaje.guarda({ ev: "aceptado", sector: "salud", paleta: "carbon", modo: "dark" });
      const plan = TintaEquipo.plan(env, IDEA);
      expect(plan.A.mode).toBe("dark");
      expect(env.palettes.find(p => p.id === plan.A.palette)?.dark).toBe(true);
    });

    it("con receta de la IA, el modo aprendido no secuestra el de la receta (viaja por GUSTOS)", () => {
      TintaEquipo.aprendizaje.guarda({ ev: "aceptado", sector: "salud", paleta: "noche", modo: "dark" });
      TintaEquipo.aprendizaje.guarda({ ev: "aceptado", sector: "salud", paleta: "carbon", modo: "dark" });
      const receta = { ...env.templates[0], mode: "light", palette: "aqua" };
      const plan = TintaEquipo.plan(env, IDEA, receta);
      expect(plan.A.mode).toBe("light");
      expect(plan.A.palette).toBe("aqua");
    });

    it("la fuente aprendida entra en la variación y la fuente del sector vetada cede", () => {
      vetaTodoMenos("editorial");
      TintaEquipo.aprendizaje.guarda({ ev: "aceptado", sector: "salud", fuente: "editorial" });
      TintaEquipo.aprendizaje.guarda({ ev: "aceptado", sector: "salud", fuente: "editorial" });
      const plan = TintaEquipo.plan(env, IDEA);
      expect(plan.A.font).toBe("editorial");
    });
  });
});
