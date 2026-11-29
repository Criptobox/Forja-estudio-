/* Controles al tacto (tinta-targets.js): umbrales de clasificación y resumen sin DOM. */
const test = require('node:test'), assert = require('node:assert/strict');
const W = '../../web/js/', T = require(W + 'tinta-targets.js');

test('clasifica con los umbrales de las guías: 44 objetivo, 24 mínimo absoluto', () => {
  assert.equal(T.OBJETIVO, 44); assert.equal(T.MINIMO, 24);
  assert.equal(T.clasifica(44), 'ok'); assert.equal(T.clasifica(48), 'ok');
  assert.equal(T.clasifica(43), 'justo'); assert.equal(T.clasifica(24), 'justo');
  assert.equal(T.clasifica(23), 'pequeno'); assert.equal(T.clasifica(8), 'pequeno');
});

test('el resumen cuenta total, cumplidos y pequeños, y guarda la medida mínima', () => {
  const r = T.resumen([{ px: 56 }, { px: 40 }, { px: 20 }, { px: 44 }]);
  assert.equal(r.total, 4); assert.equal(r.ok, 2); assert.equal(r.small, 2); assert.equal(r.min, 20);
});

test('el resumen ignora medidas inválidas (0, negativas, NaN) en vez de romper', () => {
  const r = T.resumen([{ px: 48 }, { px: 0 }, { px: -3 }, { px: NaN }, { px: Infinity }, null, { px: 32 }]);
  assert.equal(r.total, 2); assert.equal(r.ok, 1); assert.equal(r.small, 1); assert.equal(r.min, 32);
});

test('hasta 3 ejemplos con nombre recortado, para el informe del equipo', () => {
  const r = T.resumen([{ px: 20, nombre: '  Añadir al carrito ahora mismo y más texto largo' }, { px: 18, nombre: '   ' }, { px: 16 }, { px: 14, nombre: 'cuarto' }]);
  assert.deepEqual(r.ejemplos, ['Añadir al carrito ahora', 'control', 'control']);
});

test('sin medidas, el resumen queda vacío (el informe dice «sin controles que medir»)', () => {
  const r = T.resumen([]);
  assert.equal(r.total, 0); assert.equal(r.min, null); assert.deepEqual(r.ejemplos, []);
  assert.deepEqual(T.resumen(null), r);
});

test('la API pública solo expone lo que el motor y los tests usan', () => {
  assert.deepEqual(Object.keys(T).sort(), ['MINIMO', 'OBJETIVO', 'clasifica', 'measure', 'resumen']);
});
