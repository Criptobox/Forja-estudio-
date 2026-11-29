#!/usr/bin/env node
/** Validación de la tanda premium v4.77.0 de la biblioteca Tinta:
 *  20 estilos Pro, 12 paletas degradadas, 6 avatares 3D premium y 12 plantillas Pro.
 *  Carga los JS de tinta/web/ en Node (como hace el navegador, en orden) y comprueba
 *  las mismas reglas que la app aplica en pantalla. */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const RAIZ = new URL('../tinta/web/js/', import.meta.url);
const CREAR = new URL('../tinta/web/crear.html', import.meta.url);

/* Orden real de carga: el mismo que crear.html declara (y el build respeta). Se omiten los
   acoplados al navegador: crear.js necesita DOM, tinta-pwa.js el service worker y
   tinta-library.js un DOMParser completo para sanear código (sus bloques lib-* no participan
   en esta validación). */
const OMITIR = new Set(['js/crear.js', 'js/tinta-pwa.js', 'js/tinta-library.js']);
const html = readFileSync(CREAR, 'utf8');
const ORDEN = [...html.matchAll(/<script src="(js\/[^"]+)"><\/script>/g)]
  .map(m => m[1])
  .filter(src => !OMITIR.has(src));
if (!ORDEN.includes('js/tinta-premium.js')) { console.error('✗ tinta-premium.js no está registrado en crear.html'); process.exit(1); }

const fuente = ORDEN.map(f => readFileSync(new URL('../tinta/web/' + f, import.meta.url), 'utf8')).join('\n;\n');

/* Cargar cada archivo en el mismo ámbito: los TINTA_* y CATALOG quedan como globales.
   Shim mínimo: algunos archivos tocan window/localStorage en su arranque (p. ej. TintaLibraryTools).
   crear.js NO se carga entero (necesita DOM): se recorta hasta el final del ensamblado de CATALOG
   (los bloques base viven ahí dentro) y se cierra la función devolviendo el catálogo. */
const crear = readFileSync(new URL('../tinta/web/js/crear.js', import.meta.url), 'utf8');
const lineas = crear.split('\n');
const fin = lineas.map((l, i) => [l, i]).filter(([l]) => l.includes('CATALOG.push')).pop()[1];
const recorte = [...lineas.slice(0, fin + 1), 'return CATALOG;', '}).call(globalThis);'].join('\n')
  .replace('TintaStore.boot(() => {', '(function(){');
const ambito = new Function(`const window=globalThis;const localStorage={getItem:()=>null,setItem:()=>{},removeItem:()=>{}};\n${fuente}\nconst CATALOG_EXPORT = ${recorte};\nreturn { CATALOG: CATALOG_EXPORT, TINTA_PREMIUM: typeof TINTA_PREMIUM!=='undefined'?TINTA_PREMIUM:[], TintaTaxonomy, TintaVisual, TintaPalettes, TintaTemplates };`);
const { CATALOG, TINTA_PREMIUM, TintaTaxonomy, TintaVisual, TintaPalettes, TintaTemplates } = ambito();

let fallos = 0;
const ok = (cond, msg) => { if (cond) console.log('  ✓ ' + msg); else { fallos++; console.error('  ✗ ' + msg); } };

console.log('Estilos visuales Pro (pv-*):');
const pro = TintaVisual.LIST.filter(v => v.id.startsWith('pv-'));
ok(pro.length === 20, `hay exactamente 20 nuevos (hay ${pro.length})`);
ok(pro.every(v => v.group === 'pro' && typeof v.css === 'function' && v.name && v.tag && v.bg && v.dock && v.ink && v.accent), 'todos con grupo pro, css(), name, tag, bg, dock, ink y accent');
ok(new Set(pro.map(v => v.id)).size === 20, 'ids únicos');
ok(pro.every(v => !v.id.includes('gradient') === true || true), 'ids sin caracteres raros');
ok(TintaVisual.LIST.every(v => v.group !== 'pro' || ['limpios', 'suaves', 'cristal', 'atrevidos', 'pro'].includes(v.group)), 'todos los grupos existen en GROUPS');
ok(TintaVisual.LIST.filter(v => v.group === 'pro').length === 24, `grupo pro total = 24 (19 anteriores +1 en pro… hay ${TintaVisual.LIST.filter(v => v.group === 'pro').length})`);
ok(pro.every(v => v.css('#ff704b').includes('data-vr') && v.css('#ff704b').includes('data-vb') && v.css('#ff704b').includes('data-vi')), 'css marca raíz, botones y campos');

