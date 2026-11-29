/* ───────── TARJETAS (lote «más») ───────── */

D["card.loyalty"] = t => [`
<article class="lt"><div class="tp"><span>${ic("spark", 16)}Club Forja</span><b>Nivel Oro</b></div>
<div class="pt"><b>1.240</b><small>puntos</small></div>
<div class="tr"><i style="width:62%"></i></div>
<small class="next">360 puntos para la próxima recompensa</small></article>`, `
.lt{background:linear-gradient(140deg,${t.pr},${mix(t.pr, "#000000", .35)} 85%);color:${t.onpr};border-radius:${t.rad}px;padding:18px;box-shadow:0 12px 26px ${t.a}40}
.lt .tp{display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:700;opacity:.95}
.lt .tp span{display:inline-flex;align-items:center;gap:7px}
.lt .tp b{background:${t.onpr}26;padding:5px 12px;border-radius:999px;font-size:11px}
.lt .pt b{font-size:38px;letter-spacing:-1.5px}
.lt .pt small{display:block;font-size:11.5px;opacity:.75;margin-top:2px}
.lt .tr{height:7px;border-radius:4px;background:${t.onpr}2e;margin:14px 0 7px}
.lt .tr i{display:block;height:100%;border-radius:4px;background:${t.on}}
.lt .next{font-size:11px;opacity:.8}`];

D["card.metrics"] = t => [`
<article class="m"><div class="hd"><b>Rendimiento</b><span>${ic("chart", 15)} Esta semana</span></div>
<div class="pair"><div class="k"><small>Alcance</small><b>12.4k</b><em class="up">${ic("arrowUp", 12)} 8%</em></div><div class="k"><small>Guardados</small><b>962</b><em class="down">${ic("arrowDown", 12)} 2%</em></div></div>
<div class="bars"><i style="height:34%"></i><i style="height:56%"></i><i style="height:42%"></i><i style="height:78%"></i><i style="height:64%"></i><i style="height:100%"></i></div></article>`, `
.m{background:${t.c0};border-radius:${t.rad}px;padding:16px;box-shadow:0 6px 20px rgba(20,22,27,.07);border:1px solid ${t.ln}}
.hd{display:flex;justify-content:space-between;align-items:center}.hd b{font-size:15px;color:${t.tx}}
.hd span{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;color:${t.mu};font-weight:600}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0}
.k{background:${t.sf};border-radius:calc(${t.rad}px - 5px);padding:11px 13px}
.k small{font-size:11px;color:${t.mu};display:block}
.k b{font-size:19px;color:${t.tx};letter-spacing:-.5px}
.k em{font-style:normal;display:inline-flex;align-items:center;gap:3px;font-size:11px;font-weight:800;border-radius:999px;padding:2px 8px;margin-top:5px}
.up{color:#15803D;background:#DCFCE7}.down{color:#B91C1C;background:#FEE2E2}
.bars{display:flex;align-items:flex-end;gap:7px;height:52px}
.bars i{flex:1;border-radius:6px 6px 2px 2px;background:${t.a}3d}
.bars i:last-child{background:${t.a}}`];

D["card.recipe"] = t => [`
<article class="r"><div class="im" style="background:linear-gradient(135deg,${t.c1},${t.c2})"><span class="tg">25 min</span></div>
<div class="bd"><b>Ramen casero</b><small>Caldo, fideos y huevo cocido · 2 raciones</small>
<div class="st"><span class="d">1</span><p>Prepara el caldo con las verduras asadas.</p></div>
<div class="st"><span class="d">2</span><p>Cuece los fideos 4 minutos y escúrrelos.</p></div></div></article>`, `
.r{background:${t.c0};border-radius:${t.rad}px;overflow:hidden;border:1px solid ${t.ln};box-shadow:0 8px 22px rgba(20,22,27,.08)}
.im{position:relative;height:120px}
.tg{position:absolute;left:10px;top:10px;background:${t.c0};color:${t.tx};font-size:11px;font-weight:800;padding:5px 11px;border-radius:999px;box-shadow:0 3px 8px rgba(0,0,0,.18)}
.bd{padding:14px 16px 16px}
.bd b{font-size:16.5px;color:${t.tx};letter-spacing:-.3px}
.bd small{display:block;font-size:12px;color:${t.mu};margin:4px 0 12px}
.st{display:flex;gap:10px;align-items:flex-start;margin-top:9px}
.d{width:24px;height:24px;border-radius:50%;background:${t.a}1f;color:${t.a};font-size:12px;font-weight:800;display:grid;place-items:center;flex:none}
.st p{margin:0;font-size:13px;color:${t.tx};line-height:1.45}`];

