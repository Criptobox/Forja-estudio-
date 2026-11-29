/* ───────── PREMIUM (lote «pro»): 20 variantes con efecto 3D, cristal, flotante y degradado.
   Registradas como cualquier otra familia (D["familia.variante"]); los presets viven en
   data-premium.js. Todo sale de los tokens de la paleta elegida: nada de hex suelto más
   allá de las luces blancas/negras translúcidas del cristal.
   Las animaciones decorativas (flotar, brillo) se apagan con prefers-reduced-motion. */

/* Ayuda: superficie de cristal reutilizable sobre el fondo de la paleta.
   `fuerte` sube la presencia para paletas claras. */
function cristal(t, fuerte = 0) {
  const alto = t.dark ? "#ffffff24" : "#ffffff" + (fuerte ? "cc" : "99");
  const bajo = t.dark ? "#ffffff0f" : "#ffffff" + (fuerte ? "8c" : "4d");
  return `background:linear-gradient(150deg,${alto},${bajo} 58%,${t.a}1f);backdrop-filter:blur(16px);border:1px solid ${t.dark ? "#ffffff33" : "#ffffff66"};box-shadow:0 24px 48px -16px ${t.dark ? "#000000aa" : "#14161b3d"},inset 0 1px 0 ${t.dark ? "#ffffff2e" : "#ffffff8c"}`;
}

/* ───────── TARJETAS ───────── */

D["card.cristal"] = t => [`
<article class="gl"><span class="tag">${ic("spark", 13)} Premium</span><b>Suscripción Oro</b>
<p>Todo lo del taller, sin límites y con soporte prioritario.</p>
<div class="rw"><span><b>19 €</b><small>/ mes</small></span><button>Empezar</button></div></article>`, `
.gl{position:relative;${cristal(t)}border-radius:${t.rad}px;padding:20px;color:${t.tx}}
.gl .tag{display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:800;letter-spacing:.8px;text-transform:uppercase;color:${t.a}}
.gl b{display:block;font-size:20px;letter-spacing:-.4px;margin-top:10px}
.gl p{font-size:13px;line-height:1.5;color:${t.mu};margin:7px 0 0}
.rw{display:flex;align-items:center;justify-content:space-between;margin-top:16px}
.rw b{font-size:26px;letter-spacing:-1px}.rw small{font-size:12px;color:${t.mu};margin-left:4px}
.rw button{background:linear-gradient(140deg,${t.a},${mix(t.a, "#000000", .28)} 85%);color:${t.on};border:0;border-radius:999px;padding:11px 20px;font-weight:800;font-size:13px;box-shadow:0 10px 22px -8px ${t.a}aa,inset 0 1px 0 #ffffff59}`];

D["card.flotante3d"] = t => [`
<article class="fl"><div class="im"><span class="of">−25 %</span></div>
<div class="bd"><b>Silla de roble</b><small>Colección taller · envío hoy</small>
<div class="pr"><b>129 €</b><s>172 €</s><button>${ic("bag", 15)} Añadir</button></div></div></article>`, `
.fl{${cristal(t)}border-radius:calc(${t.rad}px + 4px);overflow:hidden;animation:flota 4s ease-in-out infinite}
.im{position:relative;height:104px;background:linear-gradient(135deg,${t.c1},${t.c2} 60%,${t.a}59)}
.im:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#ffffff2e,transparent 42%)}
.of{position:absolute;left:10px;top:10px;background:${t.a};color:${t.on};font-size:11px;font-weight:800;padding:5px 11px;border-radius:999px;box-shadow:0 6px 14px -4px ${t.a}cc}
.bd{padding:14px 16px 16px}
.bd b{font-size:16px;letter-spacing:-.3px}.bd small{display:block;font-size:12px;color:${t.mu};margin:4px 0 12px}
.pr{display:flex;align-items:center;gap:10px}
.pr b{font-size:20px;letter-spacing:-.8px}.pr s{color:${t.mu};font-size:13px}
.pr button{margin-left:auto;display:inline-flex;align-items:center;gap:6px;background:${t.pr};color:${t.onpr};border:0;border-radius:999px;padding:10px 16px;font-weight:800;font-size:12.5px;box-shadow:0 12px 24px -10px ${t.pr}aa}
@keyframes flota{50%{transform:translateY(-6px)}}
@media (prefers-reduced-motion:reduce){.fl{animation:none}}`];

