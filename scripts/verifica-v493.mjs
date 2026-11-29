import { chromium } from "playwright";
import fs from "node:fs";

const OUT = "/tmp/mirada-v493";
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
page.on("pageerror", (e) => console.log("[pageerror]", String(e).slice(0, 200)));

await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(1200);

// 1) compositor con foco automático (claro) — medir borde
const medir = () => page.evaluate(() => {
  const c = document.querySelector(".forja-compositor-card");
  if (!c) return null;
  const cs = getComputedStyle(c);
  return { borde: cs.borderColor, sombra: cs.boxShadow.slice(0, 120) };
});
const claroFoco = await medir();
console.log("CLARO compositor (autofoco):", JSON.stringify(claroFoco));
await page.screenshot({ path: `${OUT}/01-claro-compositor.png`, clip: { x: 380, y: 560, width: 900, height: 240 } });

// 2) tema oscuro + compositor
const oscuro = page.locator("button:has-text('Oscuro'), [role=radio]:has-text('Oscuro')").first();
await oscuro.click({ timeout: 8000 });
await page.waitForTimeout(700);
const oscuroFoco = await medir();
console.log("OSCURO compositor (autofoco):", JSON.stringify(oscuroFoco));
await page.screenshot({ path: `${OUT}/02-oscuro-compositor.png`, clip: { x: 380, y: 560, width: 900, height: 240 } });

// 3) abrir Biblioteca de diseño en oscuro (el tema del chat)
const biblio = page.getByRole("button", { name: /Biblioteca de diseño/ }).first();
await biblio.click({ timeout: 8000 });
await page.waitForTimeout(2500);
await page.screenshot({ path: `${OUT}/03-biblioteca-oscuro.png` });

// frame del motor: medir fondo y tipografía
const motor = await page.evaluate(() => {
  const f = document.querySelector('iframe[src*="tinta"]');
  if (!f) return null;
  try {
    const d = f.contentDocument;
    const cs = getComputedStyle(d.body);
    const h1 = d.querySelector("h1");
    return {
      fondo: cs.backgroundColor,
      fuente: cs.fontFamily.slice(0, 60),
      h1fuente: h1 ? getComputedStyle(h1).fontFamily.slice(0, 60) : null,
      tema: d.documentElement.dataset.theme,
      coral: cs.getPropertyValue("--coral").trim(),
      paper: cs.getPropertyValue("--paper").trim(),
    };
  } catch (e) { return { error: String(e).slice(0, 80) }; }
});
console.log("MOTOR (oscuro):", JSON.stringify(motor, null, 1));

// 4) volver, cambiar a claro, reabrir biblioteca
await page.getByRole("button", { name: "Cancelar" }).first().click().catch(() => {});
await page.waitForTimeout(800);
const claro = page.locator("button:has-text('Claro'), [role=radio]:has-text('Claro')").first();
await claro.click({ timeout: 8000 });
await page.waitForTimeout(700);
const biblio2 = page.getByRole("button", { name: /Biblioteca de diseño/ }).first();
if (await biblio2.isVisible().catch(() => false)) {
  await biblio2.click();
  await page.waitForTimeout(2500);
}
await page.screenshot({ path: `${OUT}/04-biblioteca-claro.png` });
const motor2 = await page.evaluate(() => {
  const f = document.querySelector('iframe[src*="tinta"]');
  if (!f) return null;
  try {
    const d = f.contentDocument;
    const cs = getComputedStyle(d.body);
    return { fondo: cs.backgroundColor, tema: d.documentElement.dataset.theme, paper: cs.getPropertyValue("--paper").trim() };
  } catch (e) { return { error: String(e).slice(0, 80) }; }
});
console.log("MOTOR (claro):", JSON.stringify(motor2, null, 1));

await browser.close();
console.log("OK");