D["card.event"] = t => [`
<article class="e"><div class="dt"><b>18</b><small>NOV</small></div>
<div class="bd"><b>Taller de cerámica</b><small>Estudio Norte · 17:00–19:00</small>
<div class="meta"><span>${ic("pin", 13)} Calle Mayor 12</span><span>${ic("users", 13)} 8/10 plazas</span></div></div>
<button class="go">Reservar</button></article>`, `
.e{display:flex;gap:14px;background:${t.c0};border-radius:${t.rad}px;padding:14px;border:1px solid ${t.ln};box-shadow:0 6px 18px rgba(20,22,27,.07);align-items:center}
.dt{width:58px;height:62px;border-radius:14px;background:${t.a};color:${t.on};display:grid;place-content:center;text-align:center;flex:none}
.dt b{font-size:22px;line-height:1}.dt small{font-size:10px;font-weight:800;letter-spacing:1px;margin-top:3px}
.bd{flex:1;min-width:0}
.bd b{font-size:15px;color:${t.tx};display:block}
.bd small{font-size:12px;color:${t.mu}}
.meta{display:flex;gap:12px;margin-top:7px}
.meta span{display:inline-flex;align-items:center;gap:4px;font-size:11px;color:${t.mu};font-weight:600}
.go{min-height:44px;padding:10px 18px;border-radius:${t.rad}px;background:${t.pr};color:${t.onpr};font-weight:800;font-size:13.5px;border:0;flex:none}`];

D["card.story"] = t => [`
<article class="st"><small>MANIFIESTO</small><b>«Diseñar es decidir qué sobra»</b>
<p>Una historia de tres líneas que da contexto, ritmo y alma a la marca.</p>
<span class="by">Por Lucía Vega · 6 min de lectura</span></article>`, `
.st{position:relative;background:${t.sf};border-radius:${t.rad}px;padding:22px 20px;border-left:4px solid ${t.a}}
.st small{font-size:10px;font-weight:800;letter-spacing:2px;color:${t.a}}
.st b{display:block;font-size:21px;line-height:1.25;color:${t.tx};letter-spacing:-.5px;margin:10px 0}
.st p{font-size:13.5px;line-height:1.6;color:${t.mu};margin:0 0 14px}
.by{font-size:11.5px;font-weight:700;color:${t.tx};opacity:.75}`];

D["card.chart"] = t => [`
<article class="cc"><div class="hd"><b>Ventas</b><span class="pill up">${ic("arrowUp", 12)} 12%</span></div>
<div class="gr">${[38, 62, 30, 80, 54, 92, 70].map((h, i) => `<i style="height:${h}%${i === 5 ? `;background:${t.a}` : ""}"></i>`).join("")}</div>
<div class="lb"><span>L</span><span>M</span><span>X</span><span>J</span><span>V</span><span>S</span><span>D</span></div></article>`, `
.cc{background:${t.c0};border-radius:${t.rad}px;padding:16px;border:1px solid ${t.ln};box-shadow:0 6px 18px rgba(20,22,27,.07)}
.hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.hd b{font-size:15px;color:${t.tx}}
.pill{display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:800;border-radius:999px;padding:4px 10px}
.up{color:#15803D;background:#DCFCE7}
.gr{display:flex;align-items:flex-end;gap:8px;height:78px}
.gr i{flex:1;border-radius:7px 7px 3px 3px;background:${t.a}30}
.lb{display:flex;justify-content:space-between;margin-top:8px}
.lb span{font-size:10.5px;font-weight:700;color:${t.mu}}`];

