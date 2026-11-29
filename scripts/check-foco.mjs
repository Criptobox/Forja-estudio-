import { chromium } from "playwright";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(1000);
const info = await page.evaluate(() => {
  const ae = document.activeElement;
  const card = document.querySelector(".forja-compositor-card");
  return {
    activo: ae ? `${ae.tagName}.${String(ae.className).slice(0, 60)}` : "ninguno",
    cardFocusWithin: card ? card.matches(":focus-within") : null,
    tieneAutofocus: document.querySelector("textarea[autofocus]") != null,
  };
});
console.log(JSON.stringify(info, null, 1));
await browser.close();