D["card.oro3d"] = t => [`
<article class="oro"><div class="corte"></div>
<small>METAL · EDICIÓN LIMITADA</small><b>Membresía Negra</b>
<div class="num"><span>••••</span><span>••••</span><span>••••</span><b>2049</b></div>
<div class="pie"><span>Forja Club</span><b>ORO</b></div></article>`, `
.oro{position:relative;background:linear-gradient(150deg,${mix(t.pr, "#000000", .25)},${mix(t.pr, "#000000", .55)} 70%);border-radius:${t.rad}px;padding:20px;color:${t.onpr};overflow:hidden;box-shadow:0 26px 50px -18px #000000cc,inset 0 1px 0 #ffffff45,inset 0 -1px 0 #00000059}
.corte{position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,#ffffff26 44%,transparent 56%)}
.oro small{font-size:9.5px;letter-spacing:2px;font-weight:800;opacity:.7}
.oro b{display:block;font-size:18px;letter-spacing:-.3px;margin-top:8px}
.num{display:flex;justify-content:space-between;margin:22px 0 4px;font-size:14px;letter-spacing:2px;opacity:.92}
.pie{display:flex;justify-content:space-between;align-items:center;margin-top:10px;font-size:12px;font-weight:700}
.pie b{margin:0;background:linear-gradient(135deg,${t.a},${mix(t.a, "#ffffff", .45)});color:${t.on};padding:5px 13px;border-radius:999px;box-shadow:0 8px 18px -6px ${t.a}cc}`];

D["card.perfil3d"] = t => [`
<article class="pf"><div class="halo"><span class="av">LV</span><i class="on"></i></div>
<b>Lucía Vega</b><small>Directora de arte</small>
<div class="datos"><div><b>128</b><small>Proyectos</small></div><div><b>4.9</b><small>Valoración</small></div><div><b>96 %</b><small>Entregas</small></div></div>
<button>Ver portfolio</button></article>`, `
.pf{${cristal(t)}border-radius:calc(${t.rad}px + 4px);padding:22px 18px 18px;display:grid;justify-items:center;text-align:center;gap:4px}
.halo{position:relative;width:92px;height:92px;border-radius:50%;padding:4px;background:conic-gradient(${t.a},${mix(t.a, "#ffffff", .5)},${t.a});box-shadow:0 14px 30px -10px ${t.a}aa;animation:gira 7s linear infinite}
.av{width:100%;height:100%;border-radius:50%;background:linear-gradient(140deg,${t.a},${t.c2});color:${t.on};display:grid;place-items:center;font-weight:800;font-size:24px;border:3px solid ${t.c0};box-sizing:border-box}
.on{position:absolute;right:4px;bottom:6px;width:16px;height:16px;border-radius:50%;background:#22C55E;border:3px solid ${t.c0};box-sizing:border-box}
.pf b{font-size:17px;letter-spacing:-.3px;margin-top:10px}
.pf small{font-size:12px;color:${t.mu}}
.datos{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;margin-top:14px;padding-top:13px;border-top:1px solid ${t.ln}}
.datos b{display:block;font-size:15px}.datos small{font-size:10px;color:${t.mu}}
.pf button{margin-top:12px;width:100%;background:${t.pr};color:${t.onpr};border:0;border-radius:999px;padding:11px;font-weight:800;font-size:13px;box-shadow:0 12px 24px -10px ${t.pr}aa}
@keyframes gira{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.halo{animation:none}}`];

/* ───────── ENCABEZADOS ───────── */

D["head.aurora"] = t => [`
<header class="au"><span class="chip">${ic("spark", 12)} Colección Premium</span>
<h1>Estudio de cristal</h1>
<p>Piezas hechas a mano con luz propia: cada plato, un degradado distinto.</p>
<div class="cta"><button>Explorar</button><button class="g">Ver taller</button></div></header>`, `
.au{position:relative;border-radius:${t.rad}px;padding:26px 22px;overflow:hidden;background:linear-gradient(150deg,${t.c1},${t.c2} 48%,${t.a}59);color:${t.tx}}
.au:before{content:"";position:absolute;width:190px;height:190px;border-radius:50%;right:-52px;top:-64px;background:radial-gradient(circle,${t.a}66,transparent 70%);filter:blur(6px)}
.au:after{content:"";position:absolute;width:150px;height:150px;border-radius:50%;left:-44px;bottom:-70px;background:radial-gradient(circle,#ffffff59,transparent 70%);filter:blur(8px)}
.au .chip{position:relative;display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:800;letter-spacing:.6px;color:${t.a};background:${t.c0}b3;padding:6px 12px;border-radius:999px}
.au h1{position:relative;font-size:26px;letter-spacing:-.8px;margin:12px 0 0}
.au p{position:relative;font-size:13.5px;line-height:1.5;color:${t.mu};margin:8px 0 0;max-width:30ch}
.cta{position:relative;display:flex;gap:10px;margin-top:18px}
.cta button{background:${t.pr};color:${t.onpr};border:0;border-radius:999px;padding:11px 20px;font-weight:800;font-size:13px;box-shadow:0 14px 26px -10px ${t.pr}aa}
.cta .g{background:#ffffff3d;color:${t.tx};box-shadow:none;backdrop-filter:blur(8px)}`];