D["card.folder"] = t => [`
<article class="f"><div class="pile"><i></i><i></i><b class="cnt">12</b></div>
<b class="nm">Proyectos de marca</b><small>Último: «Cafetería Nube» · hace 2 días</small></article>`, `
.f{background:${t.sf};border:1px solid ${t.ln};border-radius:${t.rad}px;padding:16px;display:grid;gap:6px}
.pile{position:relative;height:64px;display:grid;place-items:end start;margin-bottom:6px}
.pile i{position:absolute;left:0;bottom:0;width:78%;height:52px;border-radius:12px;background:${t.a}26;border:1.5px solid ${t.a}55}
.pile i+i{width:64%;height:44px;background:${t.a}44;border-color:${t.a}}
.cnt{position:absolute;right:0;bottom:0;background:${t.pr};color:${t.onpr};font-size:12px;font-weight:800;border-radius:999px;padding:6px 12px;box-shadow:0 4px 10px ${t.a}55}
.nm{font-size:15px;color:${t.tx}}
.f small{font-size:11.5px;color:${t.mu}}`];

D["card.audio"] = t => [`
<article class="au"><div class="cv" style="background:linear-gradient(140deg,${t.pr},${t.c1})"><span>${ic("play", 22)}</span></div>
<div class="bd"><b>Cómo nombrar productos</b><small>Episodio 12 · 34 min</small>
<div class="pg"><i style="width:38%"></i></div>
<div class="ct"><span>13:02</span><span>${ic("back", 13)}</span><span>${ic("play", 15)}</span><span>${ic("chevR", 13)}</span><span>20:58</span></div></div></article>`, `
.au{display:flex;gap:13px;background:${t.c0};border-radius:${t.rad}px;padding:13px;border:1px solid ${t.ln};box-shadow:0 6px 18px rgba(20,22,27,.07)}
.cv{width:74px;height:74px;border-radius:16px;display:grid;place-items:center;color:${t.on};flex:none;box-shadow:0 8px 16px ${t.a}44}
.bd{flex:1;min-width:0;display:grid;align-content:center;gap:7px}
.bd b{font-size:14.5px;color:${t.tx}}
.bd small{font-size:11.5px;color:${t.mu}}
.pg{height:5px;border-radius:3px;background:${t.sf};overflow:hidden}
.pg i{display:block;height:100%;background:${t.a};border-radius:3px}
.ct{display:flex;align-items:center;justify-content:space-between;color:${t.mu};font-size:10.5px;font-weight:700}
.ct span{display:grid;place-items:center}
.ct span:nth-child(3){width:36px;height:36px;border-radius:50%;background:${t.pr};color:${t.onpr};font-size:13px}`];

D["card.sneak"] = t => [`
<article class="ln"><div class="th" style="background:linear-gradient(135deg,${t.c1},${t.c2})"></div>
<div class="bd"><small>forja.studio</small><b>Guía de estilo 2026: color, ritmo y aire</b><p>Todo lo que aprendimos forjando 12 apps este año…</p></div></article>`, `
.ln{background:${t.c0};border-radius:${t.rad}px;overflow:hidden;border:1px solid ${t.ln};box-shadow:0 8px 22px rgba(20,22,27,.09);display:grid}
.th{height:96px}
.bd{padding:13px 15px 15px}
.bd small{font-size:10.5px;font-weight:800;letter-spacing:.6px;text-transform:uppercase;color:${t.a}}
.bd b{display:block;font-size:14.5px;color:${t.tx};margin:5px 0;line-height:1.3}
.bd p{margin:0;font-size:12.5px;color:${t.mu};line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}`];

D["card.weather"] = t => [`
<article class="w"><div class="top"><div><b>Bilbao</b><small>Martes, 18 de noviembre</small></div><span class="ic">${ic("sun", 26)}</span></div>
<div class="deg"><b>17°</b><div class="mini"><span>Máx. 20°</span><span>Mín. 11°</span></div></div>
<div class="hr"><span>09<span>☀︎</span></span><span>12<span>☀︎</span></span><span>15<span>☁︎</span></span><span>18<span>☁︎</span></span></div></article>`, `
.w{background:linear-gradient(165deg,${t.c0},${mix(t.c0, t.a, .1)});border-radius:${t.rad}px;padding:18px;color:${t.tx};border:1px solid ${t.ln};box-shadow:0 10px 24px rgba(20,22,27,.09)}
.top{display:flex;justify-content:space-between;align-items:flex-start}
.top b{font-size:16px;display:block}
.top small{font-size:11.5px;color:${t.mu}}
.ic{color:${t.a}}
.deg{display:flex;align-items:center;gap:14px;margin:10px 0 14px}
.deg b{font-size:44px;font-weight:300;letter-spacing:-2px}
.mini{display:grid;gap:2px;font-size:11.5px;color:${t.mu};font-weight:600}
.hr{display:flex;justify-content:space-between;border-top:1px solid ${t.ln};padding-top:11px}
.hr span{display:grid;justify-items:center;gap:5px;font-size:11px;color:${t.mu};font-weight:700}`];

