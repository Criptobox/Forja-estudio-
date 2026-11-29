/* ───────── CHAT (lote «más») ───────── */

D["chat.focus"] = t => [`
<div class="c">
  <p class="b ai">¿Qué color de acento prefieres para la app?</p>
  <p class="b us">Algo cálido, tipo terracota</p>
  <div class="sug"><span>Terracota</span><span>Ámbar</span><span>Coral</span></div>
  <div class="f"><span class="ph">Escribe un mensaje…</span><button class="s" aria-label="Enviar">${ic("send", 18)}</button></div>
</div>`, `
.c{display:grid;gap:10px}
.b{max-width:80%;padding:10px 14px;font-size:14px;line-height:1.4}
.ai{background:${t.c0};color:${t.tx};border-radius:${t.rad}px ${t.rad}px ${t.rad}px 4px;justify-self:start}
.us{background:${t.pr};color:${t.onpr};border-radius:${t.rad}px ${t.rad}px 4px ${t.rad}px;justify-self:end}
.sug{display:flex;gap:8px;flex-wrap:wrap}
.sug span{font-size:12.5px;font-weight:600;padding:8px 14px;border-radius:999px;background:${t.sf};color:${t.a};border:1px solid ${t.ln}}
.f{display:flex;align-items:center;gap:8px;border:2px solid ${t.a};background:${t.c0};border-radius:${t.pill};padding:6px 6px 6px 16px;box-shadow:0 0 0 4px ${t.a}1f}
.ph{flex:1;font-size:14px;color:${t.mu}}
.s{width:42px;height:42px;border-radius:50%;background:${t.pr};color:${t.onpr};display:grid;place-items:center;border:0;flex:none}`];

D["chat.reply"] = t => [`
<div class="c">
  <p class="b ai"><span class="q">Marta: ¿enviamos la factura hoy?</span>Sí, la mando esta tarde con el IVA desglosado.</p>
  <p class="b us">Perfecto, añade el descuento del 5%</p>
  <p class="b ai">Hecho. ¿Te aviso cuando la reciba contabilidad?</p>
</div>`, `
.c{display:grid;gap:10px}
.b{max-width:82%;padding:10px 14px;font-size:14px;line-height:1.4}
.ai{background:${t.c0};color:${t.tx};border-radius:${t.rad}px ${t.rad}px ${t.rad}px 4px;justify-self:start}
.us{background:${t.pr};color:${t.onpr};border-radius:${t.rad}px ${t.rad}px 4px ${t.rad}px;justify-self:end}
.q{display:block;border-left:3px solid ${t.a};background:${t.sf};color:${t.mu};font-size:12.5px;padding:6px 10px;border-radius:6px;margin-bottom:7px}`];

D["chat.media"] = t => [`
<div class="c">
  <p class="b ai">Mira la maqueta de la portada:</p>
  <div class="im"><span class="ph">${ic("image", 22)}</span><i>portada-v2.png · 240 KB</i></div>
  <div class="ac"><button>${ic("eye", 15)} Ver</button><button>${ic("share", 15)} Reenviar</button></div>
</div>`, `
.c{display:grid;gap:10px}
.b{padding:10px 14px;font-size:14px;background:${t.c0};color:${t.tx};border-radius:${t.rad}px ${t.rad}px ${t.rad}px 4px;justify-self:start;max-width:82%}
.im{background:${t.sf};border:1px solid ${t.ln};border-radius:${t.rad}px;padding:8px;display:grid;gap:8px;max-width:82%;justify-self:start}
.ph{height:110px;border-radius:calc(${t.rad}px - 6px);background:${t.sf};display:grid;place-items:center;color:${t.mu};background:linear-gradient(135deg,${t.a}22,${t.sf} 60%)}
.im i{font-style:normal;font-size:11px;color:${t.mu}}
.ac{display:flex;gap:8px}
.ac button{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:700;padding:9px 14px;border-radius:999px;background:${t.sf};color:${t.a};border:1px solid ${t.ln}}`];

