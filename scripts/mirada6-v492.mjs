import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });

async function medir(tema) {
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  if (tema === "oscuro") {
    const oscuro = page.locator("button:has-text('Oscuro'), [role=radio]:has-text('Oscuro')").first();
    await oscuro.click({ timeout: 8000 });
    await page.waitForTimeout(600);
  }
  const ta = page.getByPlaceholder(/Escribe tu mensaje/).first();
  const sinFoco = await page.evaluate(() => {
    const c = document.querySelector(".forja-compositor-card");
    const cs = getComputedStyle(c);
    return { borde: cs.borderColor, sombra: cs.boxShadow.slice(0, 200), fondo: cs.backgroundImage.slice(0, 120) };
  });
  await ta.click();
  await page.waitForTimeout(500);
  const conFoco = await page.evaluate(() => {
    const c = document.querySelector(".forja-compositor-card");
    const cs = getComputedStyle(c);
    const ta = c.querySelector("textarea");
    const ts = getComputedStyle(ta);
    return {
      borde: cs.borderColor,
      sombra: cs.boxShadow.slice(0, 300),
      outlineTA: ts.outline,
      caretTA: ts.caretColor,
    };
  });
  console.log(`=== ${tema.toUpperCase()} ===`);
  console.log("sin foco:", JSON.stringify(sinFoco, null, 1));
  console.log("con foco:", JSON.stringify(conFoco, null, 1));
  await page.screenshot({ path: `/tmp/mirada/${tema}-compositor.png`, clip: { x: 380, y: 560, width: 900, height: 240 } });
}

await medir("claro");
await medir("oscuro");
await browser.close();
console.log("OK");
