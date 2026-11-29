import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

/* Pulido visual (v4.74.0): reglas estáticas de la ronda de diseño, para que
 * no se deshagan sin querer en el futuro. Lo que NECESITA el DOM vivo (que el
 * anillo de foco se vea, que el halo quede detrás de la mascota) lo vigilan
 * el Inspector Visual y los specs e2e — aquí se vigila el fuente. */

const RAIZ = join(import.meta.dirname, "../..");
const CSS = readFileSync(join(RAIZ, "src/app/globals.css"), "utf8");
const WELCOME = readFileSync(join(RAIZ, "src/components/forja/welcome.tsx"), "utf8");
const CHAT_INPUT = readFileSync(join(RAIZ, "src/components/forja/chat-input.tsx"), "utf8");
const MESSAGE = readFileSync(join(RAIZ, "src/components/forja/message.tsx"), "utf8");
const SIDEBAR = readFileSync(join(RAIZ, "src/components/forja/sidebar.tsx"), "utf8");

describe("pulido visual — lo que el fuente puede prometer", () => {
  it("el anillo de foco unificado existe y usa el acento vivo", () => {
    expect(CSS).toMatch(
      /:where\(a,\s*button,\s*\[role="button"\],\s*input,\s*select,\s*textarea,\s*summary,\s*\[tabindex\]\):focus-visible\s*\{[^}]*var\(--forja-acento\)/
    );
    // offset de 2px: el anillo no se funde con el borde del control
    expect(CSS).toMatch(/:where\(a,[^)]*\):focus-visible\s*\{[^}]*outline-offset:\s*2px/);
  });

  it("no quedan sombras violeta fijas que ignoren el acento conmutable", () => {
    for (const [nombre, fuente] of [
      ["chat-input.tsx", CHAT_INPUT],
      ["message.tsx", MESSAGE],
      ["sidebar.tsx", SIDEBAR],
    ] as const) {
      expect(fuente, `${nombre} aún tiene sombra violeta fija`).not.toMatch(/shadow-(violet|purple)/);
    }
  });

  it("las sombras de acento están definidas y se usan donde vivían las violeta", () => {
    expect(CSS).toMatch(/\.sombra-acento\s*\{[^}]*var\(--forja-acento\)/);
    expect(CSS).toMatch(/\.sombra-acento-suave\s*\{[^}]*var\(--forja-acento\)/);
    expect(CHAT_INPUT).toContain("sombra-acento");
    expect(SIDEBAR).toContain("sombra-acento");
    expect(MESSAGE).toContain("sombra-acento-suave");
  });

  it("el halo de la Chispa existe en CSS y el welcome lo monta", () => {
    expect(CSS).toMatch(/\.chispa-escenario::before\s*\{[^}]*var\(--forja-acento\)/);
    // estático: el halo no anima (respeto total a prefers-reduced-motion)
    expect(CSS).not.toMatch(/\.chispa-escenario::before\s*\{[^}]*animation/);
    expect(WELCOME).toContain("chispa-escenario");
  });

  it("el esquema de color declara claro y oscuro (controles nativos del tema)", () => {
    expect(CSS).toMatch(/^:root\s*\{[^}]*color-scheme:\s*light;/m);
    expect(CSS).toMatch(/\.dark\s*\{[^}]*color-scheme:\s*dark;/m);
  });

  it("el bocadillo de la bienvenida sigue al acento", () => {
    expect(CSS).toMatch(
      /\.chispa-bocadillo\s*\{[^}]*color-mix\(in oklab,\s*var\(--forja-acento\)/
    );
  });
});