D["chat.voice"] = t => [`
<div class="c">
  <div class="v me"><span class="pl">${ic("play", 16)}</span><span class="w"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><b>0:12</b></div>
  <div class="v"><span class="pl alt">${ic("play", 16)}</span><span class="w"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><b>0:08</b></div>
</div>`, `
.c{display:grid;gap:10px}
.v{display:flex;align-items:center;gap:10px;background:${t.c0};border:1px solid ${t.ln};border-radius:${t.pill};padding:8px 14px 8px 8px;max-width:88%;justify-self:start;color:${t.tx}}
.v.me{background:${t.pr};color:${t.onpr};border-color:transparent;justify-self:end}
.pl{width:38px;height:38px;border-radius:50%;background:${t.a};color:${t.on};display:grid;place-items:center;flex:none}
.pl.alt{background:${t.sf};color:${t.a};border:1px solid ${t.ln}}
.w{display:flex;align-items:center;gap:2.5px;flex:1}
.w i{width:3px;border-radius:2px;background:currentColor;opacity:.55;display:block}
.w i:nth-child(odd){height:8px}.w i:nth-child(even){height:16px}.w i:nth-child(3n){height:12px}
.v b{font-size:11.5px;font-weight:700;opacity:.8}`];

D["chat.assistant"] = t => [`
<div class="c">
  <div class="a"><span class="av">${ic("spark", 18)}</span><div class="col"><b>Forja</b><small>En línea</small></div><span class="dot"></span></div>
  <p class="b">He preparado 3 direcciones de diseño para tu cafetería. ¿Cuál exploramos?</p>
  <div class="ch"><span>Cálida</span><span>Minimal</span><span>Negrita</span></div>
</div>`, `
.c{display:grid;gap:10px}
.a{display:flex;align-items:center;gap:10px}
.av{width:38px;height:38px;border-radius:13px;background:linear-gradient(135deg,${t.a},${t.c1});color:${t.on};display:grid;place-items:center}
.a b{display:block;font-size:14px;color:${t.tx}}.a small{font-size:11px;color:${t.mu}}
.dot{margin-left:auto;width:9px;height:9px;border-radius:50%;background:#22C55E;box-shadow:0 0 0 3px #22C55E22}
.b{background:${t.c0};color:${t.tx};padding:12px 15px;font-size:14px;line-height:1.45;border-radius:4px ${t.rad}px ${t.rad}px ${t.rad}px;border:1px solid ${t.ln};max-width:86%}
.ch{display:flex;gap:8px;flex-wrap:wrap}
.ch span{font-size:12.5px;font-weight:700;padding:9px 15px;border-radius:999px;background:${t.a}1a;color:${t.a};border:1px solid ${t.a}44}`];

D["chat.group"] = t => [`
<div class="c">
  <div class="who"><span class="ic" style="background:${t.c1}">M</span><small>Marta</small></div>
  <p class="b">Subo el presupuesto a la carpeta compartida</p>
  <div class="who"><span class="ic" style="background:${t.c2}">J</span><small>Jon</small></div>
  <p class="b">Yo lo reviso esta tarde y comento</p>
  <div class="who"><span class="ic" style="background:${t.a}">Tú</span></div>
  <p class="b me">Gracias, quedaría por cerrar el capítulo 4</p>
</div>`, `
.c{display:grid;gap:4px}
.who{display:flex;align-items:center;gap:7px;margin-top:8px}
.ic{width:26px;height:26px;border-radius:50%;color:${t.on};font-size:11px;font-weight:800;display:grid;place-items:center}
.who small{font-size:11px;color:${t.mu};font-weight:600}
.b{margin-left:33px;background:${t.c0};color:${t.tx};padding:9px 13px;font-size:13.5px;border-radius:4px ${t.rad}px ${t.rad}px ${t.rad}px;max-width:84%;justify-self:start}
.b.me{margin-left:auto;margin-right:0;background:${t.pr};color:${t.onpr};border-radius:${t.rad}px 4px ${t.rad}px ${t.rad}px}`];

D["chat.reactions"] = t => [`
<div class="c">
  <p class="b ai">¿Te gusta la nueva paleta?</p>
  <div class="row"><p class="b us">Me quedo con la segunda</p><div class="rx"><span>${ic("heart", 12)} 3</span><span>${ic("check", 12)} 2</span></div></div>
  <div class="add"><span>${ic("plus", 13)}</span>Añadir reacción</div>
</div>`, `
.c{display:grid;gap:8px}
.b{padding:10px 14px;font-size:14px}
.ai{background:${t.c0};color:${t.tx};border-radius:${t.rad}px ${t.rad}px ${t.rad}px 4px;justify-self:start;max-width:82%}
.row{justify-self:end;max-width:82%}
.us{background:${t.pr};color:${t.onpr};border-radius:${t.rad}px ${t.rad}px 4px ${t.rad}px}
.rx{display:flex;gap:6px;margin-top:-7px;justify-content:flex-end}
.rx span{display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:800;background:${t.c0};border:1px solid ${t.ln};color:${t.mu};border-radius:999px;padding:4px 9px;box-shadow:0 2px 6px rgba(0,0,0,.08)}
.rx span:first-child{color:${t.a};border-color:${t.a}55}
.add{justify-self:end;font-size:11px;font-weight:700;color:${t.mu};display:inline-flex;align-items:center;gap:5px;padding:4px 8px}`];

