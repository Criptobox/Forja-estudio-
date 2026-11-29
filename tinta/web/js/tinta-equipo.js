/* Equipo de diseño: ocho especialistas que trabajan tu idea paso a paso y te enseñan lo que decidió cada uno.
   Motor local (reglas de Tinta) con la IA conectada como opción: si hay una, propone la estructura; si no, lo hace Tinta.
   · plan(env, idea)        → versión del equipo (A), versión del Crítico (B) y las objeciones, con razones reales.
   · mount(host)            → pantalla animada: cada agente muestra lo que hizo de verdad (pantallas, bloques, paleta,
                              textos, contrastes corregidos, tamaño del HTML) y al final eliges Equipo, Mezclar o Crítico.
   El motor no toca el DOM; la pantalla solo existe en mount(). */
(function (root) {
  'use strict';
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const SECTOR_PALETTE = { comida: 'mandarina', tienda: 'lavanda', finanzas: 'azul-cobalto', fitness: 'aqua', viajes: 'cielo', salud: 'aqua', musica: 'amatista', educacion: 'azul-cobalto', mascotas: 'mandarina', hogar: 'terracota', transporte: 'pizarra', eventos: 'violeta-intenso', gaming: 'neon', productividad: 'menta' };
  const SECTOR_FONT = { comida: 'redondeada', finanzas: 'geometrica', musica: 'geometrica', educacion: 'humanista', viajes: 'humanista', mascotas: 'redondeada', hogar: 'humanista', transporte: 'geometrica', eventos: 'editorial', gaming: 'tecnica', productividad: 'geometrica' };

  /* Ambiente que pide el brief: palabras clave → paletas concretas del catálogo.
     Así «una tienda de ropa urbana» deja de salir lavanda genérica y sale con carácter;
     si el ambiente pide oscuro, el modo lo sigue. Se apoya en el sector como respaldo. */
  const MOOD_HINTS = [
    { re: /\b(urban[ao]s?|street|noche|nocturn[ao]s?|oscur[ao]s?|dark|neon|gaming|skate)\b/, dark: true, pals: ['noche', 'carbon', 'obsidiana', 'abismo', 'neon', 'humo-violeta'] },
    { re: /\b(lujo|lujos[ao]s?|premium|elegan?te[so]?|exclusiv\w*|boutique|alta gama|joyer\w*)\b/, dark: null, pals: ['lujo', 'pro-oro-elegante', 'pro-oscuro-dramatico', 'vino'] },
    { re: /\b(natural\w*|eco\w*|organic\w*|saludable|vegetal|plantas|verde[so]?|hierbas)\b/, dark: null, pals: ['bosque', 'menta', 'esmeralda', 'pro-verde-forestal', 'mas-musgo'] },
    { re: /\b(cafes?|cafeter\w*|tostad\w*|chocolate\w*|cacao|espresso)\b/, dark: null, pals: ['cafe', 'cafe-moka', 'mas-miel'] },
    { re: /\b(tecno\w*|tech|startup|futurista|robot|ia|cripto\w*|datos|analitic\w*|software)\b/, dark: null, pals: ['abismo', 'cian-electrico', 'grad-espacio', 'pro-azul-mono', 'azul-cobalto'] },
    { re: /\b(infantil|nin[oa]s?|divertid\w*|juguet\w*|fiesta|cumple\w*|golosinas?|caramelo)\b/, dark: null, pals: ['mandarina', 'rosa-pop', 'pro-ponche-tropical', 'grad-atardecer'] },
    { re: /\b(romantic\w*|boda[s]?|amor|delicad\w*|floral|pastel)\b/, dark: null, pals: ['rosa', 'flor-rosa', 'grad-rosa-vidrio', 'bruma'] },
    { re: /\b(deport\w*|gym|fitness|entren\w*|energ\w*|fuerza|running|cycling)\b/, dark: null, pals: ['brasa', 'lima', 'carbon', 'llama'] },
    { re: /\b(mar|playa[s]?|surf|verano|tropical\w*|piscina|yate)\b/, dark: null, pals: ['oceano', 'menta-oceano', 'aqua', 'armonia-turquesa', 'martin-pescador'] },
    { re: /\b(music\w*|concierto\w*|dj|disco\w*|festival\w*|banda[s]?)\b/, dark: true, pals: ['ted', 'neon', 'grad-miami', 'ultravioleta', 'frambuesa'] },
    { re: /\b(finanz\w*|banco\w*|bancari\w*|inversion\w*|fintech|pagos|bolsa)\b/, dark: null, pals: ['azul-cobalto', 'pro-azul-corporativo', 'pizarra', 'azul-acero'] },
    { re: /\b(viaje\w*|hotel\w*|monta\w*|aventur\w*|senderismo|ruta[s]?)\b/, dark: null, pals: ['cielo', 'pizarra', 'mas-anil', 'pro-brisa'] },
    { re: /\b(mascota\w*|perro\w*|perrito\w*|gato\w*|gatito\w*|veterinari\w*|pelud\w*|adopcion\w*)\b/, dark: null, pals: ['mandarina', 'mas-miel', 'bruma', 'rosa-pop'] },
    { re: /\b(hogar\w*|casa[s]?|apartament\w*|departament\w*|deco\w*|mueble\w*|interior\w*|acogedor\w*|inmobiliari\w*)\b/, dark: null, pals: ['terracota', 'terracota-suave', 'pro-terrosos', 'arena', 'mas-arcilla'] },
    { re: /\b(taxi\w*|chofer\w*|conductor\w*|metro|tren\w*|buses?|traslad\w*|paqueter\w*|flota\w*|mudanza\w*)\b/, dark: null, pals: ['pizarra', 'azul-acero', 'azul-cobalto', 'grafito'] },
    { re: /\b(evento\w*|entrada[s]?|boletos?\w*|invitaci\w*|conferencia\w*|congreso\w*|feria[s]?)\b/, dark: null, pals: ['violeta-intenso', 'grad-atardecer', 'frambuesa', 'amatista'] },
    { re: /\b(invierno\w*|nieve|esqui\w*|navide\w*|pascuero\w*|patinaje)\b/, dark: null, pals: ['pro-calma-invernal', 'niebla-pizarra', 'pizarra-gris', 'azul-acero'] },
    { re: /\b(minimal\w*|sencillo\w*|limpio\w*|simple)\b/, dark: null, pals: ['pro-minimal', 'tinta', 'niebla-pizarra', 'pro-grises-calidos'] },
    { re: /\b(belleza|beauty|maquill\w*|cosmetic\w*|spa|manicure\w*|nail\w*|estetic\w*)\b/, dark: null, pals: ['rosa', 'flor-rosa', 'grad-champan', 'malva'] },
  ];
  const moodDe = (n, env) => MOOD_HINTS.find(m => m.re.test(n) && m.pals.some(id => env.palettes.some(p => p.id === id))) || null;

  /* ───────── Autoaprendizaje ─────────
     Lo que la persona acepta («Guardar y volver al chat») o descarta («Cancelar»)
     queda en localStorage (sin red, sin servidores) y alimenta la próxima elección:
     las paletas y tipografías aceptadas para un sector entran primeras en la elección del equipo,
     lo rechazado dos veces se aparta, y el modo que suele guardar inclina oscuro/claro.
     Con el historial vacío el resultado es idéntico al de siempre — aprender nunca cambia por cambiar. */
  const APRENDIZAJE_CLAVE = 'tinta-aprendizaje-v1', APRENDIZAJE_MAX = 80;
  function aprendizajeLee() {
    try { const v = JSON.parse(localStorage.getItem(APRENDIZAJE_CLAVE) || '[]'); return Array.isArray(v) ? v.filter(x => x && typeof x === 'object') : []; } catch (e) { return []; }
  }
  function aprendizajeGuarda(ev) {
    try { const e = ev && typeof ev.idea === 'string' ? Object.assign({}, ev, { idea: ev.idea.slice(0, 80) }) : ev; const lista = aprendizajeLee(); lista.push(Object.assign({ t: Date.now() }, e)); localStorage.setItem(APRENDIZAJE_CLAVE, JSON.stringify(lista.slice(-APRENDIZAJE_MAX))); } catch (e) { /* sin storage: se sigue igual */ }
  }
  function aprendizajePreferencia(sectorId) {
    const lista = aprendizajeLee().filter(x => x.sector === sectorId);
    const contar = prop => {
      const ok = {}, mal = {};
      lista.forEach(x => { if (!x[prop]) return; if (x.ev === 'aceptado') ok[x[prop]] = (ok[x[prop]] || 0) + 1; else if (x.ev === 'descartado') mal[x[prop]] = (mal[x[prop]] || 0) + 1; });
      return {
        queridas: Object.keys(ok).sort((a, b) => (ok[b] - ok[a]) || (mal[a] || 0) - (mal[b] || 0)).filter(id => (mal[id] || 0) < 2 || (ok[id] || 0) >= mal[id]).slice(0, 3),
        vetadas: Object.keys(mal).filter(id => mal[id] >= 2 && (ok[id] || 0) < mal[id])
      };
    };
    /* El modo que suele guardar: hace falta señal clara (2 o más aceptos de un mismo lado). */
    const aceptos = lista.filter(x => x.ev === 'aceptado' && x.modo), oscuros = aceptos.filter(x => x.modo === 'dark').length, claros = aceptos.filter(x => x.modo === 'light').length;
    const modo = oscuros >= 2 && oscuros > claros ? 'dark' : (claros >= 2 && claros > oscuros ? 'light' : null);
    const pal = contar('paleta');
    return { queridas: pal.queridas, vetadas: pal.vetadas, fuentes: contar('fuente'), modo };
  }

  /* ───────── Los ocho especialistas ───────── */
  const AGENTS = [
    { role: 'research', n: 'El Investigador', c: '#3b6cf0', col: '#4d7cff', m: 'feliz', work: 'Leyendo tu idea y detectando el sector' },
    { role: 'architect', n: 'El Arquitecto', c: '#e2832d', col: '#ff8a2a', m: 'calma', work: 'Decidiendo qué pantallas necesita' },
    { role: 'ux', n: 'El Diseñador UX', c: '#d49b00', col: '#f2c230', m: 'picaro', work: 'Eligiendo los bloques de «Inicio»' },
    { role: 'ui', n: 'El Diseñador UI', c: '#8a4be0', col: '#a366f0', m: 'feliz', work: 'Probando paletas y tipografías' },
    { role: 'writer', n: 'El UX Writer', c: '#239950', col: '#3ec46d', m: 'calma', work: 'Escribiendo los textos de cada pantalla' },
    { role: 'a11y', n: 'Accesibilidad', c: '#d24545', col: '#ee5a5a', m: 'triste', work: 'Midiendo contrastes' },
    { role: 'dev', n: 'Frontend Dev', c: '#118f88', col: '#2cc2b8', m: 'feliz', work: 'Preparando el código' },
    { role: 'critic', n: 'El Crítico', c: '#e27416', col: '#8f8f99', m: 'picaro', hat: 1, work: 'Buscando qué mejorar' }
  ];

  /* ───────── Motor ───────── */
  function rankTemplates(env, idea, sectorId) {
    const words = new Set(norm(idea).split(/[^a-z0-9]+/).filter(w => w.length > 3));
    const ok = env.templates.filter(t => !env.problems(t).length);
    const pool = sectorId ? ok.filter(t => t.sector === sectorId) : ok;
    const score = t => norm(t.name + ' ' + t.desc + ' ' + t.brief).split(/[^a-z0-9]+/).filter(w => words.has(w)).length;
    return (pool.length ? pool : ok).map((t, k) => ({ t, k, s: score(t) })).sort((a, b) => b.s - a.s || a.k - b.k).map(x => x.t);
  }
  const palOf = (env, id) => env.palettes.find(p => p.id === id) || null;
  const fontOk = (env, id) => !!id && env.fonts.some(f => f.id === id);
  const homeLength = t => t.blocks.reduce((n, b) => n + (b.repeat || 1), 0);

  /* Hash estable de la idea: el mismo encargo da el mismo diseño, y encargos distintos del mismo sector, no. */
  const hashDe = s => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
  const FUENTES_VARIAS = ['jakarta', 'geometrica', 'humanista', 'redondeada', 'editorial', 'elegante', 'tecnica', 'clasica'];

  function plan(env, idea, aiTemplate, seed) {
    const sector = env.sectorOf(idea), sid = sector ? sector.id : null, ranked = rankTemplates(env, idea, sid);
    /* Sin receta de la IA, la elección por sector varía con la idea (y con la semilla de «otra versión»):
       plantilla entre las 3 mejores, paleta y tipografía entre varias que encajan. */
    const h = hashDe(norm(idea)) + (seed ? seed * 2654435761 : 0), hh = h >>> 0;
    const base = aiTemplate || ranked[hh % Math.min(3, ranked.length)];
    /* El ambiente del brief manda sobre el defecto del sector (y sobre la paleta por defecto de la plantilla). */
    const mood = moodDe(norm(idea), env);
    const oscuraMood = mood && mood.dark != null ? mood.dark : null;
    /* Lo que la persona aceptó antes para este sector entra primero; lo vetado, fuera de todas las vías. */
    const pref = aprendizajePreferencia(sid);
    /* El modo que suele guardar inclina la elección cuando el brief no pide ambiente y no hay receta de la IA
       (con receta, el gusto ya viaja en la línea GUSTOS del pedido). Jerarquía: brief > persona > plantilla. */
    const oscuraApr = !mood && !aiTemplate && pref.modo ? pref.modo === 'dark' : null;
    const oscuraBase = oscuraMood != null ? oscuraMood : (oscuraApr != null ? oscuraApr : base.mode === 'dark');
    /* El ambiente gana al modo de la plantilla: sus paletas entran sin filtro de oscuridad. */
    const palsMood = mood ? mood.pals.map(id => palOf(env, id)).filter(Boolean) : [];
    const queridas = pref.queridas.map(id => palOf(env, id)).filter(p => p && !!p.dark === oscuraBase && !pref.vetadas.includes(p.id));
    const defectoSector = palOf(env, SECTOR_PALETTE[sid]);
    const defectoOk = defectoSector && (oscuraApr == null || !!defectoSector.dark === oscuraApr) ? defectoSector : null;
    const palBase = palOf(env, base.palette);
    /* Con ambiente claro en el brief, sus paletas mandan sobre la de la plantilla
       (la plantilla no sabe lo que la persona pidió); si la de la plantilla ya es
       del ambiente, se queda. Sin ambiente, manda la plantilla como siempre. */
    let pal = mood ? (palBase && mood.pals.includes(palBase.id) ? palBase : null) : palBase;
    if (pal && ((oscuraMood != null && !!pal.dark !== oscuraMood) || (oscuraApr != null && !!pal.dark !== oscuraApr))) pal = null;   /* «oscuro» explícito en el brief —o el modo aprendido— gana */
    if (!pal && !aiTemplate) {
      const pool = env.palettes.filter(p => !!p.dark === oscuraBase && !/^regla-/.test(p.id) && !pref.vetadas.includes(p.id));
      const deMood = palsMood.filter(p => !pref.vetadas.includes(p.id)).slice(0, 3);
      /* Las aprendidas pesan doble: con ambiente amplían el rango (hasta 4), sin él entran repetidas. */
      const peso = mood ? [] : queridas;
      const opciones = queridas.concat(peso, deMood, !mood && defectoOk ? [defectoOk] : [], [0, 7, 13].map(k => pool.length ? pool[((hh >>> 3) + k) % pool.length] : null)).filter(Boolean);
      /* con ambiente, la elección queda entre sus paletas y las aprendidas (variedad con coherencia); sin él, como siempre */
      const rango = mood ? Math.max(1, queridas.length ? Math.min(queridas.length + deMood.length, 4) : Math.min(deMood.length, 3)) : opciones.length;
      pal = opciones.length ? opciones[hh % rango] : null;
    }
    const defPal = pal || queridas[0] || palsMood[0] || defectoOk || env.palettes.find(p => !p.dark) || env.palettes[0];
    /* Tipografía aprendida: las fuentes que la persona suele guardar para el sector entran primeras
       (peso doble, como las paletas), la fuente del sector cede si la vetó dos veces y la variación
       evita lo vetado. La que trae la plantilla o la receta sigue mandando si es válida. */
    const fVet = pref.fuentes.vetadas, fQuer = pref.fuentes.queridas.filter(f => fontOk(env, f));
    const sectorF = fontOk(env, SECTOR_FONT[sid]) && !fVet.includes(SECTOR_FONT[sid]) ? SECTOR_FONT[sid] : null;
    const fVariadas = FUENTES_VARIAS.filter(f => fontOk(env, f) && !fVet.includes(f));
    const fOpciones = fQuer.concat(fQuer, sectorF ? [sectorF] : [], fVariadas);
    const fuenteVaria = fOpciones.length ? (fOpciones[(hh >>> 5) % fOpciones.length] || 'jakarta') : 'jakarta';
    const font = fontOk(env, base.font) ? base.font : (sectorF && aiTemplate ? sectorF : fuenteVaria);
    const A = { id: 'equipo-a', sector: sid, name: base.name || 'Pantalla del equipo', brief: String(idea || '').trim() || base.brief, blocks: base.blocks.map(b => ({ ...b })), palette: defPal.id, font, background: base.background || null, mode: oscuraMood != null ? (oscuraMood ? 'dark' : 'light') : (oscuraApr != null ? (oscuraApr ? 'dark' : 'light') : (base.mode || null)), texts: base.texts, fromRecipe: true, keepBrief: true };
    /* El Crítico: busca lo típico, lo largo y lo repetido, y propone otra versión. */
    const dark = !!defPal.dark || A.mode === 'dark', points = [], B = { ...A, id: 'equipo-b', blocks: A.blocks.map(b => ({ ...b })) };
    const header = B.blocks.find(b => env.roleOf(b.id) === 'header');
    if (header && /search|buscar/.test(header.id) && env.byId['h-minimal']) { B.blocks[B.blocks.indexOf(header)] = { id: 'h-minimal' }; points.push('la cabecera con buscador es la típica' + (sector ? ' de ' + norm(sector.name).split(' ')[0] : '')); }
    if (SECTOR_PALETTE[sid] === defPal.id) points.push('la paleta ' + defPal.name + ' es la que usa casi todo el sector');
    if (homeLength(A) > 6) { B.blocks.forEach(b => { if (b.repeat > 2) b.repeat = 2; }); points.push('la pantalla de Inicio es larga (' + homeLength(A) + ' bloques)'); }
    /* El ambiente explícito del brief no se traiciona: si pide oscuro, la otra versión
       también es oscura (otra familia de paleta), no un voltee a claro por costumbre. */
    const cambiaModo = !mood;   /* con ambiente del brief, el Crítico varía paleta pero no traiciona el modo */
    const fam = env.family(defPal), alt = env.palettes.filter(p => !!p.dark === (cambiaModo ? !dark : dark) && p.id !== defPal.id && !pref.vetadas.includes(p.id)), pick = alt.find(p => env.family(p) === fam) || alt[0] || defPal;
    const modoB = cambiaModo ? (dark ? 'light' : 'dark') : (dark ? 'dark' : 'light');
    const altF = A.font === 'editorial' ? 'jakarta' : 'editorial';
    B.palette = pick.id; B.mode = modoB; B.font = fontOk(env, altF) && !fVet.includes(altF) ? altF : (fVariadas.find(f => f !== A.font) || altF);
    if (!points.length) points.push(cambiaModo ? 'las dos opciones de color más parecidas que tiene el sector son demasiado seguras' : 'hay otras paletas ' + (dark ? 'oscuras' : 'claras') + ' con más carácter para esta idea');
    const critique = 'No estoy de acuerdo: ' + points.slice(0, 2).join(' y ') + '. Te propongo una versión ' + (modoB === 'dark' ? 'oscura' : 'clara') + (header && B.blocks[0].id !== header.id ? ' con cabecera simple' : '') + '.';
    /* Mezclar: la estructura del equipo con el estilo del Crítico. */
    const M = { ...A, id: 'equipo-m', blocks: A.blocks.map(b => ({ ...b })), palette: B.palette, mode: B.mode, font: B.font };
    return { sector, sid, A, B, M, critique, affine: ranked.length, aiUsed: !!aiTemplate };
  }

  /* ───────── Pantalla ───────── */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function mount(host) {
    const dlg = host.dialog; let state = null, timer = null, speed = 1, paused = false, step = 0, mode = 1, toastT = 0;
    const Art = root.TintaEquipoArt;
    dlg.innerHTML = '<main class="app"><div class="aura" id="eqAura"></div><div class="top"><div class="header-row"><span class="eyebrow">Estudio en vivo</span><div class="controls"><button type="button" class="pill-btn" data-eq="pause">Ⅱ Pausar</button><button type="button" class="pill-btn" data-eq="speed">⚡ 1x</button><button type="button" class="pill-btn" data-eq="replay">↻ Repetir</button><button type="button" class="pill-btn" data-eq="close" aria-label="Cerrar">✕</button></div></div><h1>Tu app, en equipo</h1><div class="idea"><span class="idea-icon">💬</span><div><b>Idea:</b> <span id="eqIdea"></span></div></div><div class="progress-wrap"><div class="bar" role="progressbar" aria-label="Progreso del equipo" aria-valuemin="0" aria-valuemax="8" aria-valuenow="0"><i id="eqBar"></i></div><div class="meta"><span id="eqM1" aria-live="polite">Iniciando…</span><span id="eqM2">0 de 8</span></div></div></div><div class="team-heading"><div><span class="section-kicker">Workspace en vivo</span><h2>Equipo creativo</h2></div><span class="live-tag"><i></i> 8 especialistas</span></div><section class="team" id="eqTeam" aria-label="Actividad de los ocho especialistas"><div class="spine-track"><div class="spine-fill" id="eqSpine"></div></div></section><section class="choose" id="eqChoose"><div class="seg" id="eqSeg"><div class="seg-pill" id="eqPill"></div><button type="button" data-idx="0">Equipo</button><button type="button" data-idx="1" class="on">Mezclar</button><button type="button" data-idx="2">Crítico</button></div><div class="ab"><div class="ver active" id="eqCardA" data-mode="0" role="button" tabindex="0"><b>Versión del equipo <span>☀️</span></b><div class="sw" id="eqSwA"></div><div class="skel" id="eqSkA"><u></u><u></u><u></u><u></u></div><span id="eqTxtA"></span></div><div class="ver active" id="eqCardB" data-mode="2" role="button" tabindex="0"><b>Versión del Crítico <span>🌙</span></b><div class="sw" id="eqSwB"></div><div class="skel" id="eqSkB"><u></u><u></u><u></u><u></u></div><span id="eqTxtB"></span></div></div><button type="button" class="go" id="eqGo"></button><p class="demo-note" id="eqNote"></p></section><div class="toast" id="eqToast" role="status" aria-live="polite"></div></main>';
    const $ = id => dlg.querySelector('#' + id), team = $('eqTeam');
    AGENTS.forEach((a, i) => {
      const d = document.createElement('article'); d.className = 'ag wait'; d.dataset.role = a.role; d.id = 'eqA' + i; d.style.setProperty('--c', a.c); d.style.animationDelay = (i * 0.06) + 's';
      d.innerHTML = '<div class="av">' + Art.cubo(a.col, a.m, a.hat, a.role) + '</div><div class="ag-body"><h3><span class="ag-title">' + (i + 1) + '. ' + a.n + '</span><span class="chip">En espera</span></h3><p></p></div>';
      d.addEventListener('pointermove', e => { const r = d.getBoundingClientRect(); d.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 8).toFixed(2) + 'deg'); d.style.setProperty('--rx', ((-((e.clientY - r.top) / r.height - .5)) * 8).toFixed(2) + 'deg'); });
      d.addEventListener('pointerleave', () => { d.style.setProperty('--ry', '0deg'); d.style.setProperty('--rx', '0deg'); });
      team.appendChild(d);
    });
    const toast = msg => { const t = $('eqToast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2800); };
    const aura = c => $('eqAura').style.setProperty('--active-glow', c);

    function setAgent(i, st) {
      const d = $('eqA' + i), a = AGENTS[i], rep = state.report[i], was = d.classList.contains('done'), chip = d.querySelector('.chip'), p = d.querySelector('p');
      d.className = 'ag ' + st; if (st === 'disagree') d.classList.add('done');
      if (st === 'wait') { chip.className = 'chip'; chip.textContent = 'En espera'; p.textContent = ''; }
      if (st === 'work') { chip.className = 'chip'; chip.innerHTML = 'Trabajando<span class="dots"><i></i><i></i><i></i></span>'; p.innerHTML = esc(rep.work || a.work) + '<div class="mini"><i></i></div>'; aura(a.c + '38'); }
      if (st === 'done') { chip.className = 'chip'; chip.textContent = '✓ Listo'; if (!was) { d.classList.add('just-done'); chip.classList.add('pop'); setTimeout(() => d.classList.remove('just-done'), 700); } p.innerHTML = '<span class="out">' + esc(rep.out) + '</span>'; }
      if (st === 'disagree') { chip.className = 'chip pop'; chip.textContent = '⚡ Opina distinto'; p.innerHTML = '<span class="out">' + esc(rep.out) + '</span><div class="say">' + esc(state.plan.critique) + '</div>'; aura('#e2741640'); }
    }
    function show(n) {
      step = n; AGENTS.forEach((a, i) => setAgent(i, i < n ? (i === 7 ? 'disagree' : 'done') : i === n && n < 8 ? 'work' : 'wait'));
      const pct = Math.min(n, 8) / 8 * 100; $('eqBar').style.width = pct + '%'; $('eqSpine').style.height = pct + '%'; $('eqM2').textContent = Math.min(n, 8) + ' de 8'; dlg.querySelector('.bar').setAttribute('aria-valuenow', String(Math.min(n, 8)));
      $('eqM1').textContent = n >= 8 ? '✨ Equipo terminado' : 'Trabajando en equipo…'; if (n >= 8) aura('rgba(255, 98, 59, 0.25)');
      $('eqChoose').classList.toggle('on', n >= 8); if (n >= 8) setTimeout(() => $('eqChoose').scrollIntoView({ behavior: suave(), block: 'center' }), 250);
      /* La pantalla sigue al que está trabajando: si no, en el móvil se quedaba arriba y los de abajo no se veían. */
      else if (n > 0) { const d = $('eqA' + n); if (d && d.scrollIntoView) d.scrollIntoView({ behavior: suave(), block: 'center' }); }
    }
    function suave() { try { return matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'; } catch (e) { return 'smooth'; } }
    function tick() { if (timer) clearInterval(timer); timer = null; if (paused || step >= 8) return; timer = setInterval(() => { show(step + 1); if (step >= 8) { clearInterval(timer); timer = null; } }, speed === 1 ? 1850 : 900); }
    const sw = (id, p) => { $(id).innerHTML = [p.bg, p.surface, p.accent, p.accent2, p.ink].map(c => '<i style="background:' + c + '"></i>').join(''); };
    const sk = (id, p) => { const e = $(id); e.style.setProperty('--bgv', p.bg); e.style.setProperty('--cv', p.line); e.style.setProperty('--sv', p.surface); e.style.setProperty('--av', p.accent); };
    const CTA = ['Crear mi app con la versión del equipo', 'Crear mi app (mezcla recomendada)', 'Crear mi app con la versión del Crítico'];
    function select(idx) {
      mode = idx; dlg.querySelectorAll('#eqSeg button').forEach((b, i) => b.classList.toggle('on', i === idx)); $('eqPill').style.transform = 'translateX(' + (idx * 100) + '%)'; $('eqGo').innerHTML = CTA[idx] + ' <span aria-hidden="true">↗</span>';
      $('eqCardA').classList.toggle('active', idx !== 2); $('eqCardA').classList.toggle('dimmed', idx === 2); $('eqCardB').classList.toggle('active', idx !== 0); $('eqCardB').classList.toggle('dimmed', idx === 0);
    }
    function confetti(x, y) {
      const cols = ['#ff623b', '#ff9a6c', '#3b6cf0', '#239950', '#f2c230', '#a366f0'];
      for (let i = 0; i < 28; i++) { const el = document.createElement('div'); el.className = 'confetti'; el.style.left = x + 'px'; el.style.top = y + 'px'; el.style.background = cols[i % cols.length]; dlg.appendChild(el); const ang = Math.PI * 2 * i / 28, v = 60 + Math.random() * 100;
        el.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: 'translate(' + Math.cos(ang) * v + 'px,' + (Math.sin(ang) * v + 80) + 'px) scale(.4)', opacity: 0 }], { duration: 800 + Math.random() * 300, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' }).onfinish = () => el.remove(); }
    }
    function start() { paused = false; dlg.querySelector('[data-eq=pause]').textContent = 'Ⅱ Pausar'; show(0); tick(); }
    function load(plan, report) {
      state = { plan, report }; $('eqIdea').textContent = plan.A.brief; const pa = host.palette(plan.A.palette), pb = host.palette(plan.B.palette);
      sw('eqSwA', pa); sk('eqSkA', pa); sw('eqSwB', pb); sk('eqSkB', pb); $('eqTxtA').textContent = report.metrics.A; $('eqTxtB').textContent = report.metrics.B;
      $('eqCardA').querySelector('b span').textContent = pa.dark ? '🌙' : '☀️'; $('eqCardB').querySelector('b span').textContent = pb.dark ? '🌙' : '☀️';
      $('eqNote').textContent = plan.aiUsed ? 'La estructura la propuso tu IA conectada; el resto lo hizo el equipo de Tinta.' : 'Hecho por el motor de Tinta, sin conexión. Si conectas una IA, ella propone la estructura.';
      select(1); start();
    }
    dlg.addEventListener('click', ev => {
      const b = ev.target.closest('[data-eq]'), seg = ev.target.closest('#eqSeg button'), card = ev.target.closest('.ver');
      if (seg) return select(+seg.dataset.idx); if (card) return select(+card.dataset.mode);
      if (ev.target.closest('#eqGo')) { const r = $('eqGo').getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + r.height / 2); const t = [state.plan.A, state.plan.M, state.plan.B][mode]; setTimeout(() => host.apply(t, mode), 450); return; }
      if (!b) return; const k = b.dataset.eq;
      if (k === 'close') { stop(); host.close(); }
      if (k === 'pause') { paused = !paused; b.textContent = paused ? '▶ Continuar' : 'Ⅱ Pausar'; dlg.querySelectorAll('.ag').forEach(c => { c.style.animationPlayState = paused ? 'paused' : ''; }); toast(paused ? 'Pausado' : 'En marcha'); tick(); }
      if (k === 'speed') { speed = speed === 1 ? 2 : 1; b.textContent = '⚡ ' + speed + 'x'; dlg.getAnimations({ subtree: true }).forEach(a => { try { a.playbackRate = speed; } catch (e) { /* sin ajuste */ } }); toast(speed === 2 ? 'Movimiento acelerado' : 'Movimiento normal'); tick(); }
      if (k === 'replay') { dlg.scrollTo({ top: 0, behavior: 'smooth' }); start(); toast('Repitiendo el trabajo del equipo'); }
    });
    dlg.addEventListener('keydown', ev => { const card = ev.target.closest && ev.target.closest('.ver'); if (card && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); card.click(); } });
    function stop() { if (timer) clearInterval(timer); timer = null; }
    dlg.addEventListener('close', stop);
    return { load, stop, show, setAgent, toast, get step() { return step; } };
  }

  const api = { AGENTS, plan, rankTemplates, mount, SECTOR_PALETTE, SECTOR_FONT, aprendizaje: { guarda: aprendizajeGuarda, lee: aprendizajeLee, preferencia: aprendizajePreferencia } };
  root.TintaEquipo = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