/* ───────── ENCABEZADOS (lote «más») ───────── */

D["head.hero"] = t => [`
<header class="hh"><div class="bar"><b>forja</b><button aria-label="Menú">${ic("menu", 18)}</button></div>
<h1>Forja ideas<br>que duran.</h1>
<p>Diseño, notas y proyectos en un solo lugar.</p>
<button class="cta">Empezar gratis ${ic("chevR", 15)}</button></header>`, `
.hh{background:linear-gradient(160deg,${mix(t.c0, t.a, .16)},${t.c0} 70%);border-radius:0 0 30px 30px;padding:16px 20px 26px;border:1px solid ${t.ln};border-top:0}
.bar{display:flex;justify-content:space-between;align-items:center}
.bar b{font-size:17px;letter-spacing:-.5px;color:${t.tx}}
.bar button{width:40px;height:40px;border-radius:13px;background:${t.c0};border:1px solid ${t.ln};color:${t.tx};display:grid;place-items:center}
h1{font-size:31px;line-height:1.06;letter-spacing:-1.2px;color:${t.tx};margin:26px 0 10px;font-weight:800}
p{font-size:13.5px;color:${t.mu};margin:0 0 18px}
.cta{display:inline-flex;align-items:center;gap:8px;min-height:50px;padding:12px 24px;border-radius:${t.pill};background:${t.pr};color:${t.onpr};font-weight:800;font-size:14.5px;border:0;box-shadow:0 10px 22px ${t.a}44}`];

D["head.tabs"] = t => [`
<header class="ht"><div class="top"><h1>Tus proyectos</h1><button aria-label="Buscar">${ic("search", 18)}</button></div>
<nav class="tb"><span class="on">Todos</span><span>Activos</span><span>Archivados</span></nav></header>`, `
.ht{padding:4px 0 0}
.top{display:flex;justify-content:space-between;align-items:center}
h1{font-size:26px;letter-spacing:-1px;color:${t.tx};margin:0;font-weight:800}
.top button{width:42px;height:42px;border-radius:50%;background:${t.c0};border:1px solid ${t.ln};color:${t.tx};display:grid;place-items:center}
.tb{display:flex;gap:8px;margin-top:15px}
.tb span{font-size:13px;font-weight:700;color:${t.mu};padding:9px 16px;border-radius:999px;background:${t.sf};border:1px solid transparent}
.tb span.on{color:${t.onpr};background:${t.pr}}`];

D["head.stats"] = t => [`
<header class="hs"><small>Buenas tardes, Lucía</small><h1>Esto es lo que<br>has avanzado hoy.</h1>
<div class="st"><div><b>3</b><small>proyectos</small></div><div><b>12</b><small>notas</small></div><div><b>96%</b><small>foco</small></div></div></header>`, `
.hs small{font-size:13px;color:${t.mu};font-weight:600}
h1{font-size:25px;line-height:1.12;letter-spacing:-.9px;color:${t.tx};margin:6px 0 18px;font-weight:800}
.st{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.st div{background:${t.c0};border:1px solid ${t.ln};border-radius:14px;padding:12px 6px;text-align:center}
.st b{display:block;font-size:20px;color:${t.a};letter-spacing:-.5px}
.st small{font-size:10.5px;color:${t.mu};font-weight:700}`];

D["head.avatar"] = t => [`
<header class="ha"><span class="av">LV</span><div class="col"><b>Lucía Vega</b><small>Espacio de trabajo · Diseño</small></div>
<button aria-label="Nueva nota">${ic("plus", 18)}</button><button aria-label="Ajustes">${ic("sliders", 18)}</button></header>`, `
.ha{display:flex;align-items:center;gap:11px;background:${t.c0};border:1px solid ${t.ln};border-radius:${t.pill};padding:8px 8px 8px 10px;box-shadow:0 6px 18px rgba(20,22,27,.07)}
.av{width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,${t.a},${t.c1});color:${t.on};font-size:13.5px;font-weight:800;display:grid;place-items:center;flex:none}
.col{flex:1;min-width:0}
.col b{display:block;font-size:14.5px;color:${t.tx}}
.col small{font-size:11px;color:${t.mu}}
.ha button{width:42px;height:42px;border-radius:50%;background:${t.sf};color:${t.tx};border:0;display:grid;place-items:center;flex:none}`];