D["chat.search"] = t => [`
<div class="c">
  <div class="s">${ic("search", 16)}<span>Buscar en la conversación</span></div>
  <div class="r"><span class="d">Hoy</span><p class="b">Recuerda la reunión a las 16:00</p></div>
  <div class="r"><span class="d">Ayer</span><p class="b">He enviado el informe final</p></div>
  <small>2 resultados para «reunión» e «informe»</small>
</div>`, `
.c{display:grid;gap:12px}
.s{display:flex;align-items:center;gap:10px;background:${t.sf};border:1px solid ${t.ln};border-radius:${t.pill};padding:11px 14px;color:${t.mu};font-size:13.5px}
.r{display:grid;gap:5px}
.d{font-size:10.5px;font-weight:800;letter-spacing:.8px;text-transform:uppercase;color:${t.a}}
.b{background:${t.c0};color:${t.tx};font-size:13.5px;padding:9px 13px;border-radius:12px;border-left:3px solid ${t.a};max-width:88%}
.b em{font-style:normal;background:${t.a}26;border-radius:4px;padding:0 3px}
small{font-size:11.5px;color:${t.mu}}`];

D["chat.translate"] = t => [`
<div class="c">
  <p class="b ai">Merci beaucoup pour votre aide !</p>
  <div class="tr"><span class="lbl">${ic("swap", 12)} Francés</span><p>¡Muchas gracias por tu ayuda!</p></div>
  <p class="b us">¡Con gusto! Mañana sigo con la traducción.</p>
</div>`, `
.c{display:grid;gap:10px}
.b{max-width:84%;padding:10px 14px;font-size:14px;line-height:1.4}
.ai{background:${t.c0};color:${t.tx};border-radius:${t.rad}px ${t.rad}px ${t.rad}px 4px;justify-self:start;font-style:italic}
.us{background:${t.pr};color:${t.onpr};border-radius:${t.rad}px ${t.rad}px 4px ${t.rad}px;justify-self:end}
.tr{background:${t.a}12;border:1px dashed ${t.a}66;border-radius:${t.rad}px;padding:10px 14px;max-width:84%}
.tr .lbl{display:inline-flex;align-items:center;gap:5px;font-size:10.5px;font-weight:800;letter-spacing:.6px;text-transform:uppercase;color:${t.a};margin-bottom:4px}
.tr p{margin:0;font-size:13.5px;color:${t.tx}}`];

D["chat.support"] = t => [`
<div class="c">
  <div class="hd"><span class="av">${ic("face", 18)}</span><div class="col"><b>Soporte · Nube</b><small>Responde en ~2 min</small></div><span class="on">En línea</span></div>
  <p class="b">¡Hola! Soy Nube. Veo que tu pedido 4821 salió ayer. ¿Necesitas cambiar la dirección?</p>
  <div class="q"><span>Sí, cambiarla</span><span>No, todo bien</span><span>Hablar con una persona</span></div>
</div>`, `
.c{display:grid;gap:12px}
.hd{display:flex;align-items:center;gap:10px;background:${t.sf};border-radius:${t.rad}px;padding:10px 14px;border:1px solid ${t.ln}}
.av{width:38px;height:38px;border-radius:50%;background:${t.pr};color:${t.onpr};display:grid;place-items:center;flex:none}
.hd b{display:block;font-size:13.5px;color:${t.tx}}.hd small{font-size:11px;color:${t.mu}}
.on{margin-left:auto;font-size:10.5px;font-weight:800;color:#15803D;background:#DCFCE7;padding:4px 10px;border-radius:999px}
.b{background:${t.c0};color:${t.tx};padding:12px 15px;font-size:14px;line-height:1.5;border-radius:4px ${t.rad}px ${t.rad}px ${t.rad}px;border:1px solid ${t.ln};max-width:88%}
.q{display:grid;gap:8px;max-width:88%}
.q span{font-size:13px;font-weight:700;padding:11px 15px;border-radius:${t.rad}px;background:${t.c0};color:${t.a};border:1.5px solid ${t.a}55;text-align:center}`];

