import { chromium } from "playwright";
import fs from "node:fs";

const OUT = "/tmp/mirada";
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
page.on("pageerror", (e) => console.log("[pageerror]", String(e).slice(0, 200)));

await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(1000);

// arrancar un chat para estar en contexto real
const ta = page.getByPlaceholder(/Escribe tu mensaje/).first();
await ta.click();
await ta.fill("Hazme una web sencilla para una cafetería");
await page.getByRole("button", { name: "Enviar mensaje" }).first().click();
await page.waitForTimeout(4000);

// ---- ESCÁNER: elementos con fondo naranja visible ----
function esNaranja(r, g, b, a) {
  if (a < 0.05) return false;
  // naranja: rojo alto, verde medio, azul bajo
  return r > 180 && g > 60 && g < 190 && b < 120 && r > b + 80;
}
const naranjas = await page.evaluate(() => {
  const esNaranja = (r, g, b, a) => {
    if (a < 0.05) return false;
    return r > 180 && g > 60 && g < 190 && b < 120 && r > b + 80;
  };
  const vistos = [];
  const els = document.querySelectorAll("body *");
  for (const el of els) {
    const cs = getComputedStyle(el);
    const rects = [cs.backgroundColor];
    // también outline y boxShadow (anillos)
    const candidato = [
      { tipo: "bg", val: cs.backgroundColor },
      { tipo: "outline", val: cs.outlineColor + " " + cs.outlineStyle },
      { tipo: "shadow", val: cs.boxShadow },
      { tipo: "border", val: cs.borderTopColor + " " + cs.borderTopStyle },
    ];
    for (const c of candidato) {
      const m = c.val.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
      if (!m) continue;
      const [, r, g, b, a] = m;
      if (esNaranja(+r, +g, +b, a === undefined ? 1 : +a)) {
        const rect = el.getBoundingClientRect();
        if (rect.width < 4 || rect.height < 4) continue;
        vistos.push({
          tipo: c.tipo,
          color: `rgb(${r},${g},${b},${a ?? 1})`,
          tag: el.tagName,
          clase: String(el.className).slice(0, 90),
          texto: (el.textContent || "").trim().slice(0, 40),
          tam: `${Math.round(rect.width)}x${Math.round(rect.height)}`,
          pos: `${Math.round(rect.x)},${Math.round(rect.y)}`,
        });
        break;
      }
    }
  }
  return vistos.slice(0, 40);
});
console.log("NARANJAS_VISIBLES:", JSON.stringify(naranjas, null, 1));

// ---- clic en el textarea del chat activo y mirar foco ----
const ta2 = page.getByPlaceholder(/Pide cambios|Escribe tu mensaje/).first();
await ta2.click();
await page.waitForTimeout(500);
await page.screenshot({ path: `${OUT}/20-chat-compositor-foco.png` });
const activo = await page.evaluate(() => {
  const el = document.activeElement;
  if (!el) return null;
  const cs = getComputedStyle(el);
  return { tag: el.tagName, outline: cs.outline, boxShadow: cs.boxShadow.slice(0, 150) };
});
console.log("FOCO_ACTIVO:", JSON.stringify(activo));

// ---- abrir biblioteca de diseño desde el menú de paleta ----
const paleta = page.locator('button[aria-label*="biblioteca" i], button[aria-label*="diseño" i], button[title*="biblioteca" i]').first();
let abierta = false;
if (await paleta.isVisible().catch(() => false)) {
  await paleta.click();
  abierta = true;
} else {
  // probar con el botón "Más opciones"
  const mas = page.getByRole("button", { name: "Más opciones" }).first();
  if (await mas.isVisible().catch(() => false)) {
    await mas.click();
    await page.waitForTimeout(600);
    const item = page.getByRole("button", { name: /Abrir biblioteca de diseño/ }).first();
    if (await item.isVisible().catch(() => false)) {
      await item.click();
      abierta = true;
    } else {
      const item2 = page.getByRole("menuitem", { name: /biblioteca de diseño/i }).first();
      if (await item2.isVisible().catch(() => false)) {
        await item2.click();
        abierta = true;
      }
    }
  }
}
await page.waitForTimeout(2200);
await page.screenshot({ path: `${OUT}/21-biblioteca.png` });
console.log("BIBLIOTECA_ABIERTA:", abierta);

// elementos de la biblioteca si abrió
const bib = await page.evaluate(() => {
  const h = [...document.querySelectorAll("h1, h2, h3, [class*=titulo], [class*=title]")];
  return h.map((x) => (x.textContent || "").trim().slice(0, 50)).filter(Boolean).slice(0, 25);
});
console.log("BIBLIO_TITULOS:", JSON.stringify(bib));

await browser.close();
console.log("OK");