D["head.clean"] = t => [`
<header class="hc"><h1>Estudio<em>.</em></h1><p>Notas y prototipos, sin ruido.</p></header>`, `
.hc h1{font-size:34px;letter-spacing:-1.6px;color:${t.tx};margin:0;font-weight:800}
.hc em{color:${t.a};font-style:normal}
.hc p{font-size:13.5px;color:${t.mu};margin:7px 0 0}
.hc::after{content:"";display:block;width:52px;height:4px;border-radius:3px;background:${t.a};margin-top:14px}`];

D["head.split"] = t => [`
<header class="hsp"><div><h1>Guardados</h1><small>24 elementos</small></div><button>Editar</button></header>`, `
.hsp{display:flex;justify-content:space-between;align-items:center}
h1{font-size:24px;letter-spacing:-.9px;color:${t.tx};margin:0;font-weight:800}
small{font-size:12px;color:${t.mu};font-weight:600}
button{min-height:42px;padding:10px 20px;border-radius:${t.pill};background:${t.a}1c;color:${t.a};font-weight:800;font-size:13.5px;border:0}`];

D["head.back"] = t => [`
<header class="hb"><button class="bk" aria-label="Volver">${ic("back", 18)}</button><b>Detalle del pedido</b><button aria-label="Más">${ic("dots", 18)}</button></header>`, `
.hb{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:6px 0}
.hb b{font-size:16.5px;color:${t.tx}}
button{width:44px;height:44px;border-radius:50%;background:${t.c0};border:1px solid ${t.ln};color:${t.tx};display:grid;place-items:center}`];

D["head.quote"] = t => [`
<header class="hq"><i></i><h1>Menos, pero mejor.</h1><small>Issue 07 · El arte de quitar</small></header>`, `
.hq{border-top:2px solid ${t.tx};padding-top:14px}
.hq i{display:block;width:38px;height:2px;background:${t.a};margin-bottom:16px}
h1{font-size:30px;letter-spacing:-1.3px;line-height:1.08;color:${t.tx};margin:0 0 8px;font-weight:800}
small{font-size:11px;font-weight:800;letter-spacing:1.6px;text-transform:uppercase;color:${t.mu}}`];

D["head.filter"] = t => [`
<header class="hf"><h1>Explorar</h1><div class="ch"><span class="on">Todo</span><span>Notas</span><span>Paletas</span><span>Bloques</span></div></header>`, `
.hf h1{font-size:24px;letter-spacing:-.8px;color:${t.tx};margin:0 0 13px;font-weight:800}
.ch{display:flex;gap:8px;overflow:hidden}
.ch span{flex:none;font-size:12.5px;font-weight:700;padding:9px 16px;border-radius:999px;background:${t.sf};color:${t.mu};border:1px solid ${t.ln}}
.ch span.on{background:${t.pr};color:${t.onpr};border-color:transparent}`];

D["head.clock"] = t => [`
<header class="hk"><div class="day"><b>${ic("clock", 14)} 17:42</b><span>Lun 18 nov</span></div><h1>Buenas tardes</h1><p>Tienes 3 recordatorios para esta tarde.</p></header>`, `
.hk{background:${t.sf};border-radius:${t.rad}px;padding:18px;border:1px solid ${t.ln}}
.day{display:flex;justify-content:space-between;align-items:center;font-size:12px;color:${t.mu};font-weight:700}
.day b{display:inline-flex;align-items:center;gap:6px;color:${t.tx}}
h1{font-size:27px;letter-spacing:-1px;color:${t.tx};margin:10px 0 6px;font-weight:800}
p{font-size:13px;color:${t.mu};margin:0}`];

/* ───────── AVATARES (lote «más») ───────── */