/* ───────── BARRAS INFERIORES (lote «más») ───────── */

D["bar.curve"] = t => [`
<nav class="nb"><a>${ic("home", 21)}<span>Inicio</span></a><a>${ic("search", 21)}<span>Buscar</span></a><a class="mid" aria-label="Crear">${ic("plus", 20)}</a><a>${ic("heart", 21)}<span>Guardados</span></a><a>${ic("user", 21)}<span>Perfil</span></a></nav>`, `
.nb{position:relative;display:flex;justify-content:space-around;align-items:flex-end;background:${t.c0};border-radius:26px 26px 22px 22px;padding:10px 6px 8px;box-shadow:0 8px 24px rgba(20,22,27,.14)}
.mid{width:54px;height:54px;margin-top:-26px;border-radius:50%;background:${t.pr};color:${t.onpr};display:grid;place-items:center;box-shadow:0 10px 20px ${t.a}66;border:4px solid ${t.bg}}
.nb a{display:grid;justify-items:center;gap:3px;color:${t.mu};font-size:10px;font-weight:600;padding:5px 8px}
.nb a.on{color:${t.a}}
.nb a.on svg{transform:translateY(-2px);transition:none}`];

D["bar.split"] = t => [`
<div class="wrap"><nav class="isl"><a class="on">${ic("home", 20)}<span>Inicio</span></a><a>${ic("grid", 20)}<span>Explorar</span></a></nav><nav class="isl"><a>${ic("bookmark", 20)}<span>Saved</span></a><a>${ic("user", 20)}<span>Tú</span></a></nav></div>`, `
.wrap{display:flex;justify-content:space-between;gap:10px}
.isl{display:flex;gap:2px;background:${t.c0};border:1px solid ${t.ln};border-radius:${t.pill};padding:6px;box-shadow:0 6px 18px rgba(20,22,27,.1)}
.isl a{display:flex;align-items:center;gap:7px;color:${t.mu};font-size:12px;font-weight:700;padding:10px 13px;border-radius:999px}
.isl a.on{background:${t.pr};color:${t.onpr}}`];

D["bar.rail"] = t => [`
<nav class="rl"><a class="on" aria-label="Inicio">${ic("home", 20)}</a><a aria-label="Buscar">${ic("search", 20)}</a><a aria-label="Añadir">${ic("plus", 20)}</a><a aria-label="Perfil">${ic("user", 20)}</a></nav>`, `
.rl{display:grid;gap:8px;justify-items:center;background:${t.c0};border:1px solid ${t.ln};border-radius:999px;padding:12px 8px;width:56px;box-shadow:0 8px 22px rgba(20,22,27,.12)}
.rl a{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;color:${t.mu}}
.rl a.on{background:${t.a}1c;color:${t.a};box-shadow:inset 0 0 0 1.5px ${t.a}66}`];

D["bar.slide"] = t => [`
<nav class="nb"><i class="pg" style="width:45%"></i><a class="on">${ic("grid", 21)}<span>Catálogo</span></a><a>${ic("cart", 21)}<span>Carrito</span></a><a>${ic("send", 21)}<span>Envío</span></a><a>${ic("check", 21)}<span>Listo</span></a></nav>`, `
.nb{position:relative;display:flex;justify-content:space-around;background:${t.c0};border-radius:${t.rad}px;padding:10px 6px;border:1px solid ${t.ln};box-shadow:0 6px 18px rgba(20,22,27,.1);overflow:hidden}
.pg{position:absolute;left:0;top:0;height:3px;background:${t.a};border-radius:0 3px 3px 0}
.nb a{display:grid;justify-items:center;gap:3px;color:${t.mu};font-size:10px;font-weight:600;padding:5px 9px;position:relative}
.nb a.on{color:${t.a}}.nb a.on svg{background:${t.a}1a;border-radius:9px;padding:4px}`];

