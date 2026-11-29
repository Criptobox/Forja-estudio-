/* Controles al tacto: el tamaño real de los controles interactivos de una pantalla de Tinta.
   Las guías de calidad de producción (WCAG 2.5.8, la HIG de Apple y las pautas de diseño
   que usa FORJA) piden objetivos táctiles cómodos: 44px como objetivo y 24px como mínimo
   absoluto. El motor ya medía el contraste con el DOM; esto mide el toque igual de verdad:
   los estilos-block se montan en un stage oculto (la misma técnica con la que el motor
   mide alturas) y se recorren los controles de su Shadow DOM con getBoundingClientRect.
   El motor no toca el diseño: mide, enseña el dato y nada más.
   · clasifica(px)        → 'ok' (≥44) | 'justo' (≥24 y <44) | 'pequeno' (<24)
   · resumen(medidas)     → {total, ok, small, min, ejemplos} sin DOM (puro, testeable)
   · measure(hosts)       → recorre estilos-block montados y devuelve el resumen */
(function (root) {
  'use strict';
  const OBJETIVO = 44, MINIMO = 24;

  function clasifica(px) {
    if (px >= OBJETIVO) return 'ok';
    if (px >= MINIMO) return 'justo';
    return 'pequeno';
  }

  /* De las medidas (menor de las dos dimensiones de cada control, en px) al resumen.
     ejemplos guarda el nombre de hasta 3 controles pequeños para el informe. */
  function resumen(medidas) {
    const out = { total: 0, ok: 0, small: 0, min: null, ejemplos: [] };
    (medidas || []).forEach(m => {
      const d = m && typeof m.px === 'number' && isFinite(m.px) && m.px > 0 ? m.px : null;
      if (d == null) return;
      out.total++;
      if (out.min == null || d < out.min) out.min = Math.round(d);
      if (clasifica(d) === 'ok') out.ok++; else out.small++;
      if (clasifica(d) !== 'ok' && out.ejemplos.length < 3) out.ejemplos.push(String(m.nombre || 'control').trim().slice(0, 24).trim() || 'control');
    });
    return out;
  }

  /* Recorre los estilos-block montados (hosts) y mide sus controles interactivos.
     Devuelve el mismo resumen; si algo falla, resumen vacío (nunca rompe el motor). */
  function measure(hosts) {
    const medidas = [];
    try {
      (hosts || []).forEach(host => {
        const r = host && host.shadowRoot;
        if (!r) return;
        r.querySelectorAll('button, a, [role="button"], [role="switch"], input, select').forEach(el => {
          const b = el.getBoundingClientRect();
          const w = Math.round(b.width), h = Math.round(b.height);
          if (w <= 0 || h <= 0) return;
          medidas.push({ px: Math.min(w, h), nombre: (el.getAttribute('aria-label') || el.textContent || 'control').trim() });
        });
      });
    } catch (e) { return resumen([]); }
    return resumen(medidas);
  }

  const api = { OBJETIVO, MINIMO, clasifica, resumen, measure };
  root.TintaTargets = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
