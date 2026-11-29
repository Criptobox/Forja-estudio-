import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

/** v4.85.0 — El cromo del editor Tinta ya no tiene naranjas fijos: todo sigue
 *  el acento vivo del anfitrión (var(--coral)) en claro y en oscuro, incluida
 *  la barra inferior «Tu idea / Los bloques / Tu pantalla». Estos tests son
 *  estáticos a propósito: leen el CSS/JS del editor y aseguran que el cromo
 *  se tiñe por variables, no por colores escritos a mano. */
const css = readFileSync(new URL("../../tinta/web/css/crear.css", import.meta.url), "utf8");
const js = readFileSync(new URL("../../tinta/web/js/crear.js", import.meta.url), "utf8");

describe("cromo del editor unificado con el acento vivo", () => {
  it("la barra inferior móvil ya no usa el naranja fijo #c8421f en el paso activo", () => {
    expect(css).toContain(".step.on .tab-ic{color:var(--coral)}");
    expect(css).not.toContain(".step.on .tab-ic{color:#c8421f}");
  });

  it("define --coral-ink y --coral-glow en claro y en oscuro", () => {
    expect(css).toContain("--coral-ink:#27251f");
    expect(css).toContain("--coral-glow:#f8896433");
    expect(css).toContain("--coral-ink:#2a1408");
    expect(css).toContain("--coral-glow:#ff906d33");
  });

  it("en oscuro no queda ningún naranja fijo fuera de las definiciones de variable", () => {
    const conNaranja = css
      .split(";")
      .filter((d) => d.includes("#ff906d") && !d.includes("--coral") && !d.includes("--coral-glow"));
    expect(conNaranja).toEqual([]);
  });

  it("la tinta sobre el acento y los botones principales usan las variables", () => {
    expect(css).toContain("background:var(--coral)!important;color:var(--coral-ink)!important");
    expect(css).toContain(".wordmark span{color:var(--coral)}");
    expect(css).toContain(".brief-bottom .button.dark{width:100%;justify-content:center;background:var(--grad);color:var(--coral-ink)");
  });

  it("el degradado del cromo oscuro se deriva de --g1/--g2/--g3, no de hex escritos", () => {
    expect(css).toContain("--g1:var(--coral)");
    expect(css).toContain("--grad:linear-gradient(120deg,var(--g1),var(--g2) 55%,var(--g3))");
  });

  it("con ?acc el editor tiñe también la tinta sobre el acento, el brillo y el degradado", () => {
    expect(js).toContain("rs.setProperty('--coral-ink',ink)");
    expect(js).toContain("rs.setProperty('--coral-glow',acc+'33')");
    expect(js).toContain("rs.setProperty('--g2',mixHex(acc,'#ffffff',.42))");
  });
});