D["bar.tag"] = t => [`
<nav class="nb"><a class="on"><span class="ic">${ic("home", 19)}</span><span>Inicio</span></a><a><span class="ic">${ic("search", 19)}</span><span>Buscar</span></a><a><span class="ic">${ic("heart", 19)}</span><span>Favoritos</span></a><a><span class="ic">${ic("user", 19)}</span><span>Perfil</span></a></nav>`, `
.nb{display:flex;justify-content:space-between;background:${t.c0};border-radius:${t.rad}px;padding:9px 10px;border:1px solid ${t.ln}}
.nb a{display:flex;align-items:center;gap:8px;color:${t.mu};font-size:12px;font-weight:700;padding:7px;border-radius:999px}
.nb a .ic{width:38px;height:38px;border-radius:12px;background:${t.sf};display:grid;place-items:center;transition:none}
.nb a span:not(.ic){display:none}
.nb a.on{color:${t.onpr};background:${t.pr};padding-right:14px}
.nb a.on .ic{background:${t.onpr}2e}
.nb a.on span:not(.ic){display:inline}`];

D["bar.tube"] = t => [`
<nav class="nb"><i class="ind" style="left:6%"></i><a class="on" aria-label="Inicio">${ic("home", 21)}</a><a aria-label="Explorar">${ic("grid", 21)}</a><a aria-label="Guardados">${ic("heart", 21)}</a><a aria-label="Perfil">${ic("user", 21)}</a></nav>`, `
.nb{position:relative;display:flex;justify-content:space-around;align-items:center;background:${t.sf};border-radius:999px;padding:9px 10px;border:1px solid ${t.ln}}
.ind{position:absolute;top:6px;width:34px;height:4px;border-radius:3px;background:${t.a}}
.nb a{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;color:${t.mu}}
.nb a.on{color:${t.a}}`];

D["bar.frame"] = t => [`
<nav class="nb"><a class="on">${ic("home", 20)}<span>Inicio</span></a><i></i><a>${ic("layers", 20)}<span>Proyectos</span></a><i></i><a>${ic("chart", 20)}<span>Datos</span></a><i></i><a>${ic("user", 20)}<span>Tú</span></a></nav>`, `
.nb{display:flex;align-items:center;background:${t.c0};border:1px solid ${t.ln};border-radius:${t.rad}px;padding:6px 4px}
.nb a{flex:1;display:grid;justify-items:center;gap:3px;color:${t.mu};font-size:9.5px;font-weight:700;padding:8px 2px;border-radius:12px}
.nb a.on{color:${t.a};background:${t.a}14}
.nb i{width:1px;height:26px;background:${t.ln}}`];

D["bar.mono"] = t => [`
<nav class="nb"><a class="on" aria-label="Inicio">${ic("home", 21)}<i></i></a><a aria-label="Buscar">${ic("search", 21)}</a><a aria-label="Favoritos">${ic("heart", 21)}</a><a aria-label="Perfil">${ic("user", 21)}</a></nav>`, `
.nb{display:flex;justify-content:space-around;background:${t.bg};border-top:1px solid ${t.ln};border-radius:${t.rad}px ${t.rad}px 0 0;padding:12px 8px 10px;color:${t.mu}}
.nb a{display:grid;justify-items:center;gap:4px;position:relative;padding:4px 10px}
.nb i{width:4px;height:4px;border-radius:50%;background:transparent}
.nb a.on{color:${t.tx}}
.nb a.on i{background:${t.a}}`];

D["bar.ring"] = t => [`
<nav class="nb"><a class="on"><span class="rg">${ic("home", 19)}</span><span>Inicio</span></a><a><span class="rg">${ic("search", 19)}</span><span>Buscar</span></a><a><span class="rg">${ic("bell", 19)}<i class="b"></i></span><span>Avisos</span></a><a><span class="rg">${ic("user", 19)}</span><span>Perfil</span></a></nav>`, `
.nb{display:flex;justify-content:space-around;background:${t.c0};border-radius:${t.rad}px;padding:11px 6px;box-shadow:0 8px 22px rgba(20,22,27,.12)}
.nb a{display:grid;justify-items:center;gap:5px;color:${t.mu};font-size:10px;font-weight:700}
.rg{position:relative;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;border:2px solid transparent}
.nb a.on{color:${t.a}}
.nb a.on .rg{border-color:${t.a};background:${t.a}14}
.b{position:absolute;top:-2px;right:-2px;width:10px;height:10px;border-radius:50%;background:${t.a};border:2px solid ${t.c0}}`];

