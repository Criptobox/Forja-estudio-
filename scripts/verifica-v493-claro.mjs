import { chromium } from "playwright";
import fs from "node:fs";

const OUT = "/tmp/mirada-v493";
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
page.on("pageerror", (e) => console.log("[pageerror]", String(e).slice(0, 200)));

await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(1200);

// Forjar claro antes de abrir
const claro = page.locator("button:has-text('Claro'), [role=radio]:has-text('Claro')").first();
await claro.click({ timeout: 8000 });
await page.waitForTimeout(700);

// abrir biblioteca en claro
const biblio = page.getByRole("button", { name: /Biblioteca de diseño/ }).first();
await biblio.click({ timeout: 8000 });
await page.waitForTimeout(2500);
await page.screenshot({ path: `${OUT}/04-biblioteca-claro.png` });

const motor = await page.evaluate(() => {
  const f = document.querySelector('iframe[src*="tinta"]');
  if (!f) return null;
  try {
    const d = f.contentDocument;
    const cs = getComputedStyle(d.body);
    return { fondo: cs.backgroundColor, fuente: cs.fontFamily.slice(0, 40), tema: d.documentElement.dataset.theme, paper: cs.getPropertyValue("--paper").trim() };
  } catch (e) { return { error: String(e).slice(0, 80) }; }
});
console.log("MOTOR (claro):", JSON.stringify(motor, null, 1));

// también: foco del compositor tras hacer clic en el textarea en claro (sin autoguardado del foco)
await browser.close();
console.log("OK");