D["head.cristal3d"] = t => [`
<header class="hc"><div class="orb" aria-hidden="true"></div>
<small>SESIÓN 04 · TALLER</small><h1>Vidrio soplado</h1>
<p>Del horno a la vitrina en cuatro pasos.</p>
<div class="meta"><span>${ic("clock", 13)} 45 min</span><span>${ic("flame", 13)} Nivel medio</span></div></header>`, `
.hc{position:relative;${cristal(t, 1)}border-radius:calc(${t.rad}px + 4px);padding:24px 22px;color:${t.tx};overflow:hidden}
.orb{position:absolute;width:120px;height:120px;border-radius:50%;right:-34px;bottom:-44px;background:radial-gradient(circle at 32% 28%,#ffffffb3,${t.a} 44%,${mix(t.a, "#000000", .45)} 82%);box-shadow:0 18px 36px -10px ${t.a}99,inset -8px -10px 22px #00000040,inset 6px 8px 16px #ffffff59;animation:vive 3.6s ease-in-out infinite}
.hc small{position:relative;font-size:10px;font-weight:800;letter-spacing:2px;color:${t.a}}
.hc h1{position:relative;font-size:24px;letter-spacing:-.6px;margin:9px 0 0}
.hc p{position:relative;font-size:13.5px;color:${t.mu};margin:7px 0 0}
.meta{position:relative;display:flex;gap:16px;margin-top:14px}
.meta span{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:${t.tx};opacity:.85}
@keyframes vive{50%{transform:translateY(-8px) scale(1.04)}}
@media (prefers-reduced-motion:reduce){.orb{animation:none}}`];

D["head.diamante"] = t => [`
<header class="dm"><span class="gema" aria-hidden="true"></span>
<h1>Radiante</h1><p>La joyería que corta la luz en veinticuatro caras.</p>
<span class="ley">${ic("star", 12)} 4.9 · 386 reseñas</span></header>`, `
.dm{position:relative;background:linear-gradient(160deg,${mix(t.pr, "#000000", .2)},${mix(t.pr, "#000000", .5)} 78%);border-radius:${t.rad}px;padding:26px 22px;color:${t.onpr};overflow:hidden;box-shadow:0 24px 48px -18px #000000b3,inset 0 1px 0 #ffffff3d}
.gema{position:absolute;width:130px;height:130px;right:-26px;top:-30px;background:conic-gradient(from 200deg,#ffffff73,${t.a}cc,#ffffff2e,${t.a}80,#ffffff59);border-radius:26px;transform:rotate(18deg) scale(.82);box-shadow:0 0 44px ${t.a}80,inset 0 0 30px #ffffff59;animation:brillo 5s ease-in-out infinite}
.dm h1{position:relative;font-size:27px;letter-spacing:-.8px;margin:0}
.dm p{position:relative;font-size:13.5px;color:${t.onpr};opacity:.82;margin:8px 0 0;max-width:28ch;line-height:1.5}
.ley{position:relative;display:inline-flex;align-items:center;gap:6px;margin-top:14px;font-size:12px;font-weight:800;background:#ffffff26;padding:6px 13px;border-radius:999px}
@keyframes brillo{50%{filter:brightness(1.25)}}
@media (prefers-reduced-motion:reduce){.gema{animation:none}}`];

/* ───────── BOTONES ───────── */

D["btn.cristal3d"] = t => [`
<div class="fila"><button class="c1">${ic("spark", 16)} Continuar</button><button class="c2">Cancelar</button></div>`, `
.fila{display:flex;gap:12px;align-items:center;padding:6px 2px}
.c1{position:relative;display:inline-flex;align-items:center;gap:8px;background:linear-gradient(160deg,#ffffff59,#ffffff14 42%),linear-gradient(160deg,${t.a},${mix(t.a, "#000000", .3)});color:${t.on};border:1px solid #ffffff66;border-radius:16px;padding:13px 22px;font-weight:800;font-size:14px;box-shadow:0 16px 30px -10px ${t.a}cc,inset 0 1px 0 #ffffff8c;transition:transform .12s}
.c1:active{transform:translateY(2px);box-shadow:0 8px 18px -8px ${t.a}aa,inset 0 1px 0 #ffffff59}
.c2{background:${t.c0}cc;color:${t.tx};border:1px solid ${t.ln};border-radius:16px;padding:13px 20px;font-weight:700;font-size:13.5px;backdrop-filter:blur(10px)}`];

D["btn.neon3d"] = t => [`
<div class="nv"><button class="n">▶ Reproducir demo</button><span class="eco" aria-hidden="true"></span></div>`, `
.nv{position:relative;display:inline-block;padding:8px}
.n{position:relative;background:linear-gradient(160deg,${t.a},${mix(t.a, "#000000", .22)});color:${t.on};border:0;border-radius:999px;padding:14px 26px;font-weight:800;font-size:14px;letter-spacing:.3px;box-shadow:0 0 0 1px #ffffff33 inset,0 4px 14px -4px ${t.a},0 0 26px ${t.a}99,0 0 56px ${t.a}4d}
.eco{position:absolute;inset:8px;border-radius:999px;border:2px solid ${t.a};opacity:.5;filter:blur(5px);animation:late 2.2s ease-in-out infinite;pointer-events:none}
@keyframes late{50%{transform:scale(1.07);opacity:.25}}
@media (prefers-reduced-motion:reduce){.eco{display:none}}`];

/* ───────── BARRAS INFERIORES ───────── */

