import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ACCENTS } from "../../src/lib/forja/accent";

/* Biblioteca de acentos (v4.75.0): las paletas aportadas por el usuario
 * entraron como presets. Este contrato evita los dos fallos tontos al
 * añadir uno nuevo: que aparezca en la cuadrícula de Ajustes pero no pinte
 * nada (falta el bloque CSS), o que quede un bloque huérfano sin chip. */

const RAIZ = join(import.meta.dirname, "../..");
const CSS = readFileSync(join(RAIZ, "src/app/globals.css"), "utf8");

const VARIABLES = [
  "--forja-acento",
  "--forja-secundario",
  "--forja-terciario",
  "--primary",
  "--ring",
  "--sidebar-primary",
  "--sidebar-ring",
] as const;

describe("biblioteca de acentos — sincronía preset ⇄ CSS", () => {
  it("cada preset tiene su bloque html[data-accent] con las 7 variables", () => {
    for (const a of ACCENTS) {
      const bloque = CSS.match(new RegExp(`html\\[data-accent="${a.id}"\\]\\s*\\{([^}]*)\\}`));
      expect(bloque, `el acento "${a.id}" no tiene bloque CSS`).not.toBeNull();
      for (const v of VARIABLES) {
        expect(bloque![1], `"${a.id}" le falta ${v}`).toContain(v);
      }
    }
  });

  it("no quedan bloques de acento huérfanos sin preset", () => {
    const ids = [...CSS.matchAll(/html\[data-accent="([a-z]+)"\]/g)].map((m) => m[1]);
    for (const id of ids) {
      expect(ACCENTS.some((a) => a.id === id), `bloque huérfano: "${id}"`).toBe(true);
    }
  });

  it("los ids son únicos y válidos como selector CSS", () => {
    const ids = ACCENTS.map((a) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z]+$/);
  });

  it("la biblioteca quedó en 30 presets (6 originales + 24 de las paletas)", () => {
    expect(ACCENTS).toHaveLength(30);
  });
});
