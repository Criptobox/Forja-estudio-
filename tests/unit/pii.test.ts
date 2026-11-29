import { describe, expect, it } from "vitest";
import { detectPII, maskPII, luhnValid, dniValid, ibanValid } from "../../src/lib/forja/pii";

describe("escudo PII local", () => {
  it("luhnValid acepta tarjetas reales y rechaza números largos cualesquiera", () => {
    expect(luhnValid("4539 1488 0343 6467")).toBe(true); // visa de test
    expect(luhnValid("5500 0000 0000 0004")).toBe(true); // mastercard de test
    expect(luhnValid("1234 5678 9012 3456")).toBe(false);
    expect(luhnValid("123")).toBe(false);
  });

  it("enmascara correos conservando inicial y dominio", () => {
    const r = maskPII("Escríbeme a juan.perez@gmail.com por favor");
    expect(r.masked).toContain("***@gmail.com");
    expect(r.masked).not.toContain("juan.perez@gmail.com");
    expect(r.findings.some((f) => f.type === "email")).toBe(true);
  });

  it("enmascara teléfonos españoles con +34 y móviles 6xx", () => {
    const r = maskPII("Mi número es +34 612 345 678 y el fijo 912 345 678");
    expect(r.masked).not.toContain("612 345 678");
    expect(r.findings.filter((f) => f.type === "phone").length).toBeGreaterThanOrEqual(2);
  });

  it("solo enmascara tarjetas que pasan Luhn (no cualquier número largo)", () => {
    const r = maskPII("Tarjeta 4539 1488 0343 6467 y pedido 1234567890123");
    expect(r.masked).toContain("**** **** **** 6467");
    expect(r.masked).toContain("1234567890123"); // no es tarjeta: se queda
  });

  it("enmascara IBAN español y DNI", () => {
    const r = maskPII("Cuenta ES91 2100 0418 4502 0005 1332 y DNI 12345678Z");
    expect(r.masked).not.toContain("2100 0418 4502 0005 1332");
    expect(r.masked).not.toContain("12345678Z");
    expect(r.findings.some((f) => f.type === "iban")).toBe(true);
    expect(r.findings.some((f) => f.type === "dni")).toBe(true);
  });

  /* v4.71.3 Fase 2 (ítem 24): control real de DNI (mod 23) e IBAN (mod 97) */
  it("dniValid valida la letra real (mod 23) de DNI y NIE", () => {
    expect(dniValid("12345678Z")).toBe(true);
    expect(dniValid("87654321X")).toBe(true);
    expect(dniValid("11111111H")).toBe(true);
    expect(dniValid("X1234567L")).toBe(true); // NIE: X→0
    expect(dniValid("Y1234567X")).toBe(true); // NIE: Y→1 (letra calculada, no supuesta)
    expect(dniValid("Z1234567R")).toBe(true); // NIE: Z→2
    expect(dniValid("12345678A")).toBe(false); // letra inventada
    expect(dniValid("87654321Z")).toBe(false); // la letra buena es X
  });

  it("ibanValid valida el control (mod 97, ISO 13616)", () => {
    expect(ibanValid("ES91 2100 0418 4502 0005 1332")).toBe(true);
    expect(ibanValid("DE89 3704 0044 0532 0130 00")).toBe(true);
    expect(ibanValid("ES12 2100 0418 4502 0005 1332")).toBe(false); // control mal
    expect(ibanValid("FR14 2004 1010 0505 0001 3M02 606")).toBe(true); // letras en el BBAN
  });

  it("un DNI con letra incorrecta NO se enmascara (falso positivo evitado)", () => {
    const r = maskPII("el ejemplo del manual es 12345678A y no es nadie real");
    expect(r.masked).toContain("12345678A");
    expect(r.findings.some((f) => f.type === "dni")).toBe(false);
  });

  it("un IBAN con control incorrecto NO se enmascara", () => {
    const r = maskPII("cuenta de prueba ES12 2100 0418 4502 0005 1332 (inventada)");
    expect(r.masked).toContain("2100 0418 4502 0005 1332");
    expect(r.findings.some((f) => f.type === "iban")).toBe(false);
  });

  it("un IBAN real seguido de un número pegado SÍ se enmascara (sondeo acotado)", () => {
    // el match absorbe « 0» y el control falla para el string completo; el
    // IBAN real es el prefijo y se enmascara, dejando el resto tal cual
    const r = maskPII("ES91 2100 0418 4502 0005 1332 0");
    expect(r.masked).toContain("ES** **** **** 1332");
    expect(r.findings.some((f) => f.type === "iban")).toBe(true);
  });

  it("el código entre vallas NO se enmascara", () => {
    const code = '```\nconst email = "test@example.com";\nconst card = 4539148803436467;\n```';
    const r = maskPII(`mira este código:\n${code}`);
    expect(r.masked).toContain("test@example.com");
    expect(r.masked).toContain("4539148803436467");
  });

  it("el texto sin datos personales queda EXACTAMENTE igual", () => {
    const txt = "¿Cómo optimizo esta consulta de SQL sin tocar los índices actuales?";
    expect(maskPII(txt).masked).toBe(txt);
    expect(detectPII(txt)).toHaveLength(0);
  });

  it("es idempotente: los trozos ya enmascarados no se re-enmascaran", () => {
    const once = maskPII("Llama al 612 345 678").masked;
    const twice = maskPII(once).masked;
    expect(twice).toBe(once);
  });
});