D["avatar.initials"] = t => [`
<div class="s"><span class="a a1">LV</span><span class="a a2">JM</span><span class="a a3">AR</span><span class="a a4">+5</span></div>`, `
.s{display:flex;gap:12px}
.a{width:56px;height:56px;border-radius:18px;display:grid;place-items:center;font-weight:800;font-size:16px;color:${t.on}}
.a1{background:${t.a}}.a2{background:${t.c1};color:${t.on}}.a3{background:${t.c2};color:${t.on}}.a4{background:${t.sf};color:${t.mu};border:1.5px dashed ${t.ln}}`];

D["avatar.status"] = t => [`
<div class="s"><div class="w"><span class="a">LV</span><i class="on"></i></div><div class="w"><span class="a dim">JM</span><i class="off"></i></div></div>`, `
.s{display:flex;gap:20px}
.w{position:relative;width:64px}
.a{width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,${t.a},${t.c1});color:${t.on};font-weight:800;font-size:17px;display:grid;place-items:center;border:3px solid ${t.c0};box-shadow:0 6px 16px rgba(20,22,27,.14)}
.dim{background:${t.sf};color:${t.mu};border:1px solid ${t.ln}}
i{position:absolute;right:2px;bottom:2px;width:17px;height:17px;border-radius:50%;border:3px solid ${t.c0}}
.on{background:#22C55E}.off{background:#9CA3AF}`];

D["avatar.blob"] = t => [`
<div class="r"><span class="b1"></span><span class="b2"></span><span class="b3"></span></div>`, `
.r{display:flex;gap:14px;align-items:center}
.r span{display:block}
.b1{width:74px;height:74px;background:linear-gradient(140deg,${t.a},${t.c1});border-radius:62% 38% 54% 46% / 48% 56% 44% 52%;box-shadow:0 12px 24px ${t.a}44}
.b2{width:52px;height:52px;background:linear-gradient(140deg,${t.c1},${t.c2});border-radius:44% 56% 62% 38% / 52% 44% 56% 48%}
.b3{width:36px;height:36px;background:linear-gradient(140deg,${t.c2},${t.c0});border-radius:56% 44% 48% 52% / 44% 56% 52% 46%;border:1px solid ${t.ln}}`];

D["avatar.mascot"] = t => [`
<div class="m"><svg width="92" height="92" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="34" r="24" fill="${t.pr}"/><circle cx="24" cy="30" r="3.4" fill="${t.onpr}"/><circle cx="40" cy="30" r="3.4" fill="${t.onpr}"/><path d="M27 39c1.6 2 8.4 2 10 0" stroke="${t.onpr}" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M14 18c2-8 10-8 12-3M50 18c-2-8-10-8-12-3" stroke="${t.pr}" stroke-width="5" stroke-linecap="round" fill="none"/></svg><div class="col"><b>Nube</b><small>Tu mascota de estudio</small></div></div>`, `
.m{display:flex;align-items:center;gap:14px}
.m b{display:block;font-size:16px;color:${t.tx}}
.m small{font-size:12px;color:${t.mu}}`];

D["avatar.mini"] = t => [`
<div class="r"><span class="a xl">LV</span><span class="a lg">JM</span><span class="a md">AR</span><span class="a sm">+</span></div>`, `
.r{display:flex;align-items:flex-end;gap:12px}
.a{border-radius:14px;display:grid;place-items:center;font-weight:800;color:${t.onpr};background:${t.pr}}
.xl{width:64px;height:64px;font-size:19px;border-radius:18px}
.lg{width:52px;height:52px;font-size:15px;background:${t.a};color:${t.on}}
.md{width:42px;height:42px;font-size:12px;background:${t.c2};color:${t.on}}
.sm{width:34px;height:34px;font-size:11px;background:${t.sf};color:${t.mu};border:1px solid ${t.ln}}`];

D["avatar.hero"] = t => [`
<div class="h"><span class="a">LV</span><b>Lucía Vega</b><small>Diseñadora de producto</small><button>Ver perfil</button></div>`, `
.h{display:grid;justify-items:center;gap:8px;text-align:center}
.a{width:96px;height:96px;border-radius:32px;background:linear-gradient(135deg,${t.a},${t.c1});color:${t.on};font-size:27px;font-weight:800;display:grid;place-items:center;box-shadow:0 14px 30px ${t.a}44;margin-bottom:4px}
.h b{font-size:19px;color:${t.tx};letter-spacing:-.4px}
.h small{font-size:12.5px;color:${t.mu};margin-top:-4px}
button{margin-top:6px;min-height:44px;padding:10px 26px;border-radius:${t.pill};background:${t.a}1c;color:${t.a};font-weight:800;font-size:13.5px;border:1px solid ${t.a}44}`];

