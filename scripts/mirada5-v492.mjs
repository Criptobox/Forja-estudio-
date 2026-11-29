import { chromium } from "playwright";
import fs from "node:fs";

const OUT = "/tmp/mirada";
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 412, height: 915 }, // Android típico
  isMobile: true,
  hasTouch: true,
  userAgent: "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36",
});
const page = await ctx.newPage();
page.on("pageerror", (e) => console.log("[pageerror]", String(e).slice(0, 200)));

await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
await page.screenshot({ path: `${OUT}/40-movil-inicial.png` });

// tap en el compositor (móvil)
const ta = page.getByPlaceholder(/Escribe tu mensaje/).first();
await ta.tap();
await page.waitForTimeout(700);
await page.screenshot({ path: `${OUT}/41-movil-foco.png` });

// tap sobre botones de la fila para ver tap-highlight u otros rectángulos
await ta.fill("Hazme una web sencilla para una cafetería");
await page.screenshot({ path: `${OUT}/42-movil-escrito.png` });
await page.getByRole("button", { name: "Enviar mensaje" }).first().tap();
await page.waitForTimeout(1600);
await page.screenshot({ path: `${OUT}/43-movil-streaming.png` });
await page.waitForTimeout(3500);
await page.screenshot({ path: `${OUT}/44-movil-chat.png` });

// tap en el textarea del chat activo
const ta2 = page.getByPlaceholder(/Pide cambios|Escribe tu mensaje/).first();
await ta2.tap();
await page.waitForTimeout(600);
await page.screenshot({ path: `${OUT}/45-movil-foco-activo.png` });

// escaneo naranja en móvil
const naranjas = await page.evaluate(() => {
  const esNaranja = (r, g, b, a) => a >= 0.05 && r > 180 && g > 60 && g < 190 && b < 120 && r > b + 80;
  const vistos = [];
  for (const el of document.querySelectorAll("body *")) {
    const cs = getComputedStyle(el);
    const cand = [
      { tipo: "bg", val: cs.backgroundColor },
      { tipo: "outline", val: `${cs.outlineColor} ${cs.outlineStyle} ${cs.outlineWidth}` },
    ];
    for (const c of cand) {
      const m = c.val.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
      if (!m) continue;
      if (esNaranja(+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4])) {
        const rect = el.getBoundingClientRect();
        if (rect.width < 10 || rect.height < 10) continue;
        vistos.push({
          tipo: c.tipo,
          color: `rgb(${m[1]},${m[2]},${m[3]},${m[4] ?? 1})`,
          tag: el.tagName,
          clase: String(el.className).slice(0, 100),
          texto: (el.textContent || "").trim().slice(0, 40),
          tam: `${Math.round(rect.width)}x${Math.round(rect.height)}`,
          pos: `${Math.round(rect.x)},${Math.round(rect.y)}`,
        });
        break;
      }
    }
  }
  return vistos.slice(0, 30);
});
console.log("NARANJAS_MOVIL:", JSON.stringify(naranjas, null, 1));

await browser.close();
console.log("OK");