D["bar.cristal"] = t => [`
<nav class="bc" aria-label="Navegación"><button class="act">${ic("home", 20)}<small>Inicio</small></button><button>${ic("search", 20)}<small>Buscar</small></button><button class="med" aria-label="Crear">${ic("plus", 22)}</button><button>${ic("heart", 20)}<small>Guardado</small></button><button>${ic("user", 20)}<small>Perfil</small></button></nav>`, `
.bc{position:relative;display:flex;align-items:center;justify-content:space-around;background:linear-gradient(150deg,#ffffff40,#ffffff14 55%,${t.a}26);backdrop-filter:blur(18px);border:1px solid #ffffff4d;border-radius:26px;padding:10px 8px;margin:18px auto;max-width:360px;box-shadow:0 22px 44px -14px ${t.dark ? "#000000cc" : "#14161b59"},inset 0 1px 0 #ffffff66;color:${t.tx}}
.bc button{background:none;border:0;color:${t.mu};display:grid;justify-items:center;gap:3px;font:inherit;padding:6px 8px;border-radius:14px}
.bc button small{font-size:9.5px;font-weight:700}
.bc .act{color:${t.a}}
.bc .med{width:50px;height:50px;border-radius:50%;background:linear-gradient(150deg,${t.a},${mix(t.a, "#000000", .28)});color:${t.on};display:grid;place-items:center;box-shadow:0 12px 24px -8px ${t.a}cc,inset 0 1px 0 #ffffff8c;margin-top:-24px;border:3px solid ${t.c0}}`];

D["bar.flotante"] = t => [`
<nav class="bf" aria-label="Acciones"><button>${ic("clip", 18)}</button><button>${ic("image", 18)}</button><button class="pr" aria-label="Enviar">${ic("send", 18)}</button><button>${ic("mic", 18)}</button><button>${ic("dots", 18)}</button></nav>`, `
.bf{display:flex;align-items:center;justify-content:center;gap:6px;background:${t.c0}d9;backdrop-filter:blur(14px);border:1px solid ${t.ln};border-radius:999px;padding:8px;margin:18px auto;max-width:320px;box-shadow:0 20px 40px -12px ${t.dark ? "#000000d9" : "#14161b40"},inset 0 1px 0 #ffffff4d}
.bf button{width:44px;height:44px;border-radius:50%;border:0;background:none;color:${t.mu};display:grid;place-items:center}
.bf .pr{background:linear-gradient(150deg,${t.a},${mix(t.a, "#000000", .25)});color:${t.on};box-shadow:0 10px 20px -6px ${t.a}cc,inset 0 1px 0 #ffffff59;width:48px;height:48px}`];

/* ───────── CHAT ───────── */

D["chat.cristal"] = t => [`
<div class="cc"><div class="msg"><span class="av">${ic("face", 16)}</span><div class="b">Tu pedido sale hoy a las 17:00 con reparto exprés.</div></div>
<div class="row yo"><div class="b">Perfecto, avísame al llegar.</div></div>
<div class="esc" aria-hidden="true"><i></i><i></i><i></i></div></div>`, `
.cc{display:grid;gap:10px;padding:4px;color:${t.tx}}
.msg{display:flex;gap:8px;align-items:flex-end}
.av{width:30px;height:30px;border-radius:50%;background:linear-gradient(140deg,${t.a},${mix(t.a, "#000000", .3)});color:${t.on};display:grid;place-items:center;flex:none;box-shadow:0 6px 14px -4px ${t.a}aa}
.b{max-width:80%;padding:10px 14px;font-size:13.5px;line-height:1.4;background:linear-gradient(150deg,#ffffff4d,#ffffff1a 60%,${t.a}1f);backdrop-filter:blur(12px);border:1px solid #ffffff4d;border-radius:${t.rad}px ${t.rad}px ${t.rad}px 4px;box-shadow:0 10px 24px -10px ${t.dark ? "#000000a6" : "#14161b40"},inset 0 1px 0 #ffffff59}
.yo{display:flex;justify-content:flex-end}
.yo .b{border-radius:${t.rad}px ${t.rad}px 4px ${t.rad}px;background:linear-gradient(150deg,${t.a},${mix(t.a, "#000000", .28)});border-color:#ffffff59;color:${t.on};box-shadow:0 12px 26px -10px ${t.a}bb,inset 0 1px 0 #ffffff8c}
.esc{display:inline-flex;gap:5px;padding:10px 14px;background:#ffffff26;backdrop-filter:blur(10px);border-radius:999px;width:max-content;border:1px solid #ffffff33}
.esc i{width:6px;height:6px;border-radius:50%;background:${t.tx};opacity:.5;animation:escr 1.2s infinite}
.esc i:nth-child(2){animation-delay:.15s}.esc i:nth-child(3){animation-delay:.3s}
@keyframes escr{30%{transform:translateY(-4px);opacity:1}}
@media (prefers-reduced-motion:reduce){.esc i{animation:none}}`];

/* ───────── ENTRADAS ───────── */