D["bar.leader"] = t => [`
<nav class="nb"><a class="on">${ic("home", 20)}<span>Inicio</span></a><a>${ic("search", 20)}<span>Buscar</span></a><a>${ic("plus", 20)}<span>Crear</span></a><a>${ic("user", 20)}<span>Perfil</span></a></nav>`, `
.nb{display:grid;grid-template-columns:repeat(4,1fr);background:${t.c0};border-radius:${t.rad}px ${t.rad}px 0 0;padding:8px 6px 12px;border-top:1px solid ${t.ln}}
.nb a{display:grid;justify-items:center;gap:3px;color:${t.mu};font-size:10px;font-weight:600;padding:6px;border-radius:12px;position:relative}
.nb a::before{content:"";position:absolute;top:-8px;width:22px;height:3px;border-radius:2px;background:transparent}
.nb a.on{color:${t.a}}
.nb a.on::before{background:${t.a}}`];

/* ───────── BOTONES (lote «más») ───────── */

D["btn.twin"] = t => [`
<div class="tw"><button class="sec">${ic("bookmark", 16)}Guardar</button><button class="pri">Continuar ${ic("chevR", 16)}</button></div>`, `
.tw{display:grid;grid-template-columns:1fr 1.6fr;gap:10px}
button{display:flex;align-items:center;justify-content:center;gap:8px;min-height:50px;border-radius:${t.rad}px;font-size:14.5px;font-weight:700;border:0}
.sec{background:${t.sf};color:${t.tx};border:1px solid ${t.ln}}
.pri{background:${t.pr};color:${t.onpr};box-shadow:0 8px 18px ${t.a}44}`];

D["btn.tier"] = t => [`
<div class="st"><button class="p1">Crear cuenta</button><button class="p2">Ya tengo cuenta</button><button class="p3">Explorar sin cuenta</button></div>`, `
.st{display:grid;gap:10px}
button{min-height:50px;border-radius:${t.rad}px;font-size:14.5px;font-weight:700;border:0;width:100%}
.p1{background:${t.pr};color:${t.onpr};box-shadow:0 8px 18px ${t.a}44}
.p2{background:${t.a}1a;color:${t.a};border:1.5px solid ${t.a}66}
.p3{background:transparent;color:${t.mu};text-decoration:underline;text-underline-offset:3px}`];

D["btn.swipe"] = t => [`
<div class="sw"><span class="k">${ic("chevR", 18)}</span><b>Desliza para enviar el pedido</b><span class="end">${ic("check", 16)}</span></div>`, `
.sw{position:relative;display:flex;align-items:center;justify-content:space-between;min-height:56px;background:${t.sf};border:1px solid ${t.ln};border-radius:${t.pill};padding:5px 16px 5px 5px;color:${t.mu};overflow:hidden}
.k{width:46px;height:46px;border-radius:50%;background:${t.pr};color:${t.onpr};display:grid;place-items:center;flex:none}
.sw b{font-size:13px;font-weight:700}
.end{width:30px;height:30px;border-radius:50%;background:${t.a}1f;color:${t.a};display:grid;place-items:center}`];

D["btn.badge"] = t => [`
<div class="r"><button class="main">${ic("bag", 18)}Añadir al carrito</button><button class="mini" aria-label="Carrito">${ic("cart", 18)}<i>3</i></button></div>`, `
.r{display:flex;gap:10px;align-items:stretch}
.main{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:52px;border-radius:${t.rad}px;background:${t.pr};color:${t.onpr};font-size:15px;font-weight:800;border:0}
.mini{position:relative;width:52px;border-radius:${t.rad}px;background:${t.sf};color:${t.tx};border:1px solid ${t.ln};display:grid;place-items:center}
.mini i{position:absolute;top:-7px;right:-7px;min-width:20px;height:20px;border-radius:999px;background:${t.a};color:${t.on};font-size:11px;font-weight:800;font-style:normal;display:grid;place-items:center;padding:0 5px;border:2px solid ${t.c0}}`];

D["btn.hero"] = t => [`
<button class="h"><span class="col"><b>Empezar proyecto</b><small>Plantilla lista en 30 s</small></span><span class="ic">${ic("arrowUp", 18)}</span></button>`, `
.h{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:66px;padding:12px 14px 12px 20px;border-radius:${t.rad}px;border:0;background:linear-gradient(135deg,${t.a},${t.c1});color:${t.on};text-align:left}
.h b{display:block;font-size:16.5px;font-weight:800;letter-spacing:-.3px}
.h small{font-size:12px;opacity:.85}
.ic{width:44px;height:44px;border-radius:14px;background:${t.on}26;display:grid;place-items:center;flex:none}`];

