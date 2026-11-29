import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import * as motor from "../../src/lib/forja/motor";
// Comprobación de tipos en tiempo de compilación: el barril sigue
// reexportando la base compartida (tipos.ts) que el propio núcleo v4 usa.
import type {
  ConfigForja,
  PeticionForja,
  ResultadoForja,
  LlamadaModelo,
} from "../../src/lib/forja/motor";

/** Auditoría §22 — el motor v3 quedó cerrado: la superficie pública del
 * barril `src/lib/forja/motor` es la serie v4. Este guardián falla si
 * alguien vuelve a exportar un módulo del pipeline v3 o si desaparece un
 * punto de entrada v4 que los hosts (Estudio y chat) consumen. */

const MODULOS_V3_CERRADOS = [
  "./director",
  "./arena",
  "./benchmark",
  "./modelo",
  "./equipo",
  "./habilidades",
  "./representacion",
  "./nucleo-extractos",
  "./fuentes-usuario",
] as const;

/** Un símbolo representativo de cada módulo v3 cerrado: si volviera a
 * exportarse, aparecería en el namespace del barril y el guardián lo caza. */
const SIMBOLOS_V3_PROHIBIDOS = [
  "estudioForja", // director v3
  "arenaForja", // arena v3
  "correrBenchmark", // benchmark
  "fichaForja", // modelo
  "EQUIPO_FORJA", // equipo
  "HABILIDADES_FORJA", // habilidades
  "sugerirRepresentaciones", // representacion
  "extraerDecisiones", // nucleo-extractos
  "anadirFuente", // fuentes-usuario
] as const;

/** Puntos de entrada v4 que deben seguir siendo públicos. */
const API_V4_ESPERADA = [
  "ejecutarMvpForja", // nucleo-v4
  "arquetipoDeFamilia", // director2
  "promptDirector2", // director2
  "arena2Forja", // arena2
  "planArena", // arena2
  "VERSION_FORJA", // version
] as const;

describe("API pública del motor (cierre v3)", () => {
  it("expone los puntos de entrada de la serie v4", () => {
    for (const simbolo of API_V4_ESPERADA) {
      expect(
        motor[simbolo as keyof typeof motor],
        `falta ${simbolo} en la API pública del motor`
      ).toBeDefined();
    }
  });

  it("no exporta ningún símbolo del pipeline v3 cerrado", () => {
    for (const simbolo of SIMBOLOS_V3_PROHIBIDOS) {
      expect(
        motor[simbolo as keyof typeof motor],
        `${simbolo} (v3) volvió a la superficie pública`
      ).toBeUndefined();
    }
  });

  it("el barril no reexporta los módulos v3 cerrados", () => {
    const barril = readFileSync(
      resolve(__dirname, "../../src/lib/forja/motor/index.ts"),
      "utf8"
    );
    for (const modulo of MODULOS_V3_CERRADOS) {
      expect(barril).not.toContain(`export * from "${modulo}"`);
    }
  });

  it("los ficheros de orquestación v3 borrados no reaparecen", () => {
    for (const fichero of [
      "director.ts",
      "arena.ts",
      "benchmark.ts",
      "modelo.ts",
    ]) {
      expect(() =>
        readFileSync(resolve(__dirname, "../../src/lib/forja/motor", fichero))
      ).toThrow();
    }
  });

  it("el legado v3 queda acotado a nucleo.ts con marca explícita", () => {
    const nucleo = readFileSync(
      resolve(__dirname, "../../src/lib/forja/motor/nucleo.ts"),
      "utf8"
    );
    expect(nucleo.startsWith("/** FORJA IA — Núcleo FORJA IA")).toBe(true);
    expect(nucleo).toContain("LEGADO v3");
  });

  it("la base de tipos compartida (tipos.ts) sigue siendo pública", () => {
    // El propio import type de arriba es la aserción: si el barril dejara de
    // reexportar la base compartida, este fichero no compila. Se tocan los
    // tipos para que el linter no los marque como sin uso.
    const vacios: [ConfigForja?, PeticionForja?, ResultadoForja?, LlamadaModelo?] = [
      undefined,
      undefined,
      undefined,
      undefined,
    ];
    expect(vacios.every((v) => v === undefined)).toBe(true);
  });
});
