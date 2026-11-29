#!/usr/bin/env node
/** Prueba funcional del lote premium de Tinta fuera del navegador:
 *  carga util.js + icons.js + designs-core.js + designs-premium.js + data.js
 *  + data-premium.js + tinta-mascots.js en un único contexto (como el <script>
 *  global del navegador) y llama cada variante y bloque nuevo. */
import { readFileSync } from "node:fs";
import vm from "node:vm";

const RUTA = new URL("../tinta/web/js/", import.meta.url);
const cargar = (f) => readFileSync(new URL(f, RUTA), "utf8");
const ctx = vm.createContext({ console });
vm.runInContext(
  ["util.js", "icons.js", "designs-core.js", "designs-premium.js", "data.js", "data-premium.js", "tinta-mascots.js"]
    .map((f) => cargar(f))
    .join("\n;\n"),
  ctx
);

const tokens = vm.runInContext("tokens({colors:['#5B4BFF','#A78BFA','#F5F3FF','#F472B6'],radius:'22',mode:'light'})", ctx);
const tokensOscuros = vm.runInContext("tokens({colors:['#111111','#E0B354','#FFF8E7'],radius:'20',mode:'dark'})", ctx);

const variantes = [
  "card.cristal", "card.flotante3d", "card.oro3d", "card.perfil3d",
  "head.aurora", "head.cristal3d", "head.diamante",
  "btn.cristal3d", "btn.neon3d",
  "bar.cristal", "bar.flotante",
  "chat.cristal", "input.cristal", "list.cristal", "sheet.cristal",
  "notice.flotante3d", "data.cristal3d", "avatar.cristal3d",
  "type.degradado3d", "form.cristal",
  "mov.pulso", "mov.brillo", "mov.ondas", "mov.mecanografo", "mov.marquesina", "mov.escalera"
];
let mal = 0;
for (const v of variantes) {
  for (const [nombre, t] of [["claro", tokens], ["oscuro", tokensOscuros]]) {
    try {
      const partes = vm.runInContext("(function(){ const f=D[" + JSON.stringify(v) + "]; return f; })()", ctx)(t);
      if (!Array.isArray(partes) || partes.length !== 2 || !partes[0].includes("<") || partes[1].length < 40) throw new Error("salida incompleta");
    } catch (e) {
      mal++;
      console.error("FALLA", v, nombre, "-", e.message);
    }
  }
}

// presets: cada v del lote pro debe existir en D
const pro = vm.runInContext("SEED.filter(p=>p.id.startsWith('pro-'))", ctx);
if (pro.length !== 26) { mal++; console.error("presets pro:", pro.length, "(esperaba 26)"); }
for (const p of pro) {
  const ok = vm.runInContext(`!!D[${JSON.stringify(p.v)}]`, ctx);
  if (!ok) { mal++; console.error("preset sin variante:", p.id, "→", p.v); }
}

// bloques mascota nuevos: presencia y render sin excepción
const mascots = vm.runInContext("TINTA_MASCOTS.filter(b=>['av-robot-cristal','av-robot-vuelo','av-robota-aurora','av-humano-3d','av-humana-3d','av-duo-3d','av-gema-cristal','av-cubo-holo'].includes(b.id))", ctx);
if (mascots.length !== 8) { mal++; console.error("bloques mascota nuevos:", mascots.length, "(esperaba 8)"); }
for (const b of mascots) {
  if (!b.html.includes("<svg") && !b.html.includes("cubo")) { mal++; console.error("bloque sin svg:", b.id); }
  if (!b.css.includes("prefers-reduced-motion")) { mal++; console.error("bloque sin reduced-motion:", b.id); }
}

console.log(mal === 0 ? "PREMIUM OK · 26 variantes × 2 modos + 26 presets + 8 mascotas" : `FALLOS: ${mal}`);
process.exit(mal === 0 ? 0 : 1);