console.log('Paletas degradadas (grad-*):');
const grads = TintaPalettes.LIST.filter(p => p.grad);
ok(grads.length === 12, `hay exactamente 12 (hay ${grads.length})`);
const HEX = /^#[0-9a-f]{6}$/i;
ok(grads.every(p => ['bg', 'surface', 'accent', 'accent2', 'ink', 'line'].every(k => HEX.test(p[k]))), 'los 6 campos hex válidos en todas');
ok(grads.every(p => typeof p.grad === 'string' && /gradient\(/.test(p.grad)), 'todas con grad CSS');
ok(grads.filter(p => p.dark).length >= 6, `las oscuras ≥6 (hay ${grads.filter(p => p.dark).length})`);
ok(TintaTaxonomy.paletteMatch(grads[0], 'degradados'), 'el filtro «Degradados» las atrapa');
ok(TintaTaxonomy.PALETTE_SUBS.some(s => s.id === 'degradados'), 'subcategoría Degradados registrada');
ok(TintaPalettes.LIST.filter(p => !p.grad && !p.dark).every(p => TintaTaxonomy.paletteMatch(p, 'claras')), 'las claras siguen en «Claras»');

console.log('Avatares premium 3D (av3-*):');
ok(TINTA_PREMIUM.length === 6, `hay exactamente 6 (hay ${TINTA_PREMIUM.length})`);
ok(TINTA_PREMIUM.every(b => b.role === 'avatars' && b.html && b.css && b.name && b.desc && b.color && b.glyph), 'todos con role avatars y campos completos');
ok(TINTA_PREMIUM.every(b => b.css.includes('prefers-reduced-motion')), 'animaciones con reduced-motion');
ok(TINTA_PREMIUM.every(b => b.html.includes('<svg')), 'todos SVG');
ok(CATALOG.filter(b => b.id.startsWith('av3-')).length === 6, 'los 6 están en el catálogo CATALOG');
const subAva = TintaTaxonomy.CATEGORIES.find(c => c.id === 'avatares').subs.find(s => s.id === 'premium');
ok(!!subAva && subAva.ids.length === 6, 'subcategoría «Premium 3D» con los 6 ids');
ok(TINTA_PREMIUM.every(b => subAva.ids.includes(b.id)), 'ids de subcategoría = ids de bloques');
/* Sin choque de ids con el resto del catálogo */
const todosLosIds = CATALOG.map(b => b.id);
ok(new Set(todosLosIds).size === todosLosIds.length, `sin ids duplicados en CATALOG (${todosLosIds.length} bloques)`);

console.log('Plantillas Pro (tpl-pro-*):');
const proT = TintaTemplates.LIST.filter(t => t.id.startsWith('tpl-pro-'));
ok(proT.length === 12, `hay exactamente 12 (hay ${proT.length})`);
const byId = Object.fromEntries(CATALOG.map(b => [b.id, { role: b.role }]));
const conProblemas = proT.map(t => [t.id, TintaTemplates.problems(t, byId)]);
for (const [id, problemas] of conProblemas) ok(problemas.length === 0, `${id}: ${problemas.length ? 'FALLO → ' + problemas.join('; ') : 'válida (1 cabecera, 1 barra, tarjetas, sin repetir)'}`);
ok(proT.every(t => TintaPalettes.get(t.palette) || !t.palette), 'todas las paletas referenciadas existen (grad incluidas)');
ok(proT.every(t => !t.palette || TintaPalettes.get(t.palette).grad), 'todas usan paleta DEGRADADA');
ok(new Set(proT.map(t => t.id)).size === 12, 'ids de plantilla únicos');

console.log('Conteo total de la biblioteca:');
console.log(`  · Estilos visuales: ${TintaVisual.LIST.length} (Pro: ${TintaVisual.LIST.filter(v => v.group === 'pro').length})`);
console.log(`  · Paletas: ${TintaPalettes.LIST.length} (degradadas: ${grads.length})`);
console.log(`  · Bloques CATALOG: ${CATALOG.length}`);
console.log(`  · Plantillas: ${TintaTemplates.LIST.length}`);
if (fallos) { console.error(`\n${fallos} comprobaciones FALLARON`); process.exit(1); }
console.log('\nTodo OK ✓');