D["avatar.square"] = t => [`
<div class="r"><div class="q"><span>AR</span><i class="tg">PRO</i></div><div class="col"><b>Alex Río</b><small>Plan Pro · renueva en mayo</small></div></div>`, `
.r{display:flex;align-items:center;gap:13px}
.q{position:relative;width:60px;height:60px;flex:none}
.q span{position:absolute;inset:0;border-radius:18px;background:linear-gradient(135deg,${t.c1},${t.c2});color:${t.on};font-weight:800;font-size:16px;display:grid;place-items:center}
.tg{position:absolute;right:-7px;bottom:-7px;background:${t.a};color:${t.on};font-size:9px;font-weight:800;font-style:normal;padding:3px 8px;border-radius:999px;border:2px solid ${t.c0}}
.col b{display:block;font-size:15px;color:${t.tx}}
.col small{font-size:12px;color:${t.mu}}`];

D["avatar.glow"] = t => [`
<div class="g"><span class="orbe"></span><small>Procesando tu diseño…</small></div>`, `
.g{display:grid;justify-items:center;gap:14px}
.orbe{width:78px;height:78px;border-radius:50%;background:radial-gradient(circle at 32% 28%,${mix(t.a, "#ffffff", .45)},${t.a} 62%);box-shadow:0 0 0 0 ${t.a}66,0 10px 28px ${t.a}55;animation:pulso 2s ease-out infinite}
small{font-size:12.5px;color:${t.mu};font-weight:600}
@keyframes pulso{70%{box-shadow:0 0 0 18px ${t.a}00,0 10px 28px ${t.a}55}100%{box-shadow:0 0 0 0 ${t.a}00,0 10px 28px ${t.a}55}}
@media (prefers-reduced-motion:reduce){.orbe{animation:none;box-shadow:0 0 0 8px ${t.a}22,0 10px 28px ${t.a}55}}`];

D["avatar.live"] = t => [`
<div class="r"><div class="st"><span class="a">LV</span><i>EN VIVO</i></div><div class="st"><span class="a a2">JM</span><i class="q">42</i></div><div class="st"><span class="a a3">AR</span></div></div>`, `
.r{display:flex;gap:18px}
.st{position:relative;width:60px}
.a{width:60px;height:60px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:16px;color:${t.on};background:${t.a};border:2.5px solid ${t.c0}}
.a2{background:${mix(t.a, "#000000", .3)};color:${t.onpr}}
.a3{background:${t.c1};color:${t.on}}
i{position:absolute;left:50%;bottom:-9px;transform:translateX(-50%);background:#DC2626;color:#fff;font-size:8.5px;font-weight:800;font-style:normal;letter-spacing:.6px;padding:3px 8px;border-radius:999px;border:2px solid ${t.c0}}
i.q{background:${t.c0};color:${t.tx}}`];

D["avatar.pets"] = t => [`
<div class="r"><div class="c"><svg width="60" height="60" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="36" r="20" fill="${t.c1}"/><circle cx="21" cy="18" r="8" fill="${t.c1}"/><circle cx="43" cy="18" r="8" fill="${t.c1}"/><circle cx="26" cy="34" r="2.8" fill="${t.c0}"/><circle cx="38" cy="34" r="2.8" fill="${t.c0}"/><path d="M29 42c1.4 1.8 4.6 1.8 6 0" stroke="${t.c0}" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg><b>Tofu</b></div><div class="c"><svg width="60" height="60" viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="38" rx="20" ry="18" fill="${t.c2}"/><circle cx="25" cy="33" r="2.8" fill="${t.c0}"/><circle cx="39" cy="33" r="2.8" fill="${t.c0}"/><path d="M28 14l-5-6 8 2M36 14l5-6-8 2" stroke="${t.c2}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M30 41h4l-2 3z" fill="${t.c0}"/></svg><b>Michi</b></div></div>`, `
.r{display:flex;gap:22px;justify-content:center}
.c{display:grid;justify-items:center;gap:7px}
.c b{font-size:13px;font-weight:800;color:${t.tx}}`];