D["input.cristal"] = t => [`
<div class="ic"><span class="lupa">${ic("search", 18)}</span><span class="ph">Buscar en el catálogo…</span><button class="voz" aria-label="Buscar por voz">${ic("mic", 17)}</button></div>`, `
.ic{display:flex;align-items:center;gap:10px;background:linear-gradient(150deg,#ffffff4d,#ffffff14 62%,${t.a}1f);backdrop-filter:blur(14px);border:1px solid #ffffff59;border-radius:999px;padding:8px 8px 8px 16px;box-shadow:0 16px 32px -12px ${t.dark ? "#000000b3" : "#14161b40"},inset 0 1px 0 #ffffff66;color:${t.tx};transition:border-color .15s,box-shadow .15s}
.ic:focus-within{border-color:${t.a};box-shadow:0 16px 32px -12px ${t.a}59,0 0 0 3px ${t.a}33,inset 0 1px 0 #ffffff66}
.lupa{color:${t.mu};display:grid;place-items:center}
.ph{flex:1;font-size:14px;color:${t.mu}}
.voz{width:40px;height:40px;border-radius:50%;border:0;background:linear-gradient(150deg,${t.a},${mix(t.a, "#000000", .25)});color:${t.on};display:grid;place-items:center;box-shadow:0 8px 18px -6px ${t.a}cc,inset 0 1px 0 #ffffff8c}`];

/* ───────── LISTAS ───────── */

D["list.cristal"] = t => [`
<ul class="lc"><li><span class="ic1">${ic("wallet", 16)}</span><div><b>Comida del viernes</b><small>3 platos · 42 €</small></div><strong>−12 €</strong></li>
<li><span class="ic1">${ic("flame", 16)}</span><div><b>Reto de racha</b><small>Día 12 de 21</small></div><span class="p" style="width:57%"></span></li>
<li><span class="ic1">${ic("calendar", 16)}</span><div><b>Clase de vidrio</b><small>Mañana · 10:00</small></div>${ic("chevR", 16)}</li></ul>`, `
.lc{display:grid;gap:9px;margin:0;padding:0;list-style:none;color:${t.tx}}
.lc li{display:flex;align-items:center;gap:12px;background:linear-gradient(150deg,#ffffff40,#ffffff14 58%,${t.a}1a);backdrop-filter:blur(12px);border:1px solid #ffffff3d;border-radius:18px;padding:12px 14px;box-shadow:0 12px 26px -12px ${t.dark ? "#00000099" : "#14161b33"},inset 0 1px 0 #ffffff4d}
.ic1{width:36px;height:36px;border-radius:12px;background:linear-gradient(150deg,${t.a}33,${t.a}14);color:${t.a};display:grid;place-items:center;flex:none;border:1px solid ${t.a}40}
.lc b{font-size:13.5px;display:block}.lc small{font-size:11px;color:${t.mu}}
.lc div{flex:1;min-width:0}
.lc strong{color:${t.a};font-size:14px}
.p{height:6px;border-radius:4px;background:linear-gradient(90deg,${t.a},${mix(t.a, "#ffffff", .45)});box-shadow:0 4px 10px -3px ${t.a}aa}
.lc li:last-child svg{color:${t.mu}}`];

/* ───────── HOJAS ───────── */

D["sheet.cristal"] = t => [`
<div class="sh"><i class="tir" aria-hidden="true"></i><b>Reservar mesa</b>
<div class="fila"><div><small>Fecha</small><b>Jue 21 · 20:30</b></div><div><small>Comensales</small><b>4 personas</b></div></div>
<button class="go">Confirmar reserva</button></div>`, `
.sh{${cristal(t, 1)}border-radius:26px 26px ${t.rad}px ${t.rad}px;padding:14px 18px 20px;color:${t.tx}}
.tir{display:block;width:44px;height:5px;border-radius:3px;background:${t.mu};opacity:.5;margin:0 auto 14px}
.sh b{font-size:17px;letter-spacing:-.3px}
.fila{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0}
.fila div{background:${t.c0}80;border:1px solid ${t.ln};border-radius:14px;padding:10px 12px}
.fila small{font-size:10.5px;color:${t.mu};display:block}.fila b{font-size:13.5px;margin-top:3px;display:block}
.go{width:100%;background:linear-gradient(150deg,${t.a},${mix(t.a, "#000000", .28)});color:${t.on};border:0;border-radius:16px;padding:14px;font-weight:800;font-size:14px;box-shadow:0 16px 30px -10px ${t.a}cc,inset 0 1px 0 #ffffff8c}`];

/* ───────── AVISOS ───────── */

