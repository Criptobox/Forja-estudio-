import { chromium } from "playwright";
import fs from "node:fs";

const OUT = "/tmp/mirada";
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
page.on("pageerror", (e) => console.log("[pageerror]", String(e).slice(0, 200)));

await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(1000);

// cambiar a tema oscuro (puede ser button/radio)
const oscuro = page.locator("button:has-text('Oscuro'), [role=radio]:has-text('Oscuro'), label:has-text('Oscuro')").first();
await oscuro.click({ timeout: 10000 });
await page.waitForTimeout(800);
await page.screenshot({ path: `${OUT}/30-oscuro-bienvenida.png` });

// componer y enviar: capturar durante el streaming
const ta = page.getByPlaceholder(/Escribe tu mensaje/).first();
await ta.click();
await page.screenshot({ path: `${OUT}/31-oscuro-compositor-foco.png` });
await ta.fill("Hazme una web sencilla para una cafetería");
await page.getByRole("button", { name: "Enviar mensaje" }).first().click();
await page.waitForTimeout(1500);
await page.screenshot({ path: `${OUT}/32-oscuro-streaming.png` });
await page.waitForTimeout(4000);
await page.screenshot({ path: `${OUT}/33-oscuro-chat.png` });

// foco de nuevo en chat activo oscuro
const ta2 = page.getByPlaceholder(/Pide cambios|Escribe tu mensaje/).first();
await ta2.click();
await page.waitForTimeout(500);
await page.screenshot({ path: `${OUT}/34-oscuro-foco-activo.png` });

// escaneo naranja en oscuro
const naranjas = await page.evaluate(() => {
  const esNaranja = (r, g, b, a) => a >= 0.05 && r > 180 && g > 60 && g < 190 && b < 120 && r > b + 80;
  const vistos = [];
  for (const el of document.querySelectorAll("body *")) {
    const cs = getComputedStyle(el);
    const cand = [
      { tipo: "bg", val: cs.backgroundColor },
      { tipo: "outline", val: `${cs.outlineColor} ${cs.outlineStyle} ${cs.outlineWidth}` },
      { tipo: "border", val: `${cs.borderTopColor} ${cs.borderTopStyle}` },
    ];
    for (const c of cand) {
      const m = c.val.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
      if (!m) continue;
      if (esNaranja(+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4])) {
        const rect = el.getBoundingClientRect();
        if (rect.width < 8 || rect.height < 8) continue;
        vistos.push({
          tipo: c.tipo,
          color: `rgb(${m[1]},${m[2]},${m[3]},${m[4] ?? 1})`,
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
console.log("NARANJAS_OSCURO:", JSON.stringify(naranjas, null, 1));

await browser.close();
console.log("OK");
