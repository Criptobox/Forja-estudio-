/* Kit de diseño de Tinta: el dado, los kits guardados, las paletas en vivo y el avatar por IA.
   Habla con el editor SOLO por el puente `window.TintaKit` (crear.js); nada de tocar el estado
   por debajo. Todo se guarda en localStorage de este dispositivo y los JSON importados se
   sanean campo a campo. Sin recursos externos; sin animaciones decorativas. */
(function (root) {
  'use strict';
  const KITS_KEY = 'estilos-tinta-kits-v1', MAX_KITS = 12;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ───────── almacenamiento de kits ───────── */
  function leerKits() { try { const r = JSON.parse(localStorage.getItem(KITS_KEY) || '[]'); return Array.isArray(r) ? r.slice(0, MAX_KITS) : []; } catch (e) { return []; }
  }
  function escribirKits(kits) { try { localStorage.setItem(KITS_KEY, JSON.stringify(kits.slice(0, MAX_KITS))); return true; } catch (e) { return false; }
  }
  function kitLimpio(k) { /* sanea un kit importado; null si no sirve */
    if (!k || typeof k !== 'object') return null;
    const s = v => String(v == null ? '' : v).replace(/[<>"'`\\]/g, '').trim();
    const nombre = s(k.nombre).slice(0, 40), id = s(k.id).replace(/[^a-z0-9-]/gi, '').slice(0, 40);
    if (!nombre || !id) return null;
    const vacio = v => (v && typeof v === 'string' && /^[\w-]{1,60}$/.test(v)) ? v : null;
    const modo = k.modo === 'dark' || k.modo === 'light' ? k.modo : null;
    return { id, nombre, paleta: vacio(k.paleta), fuente: vacio(k.fuente), fondo: vacio(k.fondo), modo, creada: Number(k.creada) > 0 ? Number(k.creada) : Date.now() };
  }

  /* ───────── estilos propios del panel (self-contained, prefijo tkit-) ───────── */
  const CSS = `
.tkit-flotante{position:fixed;left:14px;bottom:14px;z-index:2147482000;border:1px solid #e4e0d5;background:#fff;border-radius:999px;padding:10px 16px;font:700 13px/1 Arial,Helvetica,sans-serif;color:#242421;cursor:pointer;box-shadow:0 10px 24px #514a3226;display:inline-flex;align-items:center;gap:8px}
.tkit-flotante:hover{border-color:var(--coral);color:#c24a2e}
.tkit-flotante:focus-visible{outline:2px solid var(--coral);outline-offset:2px}
/* Con la barra de edición de Forja abierta (Cancelar / Usar en mi chat), el
 * botón sube en escritorio (ahí la cápsula queda abajo, junto al borde). En
 * móvil NO: la cápsula sube a 84 px para librar la barra de pasos y quedarse
 * en el hueco de la selection-tray — y este botón se esconde, porque a esa
 * altura flotaría en medio de la galería tapando tarjetas (v4.81.0). */
.motor-edit-on .tkit-flotante{bottom:calc(74px + env(safe-area-inset-bottom))}
@media (max-width:720px){.motor-edit-on .tkit-flotante{display:none}}
.tkit-dialog{border:0;border-radius:20px;padding:0;width:min(480px,94vw);max-height:min(78dvh,640px);box-shadow:0 30px 70px #00000059;color:#242421;font:14px/1.45 Arial,Helvetica,sans-serif}
.tkit-dialog::backdrop{background:#14161b73}
.tkit-cab{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:16px 18px 12px;border-bottom:1px solid #e4e0d5;background:#f5f4ef;border-radius:20px 20px 0 0}
.tkit-cab h2{font-size:17px;letter-spacing:-.2px;margin:0}
.tkit-cab small{display:block;font-weight:400;font-size:11.5px;color:#6f6a5c;margin-top:3px}
.tkit-cerrar{border:0;background:#fff;border:1px solid #e4e0d5;width:34px;height:34px;border-radius:50%;font-size:16px;cursor:pointer;color:#242421;flex:none}
.tkit-cerrar:focus-visible{outline:2px solid var(--coral);outline-offset:2px}
.tkit-cuerpo{overflow:auto;padding:14px 18px 18px;background:#fff;border-radius:0 0 20px 20px}
.tkit-seccion{border:1px solid #e4e0d5;border-radius:16px;padding:13px 14px;margin-bottom:12px;background:#fffdf8}
.tkit-seccion h3{font-size:13.5px;margin:0 0 4px}
.tkit-seccion p{font-size:12px;color:#6f6a5c;margin:0 0 10px}
.tkit-fila{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.tkit-btn{border:1px solid #e4e0d5;background:#fff;border-radius:999px;padding:9px 14px;font:700 12.5px Arial,Helvetica,sans-serif;color:#242421;cursor:pointer}
.tkit-btn.prim{background:#242421;border-color:#242421;color:#fff}
.tkit-btn:hover{border-color:var(--coral)}
.tkit-btn:focus-visible{outline:2px solid var(--coral);outline-offset:2px}
.tkit-entrada{flex:1;min-width:120px;border:1px solid #e4e0d5;border-radius:999px;padding:9px 14px;font:13px Arial,Helvetica,sans-serif;color:#242421;background:#fff}
.tkit-entrada:focus-visible{outline:2px solid var(--coral);outline-offset:1px}
.tkit-aviso{font-size:12px;color:#6f6a5c;min-height:16px;margin:8px 0 0}
.tkit-aviso.err{color:#b3261e}
.tkit-lista{display:grid;gap:8px;margin:10px 0 0}
.tkit-kit{display:flex;align-items:center;gap:8px;border:1px solid #e4e0d5;border-radius:14px;padding:9px 11px;background:#fff}
.tkit-kit b{font-size:13px;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tkit-kit small{color:#6f6a5c;font-size:11px;flex:none}
.tkit-puntos{display:inline-flex;gap:3px;flex:none}
.tkit-puntos i{width:11px;height:11px;border-radius:3px;display:inline-block;border:1px solid #0000001a}
.tkit-maquetas{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin-top:10px}
@media(max-width:430px){.tkit-maquetas{grid-template-columns:repeat(2,1fr)}}
.tkit-maqueta{border:1px solid #e4e0d5;border-radius:14px;overflow:hidden;background:#fff;cursor:pointer;padding:0;text-align:left;font:inherit}
.tkit-maqueta:hover{border-color:var(--coral)}
.tkit-maqueta:focus-visible{outline:2px solid var(--coral);outline-offset:2px}
.tkit-mq-pantalla{padding:8px 9px 9px;display:grid;gap:6px;min-height:86px}
.tkit-mq-cab{border-radius:8px;padding:6px 8px;font:700 9px/1 Arial,Helvetica,sans-serif;letter-spacing:.3px}
.tkit-mq-tar{border-radius:8px;padding:7px 8px;box-shadow:0 3px 8px #00000014;display:grid;gap:4px}
.tkit-mq-tar b{font:700 10px/1.2 Arial,sans-serif}
.tkit-mq-tar span{font:400 7.5px/1.3 Arial,sans-serif;opacity:.65}
.tkit-mq-boton{border-radius:999px;padding:5px 9px;font:700 8.5px/1 Arial,sans-serif;color:#fff;width:max-content}
.tkit-mq-nombre{display:block;font:700 10px/1.3 Arial,sans-serif;padding:6px 9px;border-top:1px solid #e4e0d5;color:#242421;background:#fff}
.tkit-mq-nombre small{display:block;font-weight:400;font-size:8.5px;color:#6f6a5c}
.tkit-filtros{display:flex;gap:6px;flex-wrap:wrap}
.tkit-filtro{border:1px solid #e4e0d5;background:#fff;border-radius:999px;padding:6px 11px;font:700 11.5px Arial,sans-serif;color:#242421;cursor:pointer}
.tkit-filtro[aria-pressed=true]{background:#242421;color:#fff;border-color:#242421}
.tkit-filtro:focus-visible{outline:2px solid var(--coral);outline-offset:2px}
.tkit-ia-area{width:100%;border:1px solid #e4e0d5;border-radius:12px;padding:9px 11px;font:13px/1.4 Arial,sans-serif;min-height:64px;resize:vertical;background:#fff;color:#242421}
.tkit-ia-area:focus-visible{outline:2px solid var(--coral);outline-offset:1px}
.tkit-previa{border:1px solid #e4e0d5;border-radius:14px;padding:10px;display:grid;justify-items:center;gap:6px;background:#fff}
.tkit-previa svg{width:96px;height:96px}
.tkit-oculto{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
`;

  /* ───────── mini-maqueta de una paleta (previsualización en vivo) ───────── */
  function maqueta(p) {
    const fondo = p.grad ? `background:${p.grad};` : `background:${p.bg};`;
    return `<div class="tkit-mq-pantalla" style="${fondo}">
      <div class="tkit-mq-cab" style="background:${p.surface};color:${p.ink}">${esc(p.name)}</div>
      <div class="tkit-mq-tar" style="background:${p.surface};color:${p.ink};border:1px solid ${p.line}"><b>Tu app</b><span>${esc(p.mood)}</span><span class="tkit-mq-boton" style="background:${p.accent};color:${TintaPalettes.onAccent(p.accent)}">Abrir</span></div>
    </div><span class="tkit-mq-nombre">${esc(p.name)}${p.mine ? ' · tuya' : ''}<small>${p.dark ? 'oscura' : 'clara'}${p.grad ? ' · degradado' : ''}</small></span>`;
  }

  /* ───────── el dado: sortea un kit coherente ───────── */
  function azar(filtro) {
    const cat = root.TintaKit.catalogo();
    let paletas = cat.paletas;
    if (filtro === 'claras') paletas = paletas.filter(p => !p.dark);
    else if (filtro === 'oscuras') paletas = paletas.filter(p => p.dark);
    else if (filtro === 'degradadas') paletas = paletas.filter(p => p.grad);
    if (!paletas.length) paletas = cat.paletas;
    const paleta = paletas[Math.floor(Math.random() * paletas.length)];
    const fuente = cat.fuentes[Math.floor(Math.random() * cat.fuentes.length)];
    /* el fondo solo entra a veces: el color de la paleta ya es un buen fondo */
    const fondo = Math.random() < 0.45 ? cat.fondos[Math.floor(Math.random() * cat.fondos.length)] : null;
    const pedido = { palette: paleta.id, font: fuente.id, background: fondo ? fondo.id : null, mode: null };
    return { paleta, fuente, fondo, resultado: root.TintaKit.poner(pedido) };
  }

  /* ───────── avatar por IA ───────── */
  const PROMPT_AVATAR = 'Escribe UN avatar en un único bloque SVG, viewBox="0 0 120 120", con degradados (linearGradient o radialGradient), estilo 3D suave y brillante. El usuario pide: «DESCRIPCION». Devuelve SOLO el código SVG, sin explicaciones, sin <script>, sin enlaces, sin texto dentro del SVG. Usa ids de gradientes con prefijo av- para evitar colisiones.';
  function svgSano(texto) {
    const m = String(texto || '').match(/<svg[\s\S]*<\/svg>/i);
    if (!m) return null;
    let svg = m[0].slice(0, 4000);
    if (/<script|on\w+\s*=|javascript:/i.test(svg)) return null;
    if (!/viewBox/i.test(svg)) svg = svg.replace('<svg', '<svg viewBox="0 0 120 120"');
    svg = svg.replace('<svg', '<svg aria-hidden="true"');
    return svg;
  }
  function coloresDe(svg) {
    const vistos = [], sacar = hex => { hex = hex.toLowerCase(); if (/^#[0-9a-f]{6}$/.test(hex) && !vistos.includes(hex)) vistos.push(hex); };
    (svg.match(/#[0-9a-fA-F]{6}/g) || []).forEach(sacar);
    (svg.match(/stop-color="([^"]+)"/g) || []).forEach(x => sacar(x.replace(/stop-color="([^"]+)"/, '$1')));
    return vistos.slice(0, 6);
  }

  /* ───────── UI ───────── */
  let dialogo = null, filtroPaletas = 'todas', previaSvg = null, previaNombre = '';
  function abrir() {
    if (!dialogo) montar();
    pintarKits(); pintarMaquetas(); pintarIa();
    aviso('');
    dialogo.showModal();
  }
  const $ = id => dialogo.querySelector('#' + id);
  function montar() {
    dialogo = document.createElement('dialog');
    dialogo.className = 'tkit-dialog'; dialogo.id = 'tkitDialogo';
    dialogo.setAttribute('aria-labelledby', 'tkitTitulo');
    dialogo.innerHTML = `
    <header class="tkit-cab"><div><h2 id="tkitTitulo">Kit de diseño</h2><small>Combina paleta, tipografía y fondo de golpe, o guarda tus combinaciones.</small></div><button type="button" class="tkit-cerrar" id="tkitCerrar" aria-label="Cerrar el kit de diseño">×</button></header>
    <div class="tkit-cuerpo">
      <section class="tkit-seccion" aria-label="Kit al azar">
        <h3>Kit al azar</h3><p>Sortea una paleta, una tipografía y a veces un fondo; el modo pasa a automático. Deshacer vuelve al estilo anterior.</p>
        <div class="tkit-fila">
          <button type="button" class="tkit-btn prim" id="tkitDado">◈ Sortear kit</button>
          <button type="button" class="tkit-btn" id="tkitDeshacer">Deshacer</button>
          <div class="tkit-filtros" role="group" aria-label="Filtro del dado">
            <button type="button" class="tkit-filtro" data-filtro="todas" aria-pressed="true">Todas</button>
            <button type="button" class="tkit-filtro" data-filtro="claras" aria-pressed="false">Claras</button>
            <button type="button" class="tkit-filtro" data-filtro="oscuras" aria-pressed="false">Oscuras</button>
            <button type="button" class="tkit-filtro" data-filtro="degradadas" aria-pressed="false">Degradadas</button>
          </div>
        </div>
      </section>
      <section class="tkit-seccion" aria-label="Mis kits guardados">
        <h3>Mis kits</h3><p>Guarda la combinación de ahora y reapplícala cuando quieras. Hasta 12 kits; se exportan e importan como JSON.</p>
        <div class="tkit-fila"><input class="tkit-entrada" id="tkitNombre" maxlength="40" placeholder="Nombre del kit, p. ej. Taller cálido" aria-label="Nombre del kit"><button type="button" class="tkit-btn" id="tkitGuardar">Guardar actual</button></div>
        <div class="tkit-lista" id="tkitKits"></div>
        <div class="tkit-fila" style="margin-top:10px"><button type="button" class="tkit-btn" id="tkitExportar">Exportar kits ↓</button><label class="tkit-btn" style="cursor:pointer">Importar kits ↑<input type="file" id="tkitImportar" accept="application/json,.json" class="tkit-oculto"></label></div>
      </section>
      <section class="tkit-seccion" aria-label="Paletas en vivo">
        <h3>Paletas en vivo</h3><p>Cada paleta aplicada a una mini-pantalla real. Un toque y la pones en tu app.</p>
        <div class="tkit-filtros" id="tkitFiltrosPaleta" role="group" aria-label="Filtro de paletas"></div>
        <div class="tkit-maquetas" id="tkitMaquetas"></div>
      </section>
      <section class="tkit-seccion" aria-label="Avatar por IA">
        <h3>Avatar por IA</h3><p>Describe el personaje (robot, humana, orbe…) y tu IA conectada escribe el SVG. Queda en «Mis estilos», dentro de Avatares.</p>
        <textarea class="tkit-ia-area" id="tkitIdea" maxlength="300" placeholder="Un robot de cristal azul que flota, con ojos amables"></textarea>
        <div class="tkit-fila" style="margin-top:9px"><button type="button" class="tkit-btn prim" id="tkitIa">Crear avatar con IA</button><button type="button" class="tkit-btn" id="tkitIaGuardar" hidden>Guardar en Mis estilos</button></div>
        <div class="tkit-previa" id="tkitPrevia" hidden aria-live="polite"></div>
      </section>
      <p class="tkit-aviso" id="tkitAviso" role="status"></p>
    </div>`;
    document.body.appendChild(dialogo);
    $('tkitCerrar').addEventListener('click', () => dialogo.close());

    /* dado */
    $('tkitDado').addEventListener('click', () => {
      const r = azar(filtroPaletas);
      if (r.resultado && r.resultado.error) aviso(r.resultado.error, true);
      else aviso('Kit sorteado: paleta «' + r.paleta.name + '», tipografía «' + r.fuente.name + '»' + (r.fondo ? ', fondo «' + r.fondo.name + '»' : '') + '.');
    });
    $('tkitDeshacer').addEventListener('click', () => { root.TintaKit.deshacer(); aviso('Deshecho el último cambio del estilo.'); });
    dialogo.querySelectorAll('.tkit-filtro').forEach(b => b.addEventListener('click', () => {
      filtroPaletas = b.dataset.filtro;
      dialogo.querySelectorAll('.tkit-filtro').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    }));

    /* kits guardados */
    $('tkitGuardar').addEventListener('click', () => {
      const nombre = $('tkitNombre').value.trim();
      if (!nombre) return aviso('Ponle un nombre al kit antes de guardarlo.', true);
      const a = root.TintaKit.actual();
      const kits = leerKits().filter(k => k.nombre !== nombre);
      kits.unshift({ id: 'kit-' + Date.now().toString(36), nombre, paleta: a.palette, fuente: a.font, fondo: a.background, modo: a.mode, creada: Date.now() });
      if (!escribirKits(kits)) return aviso('No se pudo guardar: almacenamiento lleno o bloqueado.', true);
      $('tkitNombre').value = ''; pintarKits(); aviso('Kit «' + nombre + '» guardado (' + kits.length + ' de ' + MAX_KITS + ').');
    });
    $('tkitExportar').addEventListener('click', () => {
      const dato = { tipo: 'tinta-kits', version: 1, kits: leerKits() };
      const a = document.createElement('a');
      a.href = 'data:application/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(dato, null, 2));
      a.download = 'kits-de-diseno.json'; a.click();
      aviso('Kits exportados: se descargaron como kits-de-diseno.json.');
    });
    $('tkitImportar').addEventListener('change', ev => {
      const f = ev.target.files && ev.target.files[0];
      ev.target.value = '';
      if (!f) return;
      const fr = new FileReader();
      fr.onload = () => {
        try {
          const dato = JSON.parse(String(fr.result));
          if (!dato || dato.tipo !== 'tinta-kits' || !Array.isArray(dato.kits)) throw new Error('formato');
          const actuales = leerKits();
          const limpios = dato.kits.map(kitLimpio).filter(Boolean).filter(k => !actuales.some(x => x.id === k.id || x.nombre === k.nombre));
          if (!limpios.length) return aviso('El archivo no traía kits nuevos.', true);
          const todos = [...limpios, ...actuales].slice(0, MAX_KITS);
          escribirKits(todos); pintarKits();
          aviso('Importados ' + limpios.length + ' kit' + (limpios.length === 1 ? '' : 's') + '.');
        } catch (e) { aviso('El archivo no es una exportación de kits de Tinta.', true); }
      };
      fr.readAsText(f);
    });

    /* paletas en vivo */
    const filtros = [['todas', 'Todas'], ['claras', 'Claras'], ['oscuras', 'Oscuras'], ['degradadas', 'Degradadas']];
    $('tkitFiltrosPaleta').innerHTML = filtros.map(([v, t]) => `<button type="button" class="tkit-filtro" data-fp="${v}" aria-pressed="${v === 'todas'}">${t}</button>`).join('');
    $('tkitFiltrosPaleta').querySelectorAll('.tkit-filtro').forEach(b => b.addEventListener('click', () => {
      filtroPaletas = b.dataset.fp;
      $('tkitFiltrosPaleta').querySelectorAll('.tkit-filtro').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      pintarMaquetas();
    }));

    /* avatar por IA */
    $('tkitIa').addEventListener('click', async () => {
      const idea = $('tkitIdea').value.trim();
      if (!idea) return aviso('Describe primero el avatar que quieres.', true);
      if (!root.TintaKit.iaDisponible()) return aviso('Conecta primero una IA: en el editor, «Chat de diseño» → ⚙ Claves.', true);
      const btn = $('tkitIa'); btn.disabled = true;
      aviso('Pidiendo el avatar a tu IA…');
      try {
        const prompt = PROMPT_AVATAR.replace('DESCRIPCION', idea.slice(0, 240));
        let texto = await root.TintaKit.iaChat([{ role: 'user', content: prompt }], { maxTokens: 1500, temperature: .7 });
        let svg = svgSano(texto);
        if (!svg) { aviso('La primera respuesta no traía un SVG limpio; lo intento de nuevo…'); texto = await root.TintaKit.iaChat([{ role: 'user', content: prompt }, { role: 'assistant', content: texto.slice(0, 1500) }, { role: 'user', content: 'Devuélvelo de nuevo: SOLO el bloque SVG, sin texto alrededor.' }], { maxTokens: 1500, temperature: .5 }); svg = svgSano(texto); }
        if (!svg) return aviso('No pude conseguir un SVG válido. Prueba otra descripción u otro modelo.', true);
        previaSvg = svg; previaNombre = idea.split(/[.,;\n]/)[0].slice(0, 40) || 'Avatar IA';
        $('tkitPrevia').hidden = false; $('tkitPrevia').innerHTML = svg;
        $('tkitIaGuardar').hidden = false;
        aviso('Avatar listo. Si te convence, guárdalo en Mis estilos.');
      } catch (e) { aviso(e && e.message ? e.message : 'La IA no respondió.', true); }
      finally { btn.disabled = false; }
    });
    $('tkitIaGuardar').addEventListener('click', () => {
      if (!previaSvg) return;
      const colores = coloresDe(previaSvg);
      const r = root.TintaKit.miEstilo({ tab: 'Avatares', name: previaNombre, ref: 'Avatar por IA', desc: 'Avatar generado con tu IA a partir de: ' + $('tkitIdea').value.trim().slice(0, 200), colors: colores.length ? colores : ['var(--coral)', '#ffb08f', '#f5f4ef'], radius: '20', mode: 'light', v: '', tip: 'Saneado por Tinta: sin scripts ni enlaces.', code: `<div style="display:grid;place-items:center;padding:12px">${previaSvg}</div>` });
      if (r.error) return aviso(r.error, true);
      $('tkitIaGuardar').hidden = true; $('tkitPrevia').hidden = true; previaSvg = null;
    });
  }

  function pintarKits() {
    const kits = leerKits(), caja = $('tkitKits');
    if (!kits.length) { caja.innerHTML = '<p class="tkit-aviso">Todavía no hay kits guardados.</p>'; return; }
    caja.innerHTML = kits.map(k => {
      const p = root.TintaKit.catalogo().paletas.find(x => x.id === k.paleta);
      const puntos = p ? `<span class="tkit-puntos" aria-hidden="true"><i style="background:${p.bg}"></i><i style="background:${p.surface}"></i><i style="background:${p.accent}"></i><i style="background:${p.accent2}"></i></span>` : '';
      return `<div class="tkit-kit">${puntos}<b>${esc(k.nombre)}</b><small>${p ? esc(p.name) : 'estilo actual'}</small><button type="button" class="tkit-btn" data-kit-usar="${esc(k.id)}">Aplicar</button><button type="button" class="tkit-btn" data-kit-borrar="${esc(k.id)}" aria-label="Borrar el kit ${esc(k.nombre)}">×</button></div>`;
    }).join('');
    caja.querySelectorAll('[data-kit-usar]').forEach(b => b.addEventListener('click', () => {
      const k = leerKits().find(x => x.id === b.dataset.kitUsar);
      if (!k) return;
      const r = root.TintaKit.poner({ palette: k.paleta, font: k.fuente, background: k.fondo, mode: k.modo });
      aviso(r && r.error ? r.error : 'Kit «' + k.nombre + '» aplicado: ' + (r.cambio || 'sin cambios') + '.');
    }));
    caja.querySelectorAll('[data-kit-borrar]').forEach(b => b.addEventListener('click', () => {
      const k = leerKits().find(x => x.id === b.dataset.kitBorrar);
      escribirKits(leerKits().filter(x => x.id !== b.dataset.kitBorrar));
      pintarKits(); aviso('Kit «' + (k ? k.nombre : '') + '» borrado.');
    }));
  }

  function pintarMaquetas() {
    const cajas = $('tkitMaquetas'), cat = root.TintaKit.catalogo();
    let paletas = cat.paletas;
    if (filtroPaletas === 'claras') paletas = paletas.filter(p => !p.dark);
    else if (filtroPaletas === 'oscuras') paletas = paletas.filter(p => p.dark);
    else if (filtroPaletas === 'degradadas') paletas = paletas.filter(p => p.grad);
    cajas.innerHTML = paletas.map(p => `<button type="button" class="tkit-maqueta" data-paleta="${esc(p.id)}" aria-label="Usar la paleta ${esc(p.name)}">${maqueta(p)}</button>`).join('');
    cajas.querySelectorAll('[data-paleta]').forEach(b => b.addEventListener('click', () => {
      const r = root.TintaKit.usarPalette(b.dataset.paleta);
      if (r !== undefined) aviso('Paleta aplicada a tu pantalla.');
    }));
  }

  function pintarIa() {
    const sinIa = !root.TintaKit.iaDisponible();
    $('tkitIa').disabled = false;
    $('tkitIdea').placeholder = sinIa ? 'Conecta una IA en «Chat de diseño» → ⚙ Claves para usar esto' : 'Un robot de cristal azul que flota, con ojos amables';
  }

  function aviso(texto, error) { if (!dialogo) return; const n = $('tkitAviso'); if (!n) return; n.textContent = texto; n.className = 'tkit-aviso' + (error ? ' err' : ''); }

  root.TintaKitPanel = { abrir, azar, kitLimpio, svgSano };
  /* El botón flotante existe desde la carga (con su CSS); el diálogo se monta al primer uso. */
  (function () {
    const est = document.createElement('style'); est.id = 'tkitCss'; est.textContent = CSS; document.head.appendChild(est);
    const flt = document.createElement('button');
    flt.className = 'tkit-flotante'; flt.type = 'button'; flt.id = 'tkitAbrir';
    flt.innerHTML = '◈ Kit de diseño';
    flt.setAttribute('aria-label', 'Abrir el Kit de diseño: dado, kits guardados, paletas en vivo y avatar por IA');
    flt.addEventListener('click', abrir);
    document.body.appendChild(flt);
  })();
  if (typeof module !== 'undefined') module.exports = root.TintaKitPanel;
})(typeof window !== 'undefined' ? window : globalThis);