D["notice.flotante3d"] = t => [`
<div class="nf"><span class="ic2">${ic("check", 16)}</span><div><b>Guardado en la nube</b><small>Sincronizado hace un instante</small></div><button>Deshacer</button></div>`, `
.nf{display:flex;align-items:center;gap:12px;background:linear-gradient(150deg,#ffffff52,#ffffff1a 55%,${t.a}29);backdrop-filter:blur(16px);border:1px solid #ffffff59;border-radius:20px;padding:12px 14px;color:${t.tx};box-shadow:0 24px 44px -14px ${t.dark ? "#000000cc" : "#14161b4d"},inset 0 1px 0 #ffffff66;animation:vuelo 3.4s ease-in-out infinite}
.ic2{width:38px;height:38px;border-radius:50%;background:linear-gradient(150deg,#22C55E,#15803D);color:#fff;display:grid;place-items:center;flex:none;box-shadow:0 10px 20px -6px #22C55Eaa,inset 0 1px 0 #ffffff8c}
.nf b{font-size:13.5px;display:block}.nf small{font-size:11.5px;color:${t.mu}}
.nf button{margin-left:auto;background:none;border:0;color:${t.a};font-weight:800;font-size:12.5px;font-family:inherit}
@keyframes vuelo{50%{transform:translateY(-5px)}}
@media (prefers-reduced-motion:reduce){.nf{animation:none}}`];

/* ───────── DATOS ───────── */

D["data.cristal3d"] = t => [`
<div class="kps"><div class="k"><small>Ingresos</small><b>4.820 €</b><em class="sube">${ic("arrowUp", 11)} 12 %</em></div>
<div class="k hl"><small>Clientes</small><b>312</b><em class="sube">${ic("arrowUp", 11)} 4 %</em></div>
<div class="k"><small>Gastos</small><b>1.204 €</b><em class="baja">${ic("arrowDown", 11)} 3 %</em></div></div>`, `
.kps{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;color:${t.tx}}
.k{${cristal(t)}border-radius:18px;padding:13px 12px;min-width:0}
.k small{font-size:10.5px;color:${t.mu};display:block;white-space:nowrap}
.k b{display:block;font-size:18px;letter-spacing:-.6px;margin-top:6px}
.k em{font-style:normal;display:inline-flex;align-items:center;gap:3px;font-size:10.5px;font-weight:800;border-radius:999px;padding:3px 8px;margin-top:8px}
.sube{color:#15803D;background:#DCFCE7}.baja{color:#B91C1C;background:#FEE2E2}
.hl{border-color:${t.a}80;box-shadow:0 20px 40px -14px ${t.a}80,inset 0 1px 0 #ffffff8c;transform:translateY(-4px)}
@media (prefers-reduced-motion:no-preference){.hl{transition:transform .2s}.k:hover{transform:translateY(-4px)}}`];

/* ───────── AVATARES ───────── */

D["avatar.cristal3d"] = t => [`
<div class="ac"><div class="r"><span class="a">NX</span><i class="pt" aria-hidden="true"></i></div>
<div class="tx"><b>NEXA</b><small>Asistente · en línea</small></div><span class="chip">IA</span></div>`, `
.ac{display:flex;align-items:center;gap:14px;padding:14px 16px;${cristal(t)}border-radius:24px}
.r{position:relative;width:62px;height:62px;flex:none}
.a{width:62px;height:62px;border-radius:22px;background:linear-gradient(145deg,${t.a},${mix(t.a, "#000000", .35)});color:${t.on};display:grid;place-items:center;font-weight:800;font-size:19px;box-shadow:0 14px 28px -8px ${t.a}bb,inset 0 2px 0 #ffffff8c,inset -3px -4px 10px #00000040}
.pt{position:absolute;right:-3px;bottom:-2px;width:15px;height:15px;border-radius:50%;background:#22C55E;border:3px solid ${t.c0};box-sizing:border-box;box-shadow:0 0 0 2px #22C55E40}
.ac b{font-size:15px;display:block;letter-spacing:.2px}
.ac small{font-size:11.5px;color:${t.mu}}
.tx{flex:1;min-width:0}
.chip{font-size:10px;font-weight:800;letter-spacing:1px;background:${t.a}1f;color:${t.a};border:1px solid ${t.a}40;padding:5px 10px;border-radius:999px}`];

/* ───────── TIPOGRAFÍA ───────── */

D["type.degradado3d"] = t => [`
<div class="td"><small>COLECCIÓN 2025</small><h1>Vidrio<br>y luz</h1><p>Piezas únicas sopladas a mano, con degradados de horno.</p></div>`, `
.td{padding:8px 2px;color:${t.tx}}
.td small{font-size:10px;font-weight:800;letter-spacing:2.5px;color:${t.a}}
.td h1{font-size:44px;line-height:1.02;letter-spacing:-1.8px;margin:10px 0 0;background:linear-gradient(165deg,${t.tx} 20%,${t.a} 60%,${mix(t.a, "#000000", .4)} 90%);-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:0 1px 0 #ffffff2e}
.td p{font-size:13.5px;color:${t.mu};margin:12px 0 0;max-width:32ch;line-height:1.55}`];

/* ───────── FORMULARIOS ───────── */

