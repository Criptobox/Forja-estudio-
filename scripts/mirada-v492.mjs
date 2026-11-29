import { chromium } from "playwright";
import fs from "node:fs";

const OUT = "/tmp/mirada";
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
page.on("console", (m) => {
  if (m.type() === "error") console.log("[console.error]", m.text().slice(0, 200));
});
page.on("pageerror", (e) => console.log("[pageerror]", String(e).slice(0, 200)));

await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
await page.screenshot({ path: `${OUT}/01-inicial.png` });

// 1) vista general del chat
await page.screenshot({ path: `${OUT}/02-chat.png` });

// 2) buscar botones de navegación disponibles
const botones = await page.evaluate(() => {
  const els = document.querySelectorAll("button, a");
  const nombres = new Set();
  for (const el of els) {
    const t = (el.getAttribute("aria-label") || el.textContent || "").trim().slice(0, 40);
    if (t) nombres.add(t);
  }
  return [...nombres].slice(0, 120);
});
console.log("BOTONES:", JSON.stringify(botones, null, 1));

await browser.close();
console.log("OK");
