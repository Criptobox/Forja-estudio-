import { chromium } from "playwright";
import fs from "node:fs";

const OUT = "/tmp/mirada";
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
page.on("pageerror", (e) => console.log("[pageerror]", String(e).slice(0, 200)));

await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(1000);

// 1) clic en el compositor y screenshot del foco
const ta = page.getByPlaceholder(/Escribe tu mensaje/).first();
await ta.click();
await page.waitForTimeout(600);
await page.screenshot({ path: `${OUT}/10-compositor-foco.png` });

// estado real del textarea enfocado
const foco = await page.evaluate(() => {
  const el = document.activeElement;
  const cs = el ? getComputedStyle(el) : null;
  return el ? { tag: el.tagName, outline: cs.outline, boxShadow: cs.boxShadow.slice(0, 120) } : null;
});
console.log("FOCO:", JSON.stringify(foco));

// 2) enviar un mensaje para abrir un chat real
await ta.fill("Hazme una web sencilla para una cafetería");
await page.getByRole("button", { name: "Enviar mensaje" }).first().click();
await page.waitForTimeout(4000);
await page.screenshot({ path: `${OUT}/11-chat-enviado.png` });

// 3) abrir Biblioteca de diseño
const biblio = page.getByRole("button", { name: /Biblioteca de diseño/ }).first();
if (await biblio.isVisible().catch(() => false)) {
  await biblio.click();
  await page.waitForTimeout(2000);
  await page.screenshot({ path: `${OUT}/12-biblioteca.png` });
  // clic en algún elemento interior para ver más
  const inner = await page.evaluate(() => {
    const btns = [...document.querySelectorAll("button, a, [role=button]")];
    return btns.map((b) => (b.textContent || "").trim().slice(0, 30)).filter(Boolean).slice(0, 60);
  });
  console.log("BIBLIO_INTERIOR:", JSON.stringify(inner));
}

await browser.close();
console.log("OK");