D["form.cristal"] = t => [`
<div class="fc"><label>Tu correo<span class="bq">${ic("info", 12)}</span></label>
<div class="cmp">${ic("mail", 17)}<span class="vl">lucia@estudio.es</span><span class="ok">${ic("check", 15)}</span></div>
<label>Contraseña</label>
<div class="cmp vacio">${ic("lock", 17)}<span class="vl mv">Mínimo 8 caracteres</span>${ic("eye", 16)}</div></div>`, `
.fc{display:grid;gap:7px;color:${t.tx}}
.fc label{font-size:11.5px;font-weight:800;letter-spacing:.4px;color:${t.mu};margin-top:6px;display:flex;align-items:center;gap:5px}
.bq{color:${t.mu};display:inline-grid}
.cmp{display:flex;align-items:center;gap:10px;background:linear-gradient(150deg,#ffffff45,#ffffff14 60%,${t.a}1a);backdrop-filter:blur(12px);border:1px solid #ffffff52;border-radius:16px;padding:12px 14px;box-shadow:inset 0 1px 0 #ffffff4d,0 10px 24px -12px ${t.dark ? "#00000099" : "#14161b33"};transition:border-color .15s}
.cmp:focus-within{border-color:${t.a};box-shadow:0 0 0 3px ${t.a}33,inset 0 1px 0 #ffffff4d}
.cmp svg:first-child{color:${t.mu};flex:none}
.vl{flex:1;font-size:13.5px}
.mv{color:${t.mu}}
.ok{color:#22C55E}.cmp svg:last-child{color:${t.mu}}`];

/* ───────── MOVIMIENTO (lote «mov»): variantes con vida propia.
   Pulsos, brillos, ondas, tipeo y entradas escalonadas. Todas se apagan
   con prefers-reduced-motion, como el resto del lote premium. */

/* Pulso: CTA que respira con un halo del acento; para «enviar», «empezar»,
   cualquier acción que merezca ser vista sin pedir atención a gritos. */
D["mov.pulso"] = t => [`
<div class="mp"><button class="cta">${ic("flame", 16)} Empezar ahora</button><small>El halo respira; con «reducir movimiento» queda fijo.</small></div>`, `
.mp{display:flex;flex-direction:column;align-items:center;gap:10px;padding:6px}
.mp .cta{display:inline-flex;align-items:center;gap:8px;background:linear-gradient(140deg,${t.a},${mix(t.a, "#000000", .26)} 88%);color:${t.on};border:0;border-radius:999px;padding:13px 26px;font-weight:800;font-size:14px;letter-spacing:.2px;box-shadow:0 12px 26px -10px ${t.a}aa,inset 0 1px 0 #ffffff59;animation:mvp 2.4s ease-in-out infinite}
.mp small{font-size:11.5px;color:${t.mu}}
@keyframes mvp{0%,100%{box-shadow:0 12px 26px -10px ${t.a}aa,inset 0 1px 0 #ffffff59,0 0 0 0 ${t.a}00}50%{box-shadow:0 12px 26px -10px ${t.a}aa,inset 0 1px 0 #ffffff59,0 0 0 9px ${t.a}26}}
@media(prefers-reduced-motion:reduce){.mp .cta{animation:none}}`];

/* Brillo: superficie de cristal que una luz recorre en diagonal, como
   vidrio frente a una ventana. Para chips de estado, banners y portadas. */
D["mov.brillo"] = t => [`
<div class="mb"><span class="br"></span><b>Nuevo lote de paletas</b><p>Veinte degradados listos para tu taller.</p></div>`, `
.mb{position:relative;overflow:hidden;${cristal(t)}border-radius:${t.rad}px;padding:18px 20px;color:${t.tx}}
.mb b{display:block;font-size:16px;letter-spacing:-.3px}
.mb p{font-size:12.5px;color:${t.mu};margin:6px 0 0}
.mb .br{position:absolute;inset:-60% -20%;background:linear-gradient(115deg,transparent 42%,${t.dark ? "#ffffff26" : "#ffffffb0"} 50%,transparent 58%);transform:translateX(-110%);animation:mvb 3.8s cubic-bezier(.4,0,.2,1) infinite;pointer-events:none}
@keyframes mvb{55%,100%{transform:translateX(110%)}}
@media(prefers-reduced-motion:reduce){.mb .br{display:none}}`];

/* Ondas: anillos concéntricos que se expanden desde el acento — conexión,
   «en vivo», estado activo de un dispositivo o una radiografía de sonido. */
D["mov.ondas"] = t => [`
<div class="mo"><span class="nodo"></span><div class="anillos"><i></i><i></i><i></i></div><div class="tx2"><b>Estudio en vivo</b><small>Grabando desde el taller · 00:42</small></div></div>`, `
.mo{position:relative;display:flex;align-items:center;gap:14px;${cristal(t)}border-radius:${t.rad}px;padding:16px 18px;color:${t.tx}}
.mo .nodo{position:relative;z-index:1;flex:none;width:14px;height:14px;border-radius:999px;background:${t.a};box-shadow:0 0 0 3px ${t.a}33}
.mo .anillos{position:absolute;left:14px;top:50%;width:0;height:0}
.mo .anillos i{position:absolute;left:-3px;top:-3px;width:20px;height:20px;border-radius:999px;border:2px solid ${t.a};opacity:0;animation:mvo 3s linear infinite}
.mo .anillos i:nth-child(2){animation-delay:1s}.mo .anillos i:nth-child(3){animation-delay:2s}
@keyframes mvo{0%{transform:scale(1);opacity:.65}100%{transform:scale(3.4);opacity:0}}
.mo .tx2{min-width:0;margin-left:10px}
.mo b{font-size:14.5px;display:block;letter-spacing:-.2px}
.mo small{font-size:12px;color:${t.mu}}
@media(prefers-reduced-motion:reduce){.mo .anillos{display:none}}`];