D["btn.line"] = t => [`
<div class="ls"><button>${ic("share", 17)}Compartir proyecto<em>${ic("chevR", 15)}</em></button><button>${ic("copy", 17)}Duplicar<em>${ic("chevR", 15)}</em></button><button class="danger">${ic("trash", 17)}Eliminar<em>${ic("chevR", 15)}</em></button></div>`, `
.ls{display:grid;gap:8px}
button{display:flex;align-items:center;gap:12px;width:100%;min-height:50px;padding:12px 16px;border-radius:${t.rad}px;background:${t.c0};border:1px solid ${t.ln};color:${t.tx};font-size:14px;font-weight:600}
button em{margin-left:auto;font-style:normal;color:${t.mu};display:grid;place-items:center}
.danger{color:#DC2626;border-color:#DC262633}`];

D["btn.iconrail"] = t => [`
<div class="rail"><button class="on" aria-label="Editar">${ic("edit", 18)}</button><button aria-label="Duplicar">${ic("copy", 18)}</button><button aria-label="Compartir">${ic("share", 18)}</button><button aria-label="Descargar">${ic("upload", 18)}</button><button class="danger" aria-label="Eliminar">${ic("trash", 18)}</button></div>`, `
.rail{display:flex;gap:9px;justify-content:space-between}
button{width:48px;height:48px;border-radius:16px;background:${t.sf};border:1px solid ${t.ln};color:${t.mu};display:grid;place-items:center}
button.on{background:${t.pr};color:${t.onpr};border-color:transparent;box-shadow:0 6px 14px ${t.a}44}
.danger{color:#DC2626}`];

D["btn.pay"] = t => [`
<button class="pay"><span class="col"><small>Total a pagar</small><b>$24.80</b></span><span class="go">Pagar ahora ${ic("chevR", 16)}</span></button>`, `
.pay{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:64px;padding:10px 12px 10px 18px;border-radius:${t.rad}px;border:0;background:${t.c0};color:${t.tx};box-shadow:0 10px 26px rgba(20,22,27,.14)}
.pay small{display:block;font-size:11px;color:${t.mu}}
.pay b{font-size:19px;letter-spacing:-.5px}
.go{display:inline-flex;align-items:center;gap:6px;background:${t.pr};color:${t.onpr};font-weight:800;font-size:14px;padding:12px 18px;border-radius:calc(${t.rad}px - 6px)}`];

D["btn.walk"] = t => [`
<div class="wz"><div class="st"><span class="on">1</span><i></i><span>2</span><i></i><span>3</span></div><button class="nx">Siguiente paso ${ic("chevR", 16)}</button></div>`, `
.wz{display:grid;gap:12px}
.st{display:flex;align-items:center;justify-content:center;gap:8px}
.st span{width:30px;height:30px;border-radius:50%;background:${t.sf};border:1.5px solid ${t.ln};color:${t.mu};font-size:12.5px;font-weight:800;display:grid;place-items:center}
.st span.on{background:${t.pr};color:${t.onpr};border-color:transparent}
.st i{width:26px;height:2px;border-radius:2px;background:${t.ln}}
.nx{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:52px;border-radius:${t.rad}px;background:${t.pr};color:${t.onpr};font-size:15px;font-weight:800;border:0;box-shadow:0 8px 18px ${t.a}44}`];

D["btn.spin"] = t => [`
<div class="g"><button class="ld"><i class="sp"></i>Procesando pago…</button><button class="ok">${ic("check", 17)}¡Pago recibido!</button></div>`, `
.g{display:grid;gap:10px}
button{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;border-radius:${t.rad}px;font-size:14.5px;font-weight:700;border:0;width:100%}
.ld{background:${t.sf};color:${t.mu};border:1px solid ${t.ln}}
.sp{width:17px;height:17px;border-radius:50%;border:2.5px solid ${t.mu};border-top-color:${t.a};animation:girar .9s linear infinite}
.ok{background:#16A34A;color:#fff;box-shadow:0 8px 18px #16A34A44}
@keyframes girar{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.sp{animation:none}}`];