/* Mecanógrafo: burbuja de chat con los tres puntos que botan — el estado
   «escribiendo…» de toda la vida, con los tokens de la paleta. */
D["mov.mecanografo"] = t => [`
<div class="mm"><div class="bo otra">¿Te lo preparo para el viernes?</div><div class="bo yo"><span class="pt"></span><span class="pt"></span><span class="pt"></span></div></div>`, `
.mm{display:grid;gap:8px;padding:4px 2px}
.mm .bo{max-width:78%;padding:10px 14px;font-size:13.5px;line-height:1.45;border-radius:16px;animation:mvm .35s ease both}
.mm .otra{justify-self:start;background:linear-gradient(150deg,#ffffff3d,#ffffff14);border:1px solid ${t.dark ? "#ffffff26" : "#ffffff59"};color:${t.tx};border-bottom-left-radius:6px;backdrop-filter:blur(10px)}
.mm .yo{justify-self:end;display:flex;align-items:center;gap:5px;background:linear-gradient(140deg,${t.a},${mix(t.a, "#000000", .24)} 88%);color:${t.on};border-bottom-right-radius:6px;box-shadow:0 8px 18px -8px ${t.a}aa;animation-delay:.15s}
.mm .pt{width:6px;height:6px;border-radius:999px;background:${t.on};opacity:.85;animation:mvt 1.1s ease-in-out infinite}
.mm .pt:nth-child(2){animation-delay:.15s}.mm .pt:nth-child(3){animation-delay:.3s}
@keyframes mvm{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
@keyframes mvt{0%,60%,100%{transform:translateY(0);opacity:.6}30%{transform:translateY(-4px);opacity:1}}
@media(prefers-reduced-motion:reduce){.mm .pt{animation:none}}`];

/* Marquesina: cinta que desliza un texto sin parar — avisos, ofertas,
   «envío gratis», el rótulo de una tienda que nunca se apaga. */
D["mov.marquesina"] = t => [`
<div class="mr"><div class="cin"><span>${ic("spark", 12)} Envío gratis desde 29 € &nbsp;·&nbsp; ${ic("bag", 12)} Nuevos lotes cada viernes &nbsp;·&nbsp; ${ic("spark", 12)} Envío gratis desde 29 € &nbsp;·&nbsp; ${ic("bag", 12)} Nuevos lotes cada viernes &nbsp;·&nbsp; </span></div></div>`, `
.mr{overflow:hidden;border-radius:999px;background:linear-gradient(90deg,${t.a},${mix(t.a, "#000000", .3)});color:${t.on};box-shadow:0 10px 22px -10px ${t.a}aa}
.mr .cin{display:flex;white-space:nowrap;padding:9px 0}
.mr .cin span{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:800;letter-spacing:.4px;animation:mvk 14s linear infinite;padding-right:0}
@keyframes mvk{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@media(prefers-reduced-motion:reduce){.mr .cin span{animation:none;justify-content:center;width:100%}}`];

/* Escalera: lista cuya entrada entra por escalones — cada fila llega un
   poco después que la anterior, con la memoria visual de «algo se ordena». */
D["mov.escalera"] = t => [`
<div class="me"><div class="fi">${ic("check", 15)}<span>Paletas degradadas</span><em>listo</em></div>
<div class="fi">${ic("check", 15)}<span>Tipografías emparejadas</span><em>listo</em></div>
<div class="fi">${ic("clock", 15)}<span>Plantillas del taller</span><em>en cola</em></div></div>`, `
.me{display:grid;gap:7px;padding:4px 2px;color:${t.tx}}
.me .fi{display:flex;align-items:center;gap:10px;${cristal(t)}border-radius:14px;padding:11px 14px;font-size:13px;font-weight:600;animation:mve .5s cubic-bezier(.22,1,.36,1) both}
.me .fi:nth-child(2){animation-delay:.18s}.me .fi:nth-child(3){animation-delay:.36s}
.me .fi svg{color:${t.a};flex:none}
.me .fi span{flex:1;min-width:0}
.me .fi em{font-style:normal;font-size:10.5px;font-weight:800;letter-spacing:.6px;text-transform:uppercase;color:${t.mu};background:${t.a}1f;border:1px solid ${t.a}33;padding:4px 9px;border-radius:999px}
@keyframes mve{from{opacity:0;transform:translateX(-14px)}to{opacity:1;transform:translateX(0)}}
@media(prefers-reduced-motion:reduce){.me .fi{animation:none;opacity:1;transform:none}}`];
