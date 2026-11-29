/* ───────── PLANTILLAS (lote «más») ───────── */

D["tpl.music"] = t => [`
<div class="s">
  <div class="hd"><b>Tu música</b><span class="b">${ic("bell", 18)}</span></div>
  <div class="se">${ic("search", 17)}Artistas, álbumes, listas</div>
  <div class="np"><div class="cv"></div><div class="col"><small>REPRODUCIENDO</small><b>Medianoche</b></div><span class="pp">${ic("play", 16)}</span></div>
  <small class="sec">Hecho para ti</small>
  <div class="l"><div class="r"><i></i><div class="col"><b>Playlist para enfocar</b><small>32 temas</small></div></div><div class="r"><i style="background:${mix(t.c1, t.c0, .6)}"></i><div class="col"><b>Descubrimientos</b><small>18 temas</small></div></div></div>
</div>`, `
${PHONE(t, t.bg)}
.hd{display:flex;justify-content:space-between;align-items:center;color:${t.tx}}.hd b{font-size:19px;letter-spacing:-.6px}
.b{width:36px;height:36px;border-radius:12px;background:${t.sf};display:grid;place-items:center;color:${t.mu}}
.se{display:flex;align-items:center;gap:9px;padding:11px 14px;border-radius:${t.pill};background:${t.sf};color:${t.mu};font-size:13px}
.np{display:flex;align-items:center;gap:12px;border-radius:${t.rad}px;padding:10px;background:linear-gradient(120deg,${t.pr},${t.c1});color:${t.onpr}}
.cv{width:44px;height:44px;border-radius:12px;background:${t.onpr}2e;flex:none}
.np .col{flex:1}.np small{font-size:9px;font-weight:800;letter-spacing:1px;opacity:.8;display:block}
.np b{font-size:14px}.pp{width:36px;height:36px;border-radius:50%;background:${t.onpr}30;display:grid;place-items:center}
.sec{color:${t.mu};font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase}
.l{display:grid;gap:10px}.r{display:flex;gap:11px;align-items:center}
.r i{width:48px;height:48px;border-radius:12px;background:linear-gradient(135deg,${t.a},${t.c2});flex:none}
.r .col{flex:1;min-width:0}.r b{display:block;font-size:13.5px;color:${t.tx}}.r small{font-size:11px;color:${t.mu}}`];

D["tpl.notes"] = t => [`
<div class="s">
  <div class="hd"><div><small>Miércoles, 19 nov</small><b>Mis notas</b></div><span class="b">${ic("search", 18)}</span></div>
  <div class="gr"><div class="n on"><b>Ideas del taller</b><p>Cerámica, paletas cálidas, 3 ejercicios…</p><small>hace 2 min</small></div><div class="n"><b>Lista de compra</b><p>· Café de especialidad</p><small>ayer</small></div><div class="n"><b>Cita textual</b><p>«Menos, pero mejor»</p><small>lun</small></div></div>
  <button class="fab" aria-label="Nueva nota">${ic("plus", 20)}</button>
</div>`, `
${PHONE(t, t.bg)}
.hd{display:flex;justify-content:space-between;align-items:flex-start;color:${t.tx}}
.hd small{font-size:11px;color:${t.mu}}.hd b{display:block;font-size:21px;letter-spacing:-.7px;margin-top:2px}
.b{width:36px;height:36px;border-radius:12px;background:${t.sf};display:grid;place-items:center;color:${t.mu}}
.gr{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.n{background:${t.sf};border:1px solid ${t.ln};border-radius:16px;padding:12px;display:grid;gap:6px;min-height:96px;align-content:start}
.n b{font-size:13px;color:${t.tx}}
.n p{margin:0;font-size:11.5px;color:${t.mu};line-height:1.45}
.n small{font-size:10px;color:${t.mu}}
.n.on{background:${t.a}1a;border-color:${t.a}55}
.fab{position:relative;margin-top:auto;width:52px;height:52px;border-radius:50%;background:${t.pr};color:${t.onpr};border:0;display:grid;place-items:center;justify-self:end;box-shadow:0 10px 22px ${t.a}55}`];

D["tpl.market"] = t => [`
<div class="s">
  <div class="hd"><b>Mercado</b><span class="ln">${ic("cart", 18)}<i>2</i></span></div>
  <div class="se">${ic("search", 17)}Buscar cerca de ti</div>
  <div class="cats"><span class="on">Todo</span><span>Fruta</span><span>Pan</span><span>Flores</span></div>
  <div class="g"><div class="p"><i></i><b>Aguacates</b><span>$3.50/kg</span></div><div class="p"><i style="background:${mix(t.c1, t.c0, .55)}"></i><b>Pan de masa madre</b><span>$2.20</span></div></div>
</div>`, `
${PHONE(t, t.bg)}
.hd{display:flex;justify-content:space-between;align-items:center;color:${t.tx}}.hd b{font-size:19px;letter-spacing:-.6px}
.ln{position:relative;width:38px;height:38px;border-radius:12px;background:${t.sf};display:grid;place-items:center;color:${t.mu}}
.ln i{position:absolute;top:-5px;right:-5px;width:18px;height:18px;border-radius:50%;background:${t.a};color:${t.on};font-size:10px;font-weight:800;font-style:normal;display:grid;place-items:center}
.se{display:flex;align-items:center;gap:9px;padding:11px 14px;border-radius:${t.pill};background:${t.sf};color:${t.mu};font-size:13px}
.cats{display:flex;gap:7px}
.cats span{font-size:12px;font-weight:700;padding:8px 14px;border-radius:999px;background:${t.sf};color:${t.mu}}
.cats span.on{background:${t.pr};color:${t.onpr}}
.g{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.p{background:${t.sf};border:1px solid ${t.ln};border-radius:16px;padding:10px;display:grid;gap:3px}
.p i{height:64px;border-radius:12px;background:linear-gradient(135deg,${t.a},${mix(t.a, t.c0, .5)})}
.p b{font-size:12.5px;color:${t.tx}}.p span{font-size:11.5px;font-weight:800;color:${t.a}}`];

D["tpl.bank"] = t => [`
<div class="s">
  <div class="hd"><span class="b">${ic("back", 18)}</span><b>Mis cuentas</b><span class="b">${ic("dots", 18)}</span></div>
  <div class="bl"><small>SALDO TOTAL</small><b>$12,840.20</b><div class="ac"><span>${ic("arrowUp", 14)} Ingresar</span><span>${ic("swap", 14)} Enviar</span></div></div>
  <small class="sec">Movimientos</small>
  <div class="l"><div class="r"><span class="ic">${ic("bag", 15)}</span><div class="col"><b>Cafetería Nube</b><small>Hoy · 09:12</small></div><em>-$4.50</em></div><div class="r"><span class="ic in">${ic("arrowDown", 15)}</span><div class="col"><b>Nómina</b><small>ayer</small></div><em class="pos">+$1,850</em></div></div>
</div>`, `
${PHONE(t, t.bg)}
.hd{display:flex;justify-content:space-between;align-items:center;color:${t.tx}}.hd b{font-size:15px}
.b{width:36px;height:36px;border-radius:12px;background:${t.sf};display:grid;place-items:center;color:${t.mu}}
.bl{border-radius:20px;padding:16px;background:linear-gradient(140deg,${t.pr},${mix(t.pr, "#000000", .3)});color:${t.onpr}}
.bl small{font-size:9.5px;font-weight:800;letter-spacing:1.2px;opacity:.8}
.bl b{display:block;font-size:30px;letter-spacing:-1px;margin:6px 0 14px}
.ac{display:flex;gap:9px}
.ac span{display:inline-flex;align-items:center;gap:6px;background:${t.onpr}28;font-size:12px;font-weight:700;padding:9px 15px;border-radius:999px}
.sec{color:${t.mu};font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase}
.l{display:grid;gap:4px;background:${t.sf};border:1px solid ${t.ln};border-radius:18px;padding:6px 12px}
.r{display:flex;align-items:center;gap:11px;padding:9px 0;border-bottom:1px solid ${t.ln}}
.r:last-child{border:0}
.ic{width:36px;height:36px;border-radius:12px;background:${t.a}1f;color:${t.a};display:grid;place-items:center;flex:none}
.ic.in{background:#16A34A22;color:#16A34A}
.r .col{flex:1;min-width:0}.r b{display:block;font-size:13px;color:${t.tx}}.r small{font-size:10.5px;color:${t.mu}}
.r em{font-style:normal;font-weight:800;font-size:13px;color:${t.tx}}
.r em.pos{color:#16A34A}`];

D["tpl.chat"] = t => [`
<div class="s">
  <div class="hd"><span class="b">${ic("back", 18)}</span><span class="av">M</span><div class="col"><b>Marta</b><small>en línea</small></div><span class="b">${ic("phone", 18)}</span></div>
  <p class="b ai">¿A qué hora pasamos el diseño a producción?</p>
  <p class="b us">Después de la review de las 4</p>
  <div class="in">${ic("clip", 17)}<span>Mensaje…</span><span class="s">${ic("send", 15)}</span></div>
</div>`, `
${PHONE(t, t.bg)}
.hd{display:flex;align-items:center;gap:10px;color:${t.tx}}
.b{width:34px;height:34px;border-radius:12px;background:${t.sf};display:grid;place-items:center;color:${t.mu}}
.hd .av{width:38px;height:38px;border-radius:50%;background:${t.pr};color:${t.onpr};font-weight:800;font-size:14px;display:grid;place-items:center}
.hd .col{flex:1}.hd b{display:block;font-size:14px}.hd small{font-size:10.5px;color:#22C55E}
.b{max-width:80%;padding:10px 14px;font-size:13.5px;border-radius:16px}
.hd+.b.ai{background:${t.sf};color:${t.tx};border-radius:16px 16px 16px 4px;align-self:flex-start}
.b.us{background:${t.pr};color:${t.onpr};border-radius:16px 16px 4px 16px;align-self:flex-end}
.in{margin-top:auto;display:flex;align-items:center;gap:8px;background:${t.sf};border-radius:999px;padding:6px 6px 6px 14px;color:${t.mu};font-size:13px}
.in span:first-of-type{flex:1}
.in .s{width:38px;height:38px;border-radius:50%;background:${t.pr};color:${t.onpr};display:grid;place-items:center;flex:none}`];

D["tpl.gallery"] = t => [`
<div class="s">
  <div class="hd"><b>Galería</b><span class="b">${ic("grid", 18)}</span></div>
  <div class="tags"><span class="on">Todos</span><span>Interiores</span><span>Estudio</span></div>
  <div class="gr"><i></i><i style="background:${mix(t.c1, t.c0, .5)}"></i><i style="background:${mix(t.c2, t.c0, .5)}"></i><i style="background:${mix(t.a, t.c0, .4)}"></i><i style="background:${mix(t.c1, t.c0, .7)}"></i><i style="background:${mix(t.c2, t.c0, .72)}"></i></div>
</div>`, `
${PHONE(t, t.bg)}
.hd{display:flex;justify-content:space-between;align-items:center;color:${t.tx}}.hd b{font-size:19px;letter-spacing:-.6px}
.b{width:36px;height:36px;border-radius:12px;background:${t.sf};display:grid;place-items:center;color:${t.mu}}
.tags{display:flex;gap:7px}
.tags span{font-size:12px;font-weight:700;padding:8px 14px;border-radius:999px;background:${t.sf};color:${t.mu}}
.tags span.on{background:${t.pr};color:${t.onpr}}
.gr{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.gr i{height:92px;border-radius:14px;background:linear-gradient(135deg,${t.a},${mix(t.a, t.c0, .4)})}`];

D["tpl.board"] = t => [`
<div class="s">
  <div class="hd"><div><small>PANEL</small><b>Resumen del día</b></div><span class="b">${ic("calendar", 18)}</span></div>
  <div class="kpis"><div class="k"><b>$8,420</b><small>Ventas</small></div><div class="k on"><b>124</b><small>Pedidos</small></div><div class="k"><b>4.8</b><small>Valoración</small></div></div>
  <div class="chart">${[34, 58, 42, 76, 60, 90].map((h, i) => `<i style="height:${h}%${i === 5 ? `;background:${t.a}` : ""}"></i>`).join("")}</div>
  <small class="sec">Tareas de hoy</small>
  <div class="t"><span class="ck">${ic("check", 12)}</span>Revisar stock del café<small>hecho</small></div>
</div>`, `
${PHONE(t, t.bg)}
.hd{display:flex;justify-content:space-between;align-items:center;color:${t.tx}}
.hd small{font-size:9.5px;font-weight:800;letter-spacing:1.2px;color:${t.mu}}
.hd b{display:block;font-size:18px;letter-spacing:-.5px;margin-top:2px}
.b{width:36px;height:36px;border-radius:12px;background:${t.sf};display:grid;place-items:center;color:${t.mu}}
.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.k{background:${t.sf};border:1px solid ${t.ln};border-radius:14px;padding:10px 8px;text-align:center}
.k b{display:block;font-size:15px;color:${t.tx};letter-spacing:-.4px}
.k small{font-size:9.5px;color:${t.mu};font-weight:700}
.k.on{background:${t.pr};border-color:transparent;color:${t.onpr}}.k.on small{color:${t.onpr};opacity:.8}
.chart{display:flex;align-items:flex-end;gap:9px;height:84px;background:${t.sf};border:1px solid ${t.ln};border-radius:16px;padding:12px}
.chart i{flex:1;border-radius:8px 8px 3px 3px;background:${t.a}33}
.sec{color:${t.mu};font-size:10px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase}
.t{display:flex;align-items:center;gap:9px;background:${t.sf};border:1px solid ${t.ln};border-radius:14px;padding:11px 13px;font-size:12.5px;color:${t.tx}}
.ck{width:20px;height:20px;border-radius:50%;background:#16A34A;color:#fff;display:grid;place-items:center;flex:none}
.t small{margin-left:auto;font-size:10.5px;color:${t.mu}}`];

D["tpl.booking"] = t => [`
<div class="s">
  <div class="hd"><span class="b">${ic("back", 18)}</span><b>Reservar mesa</b></div>
  <div class="days"><span class="d">L<small>17</small></span><span class="d on">M<small>18</small></span><span class="d">X<small>19</small></span><span class="d">J<small>20</small></span></div>
  <div class="hrs"><span>13:00</span><span class="on">14:30</span><span>16:00</span><span>21:00</span></div>
  <div class="pax"><b>2 personas</b><span>${ic("minus", 15)}</span><em>2</em><span>${ic("plus", 15)}</span></div>
  <button class="cta">Confirmar reserva</button>
</div>`, `
${PHONE(t, t.bg)}
.hd{display:flex;align-items:center;gap:10px;color:${t.tx}}.hd b{font-size:16px}
.b{width:36px;height:36px;border-radius:12px;background:${t.sf};display:grid;place-items:center;color:${t.mu}}
.days{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.d{background:${t.sf};border:1px solid ${t.ln};border-radius:14px;padding:10px 4px;text-align:center;color:${t.mu};font-weight:800;font-size:11px;display:grid;gap:3px}
.d small{font-size:15px;color:${t.tx}}
.d.on{background:${t.pr};border-color:transparent;color:${t.onpr}}.d.on small{color:${t.onpr}}
.hrs{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.hrs span{text-align:center;background:${t.sf};border:1px solid ${t.ln};border-radius:12px;padding:10px 2px;font-size:11.5px;font-weight:700;color:${t.mu}}
.hrs span.on{background:${t.a}1f;border-color:${t.a}66;color:${t.a}}
.pax{display:flex;align-items:center;justify-content:space-between;background:${t.sf};border:1px solid ${t.ln};border-radius:16px;padding:10px 14px}
.pax b{font-size:13.5px;color:${t.tx}}
.pax span{width:34px;height:34px;border-radius:50%;background:${t.c0};border:1px solid ${t.ln};color:${t.mu};display:grid;place-items:center}
.pax em{font-style:normal;font-weight:800;font-size:14px;color:${t.tx};padding:0 6px}
.cta{min-height:50px;border-radius:${t.rad}px;background:${t.pr};color:${t.onpr};font-weight:800;font-size:15px;border:0;box-shadow:0 10px 22px ${t.a}44}`];

D["tpl.news"] = t => [`
<div class="s">
  <div class="hd"><div><small>MARTES · 19 NOV</small><b>El Diario</b></div><span class="b">${ic("search", 18)}</span></div>
  <div class="feat"><div class="im"></div><b>La ciudad que se rediseña a pie de calle</b><small>Urbanismo · 6 min</small></div>
  <div class="l"><div class="r"><div class="col"><b>Diez estudios que miran al sur</b><small>Cultura · 4 min</small></div><i></i></div><div class="r"><div class="col"><b>El renacer de la tipografía local</b><small>Diseño · 5 min</small></div><i style="background:${mix(t.c2, t.c0, .55)}"></i></div></div>
</div>`, `
${PHONE(t, t.bg)}
.hd{display:flex;justify-content:space-between;align-items:flex-start;color:${t.tx}}
.hd small{font-size:9.5px;font-weight:800;letter-spacing:1.4px;color:${t.mu}}
.hd b{display:block;font-size:20px;letter-spacing:-.6px;margin-top:3px}
.b{width:36px;height:36px;border-radius:12px;background:${t.sf};display:grid;place-items:center;color:${t.mu}}
.feat{display:grid;gap:8px}
.feat .im{height:110px;border-radius:16px;background:linear-gradient(135deg,${t.a},${mix(t.a, t.c0, .45)})}
.feat b{font-size:16.5px;line-height:1.25;color:${t.tx};letter-spacing:-.4px}
.feat small{font-size:10.5px;color:${t.mu};font-weight:700}
.l{display:grid;gap:11px}
.r{display:flex;gap:11px;align-items:center}
.r .col{flex:1;min-width:0}.r b{display:block;font-size:13px;line-height:1.3;color:${t.tx}}
.r small{font-size:10.5px;color:${t.mu}}
.r i{width:52px;height:52px;border-radius:12px;background:linear-gradient(135deg,${t.c1},${mix(t.c1, t.c0, .5)});flex:none}`];

D["tpl.fit"] = t => [`
<div class="s">
  <div class="hd"><div><small>SEMANA 24</small><b>Entrenamiento</b></div><span class="b">${ic("heart", 18)}</span></div>
  <div class="ring"><svg viewBox="0 0 84 84" width="86" height="86"><circle cx="42" cy="42" r="36" fill="none" stroke="${t.sf}" stroke-width="9"/><circle cx="42" cy="42" r="36" fill="none" stroke="${t.a}" stroke-width="9" stroke-linecap="round" stroke-dasharray="226" stroke-dashoffset="68" transform="rotate(-90 42 42)"/></svg><div class="col"><b>70%</b><small>objetivo semanal</small></div></div>
  <div class="l"><div class="r"><span class="ic">${ic("flame", 16)}</span><div class="col"><b>Fuerza · pierna</b><small>45 min · ayer</small></div><em class="ok">✓</em></div><div class="r"><span class="ic">${ic("clock", 16)}</span><div class="col"><b>Cardio suave</b><small>hoy · 30 min</small></div><em class="nx">›</em></div></div>
</div>`, `
${PHONE(t, t.bg)}
.hd{display:flex;justify-content:space-between;align-items:center;color:${t.tx}}
.hd small{font-size:9.5px;font-weight:800;letter-spacing:1.2px;color:${t.mu}}
.hd b{display:block;font-size:18px;letter-spacing:-.5px;margin-top:2px}
.b{width:36px;height:36px;border-radius:12px;background:${t.sf};display:grid;place-items:center;color:${t.mu}}
.ring{display:flex;align-items:center;gap:16px;background:${t.sf};border:1px solid ${t.ln};border-radius:20px;padding:14px}
.ring .col b{font-size:24px;color:${t.tx};letter-spacing:-.8px;display:block}
.ring .col small{font-size:11px;color:${t.mu}}
.l{display:grid;gap:8px}
.r{display:flex;align-items:center;gap:11px;background:${t.sf};border:1px solid ${t.ln};border-radius:16px;padding:11px 13px}
.ic{width:38px;height:38px;border-radius:12px;background:${t.a}1f;color:${t.a};display:grid;place-items:center;flex:none}
.r .col{flex:1;min-width:0}.r b{display:block;font-size:13px;color:${t.tx}}.r small{font-size:10.5px;color:${t.mu}}
.r em{font-style:normal;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-weight:800}
.ok{background:#16A34A22;color:#16A34A}.nx{background:${t.sf};color:${t.mu};border:1px solid ${t.ln}}`];

/* ───────── FORMULARIOS (lote «más») ───────── */

D["form.signup"] = t => [`
<form class="f" onsubmit="return false"><h3>Crea tu cuenta</h3>
<div class="sos"><button>${ic("mail", 15)}Continúa con Google</button><button>${ic("users", 15)}Apple</button></div>
<i class="or">o con tu correo</i>
<label><span>Nombre</span><div class="in">${ic("user", 16)}<i>Lucía Vega</i></div></label>
<label><span>Correo</span><div class="in">${ic("mail", 16)}<i>lucia@correo.com</i></div></label>
<button class="cta">Crear cuenta</button><small>Al continuar aceptas las condiciones.</small></form>`, `
.f{background:${t.c0};border-radius:${t.rad}px;padding:18px;display:grid;gap:11px;box-shadow:0 10px 26px rgba(20,22,27,.08);border:1px solid ${t.ln}}
h3{margin:0;font-size:19px;color:${t.tx};text-align:center}
.sos{display:grid;grid-template-columns:1fr 1fr;gap:9px}
.sos button{display:flex;align-items:center;justify-content:center;gap:7px;min-height:46px;border-radius:12px;background:${t.sf};border:1px solid ${t.ln};color:${t.tx};font-size:12.5px;font-weight:700}
.or{text-align:center;font-size:11.5px;color:${t.mu};font-style:normal}
label{display:grid;gap:6px}label span{font-size:12px;font-weight:700;color:${t.mu}}
.in{display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:12px;background:${t.sf};border:1.5px solid ${t.ln}}.in i{flex:1;font-style:normal;font-size:14px;color:${t.tx}}
.in svg{color:${t.mu}}
.cta{min-height:50px;border-radius:12px;background:${t.pr};color:${t.onpr};font-weight:800;font-size:15px;border:0}
small{text-align:center;font-size:11px;color:${t.mu}}`];

D["form.checkout"] = t => [`
<form class="f" onsubmit="return false"><h3>Finalizar compra</h3>
<div class="sum"><span>Subtotal</span><b>$22.30</b><span>Envío</span><b>$2.50</b><em>Total</em><b class="tt">$24.80</b></div>
<label><span>Tarjeta</span><div class="in">${ic("card", 16)}<i>4929 1234 5678 9012</i></div></label>
<div class="row"><label><span>Expira</span><div class="in"><i>12/28</i></div></label><label><span>CVC</span><div class="in"><i>123</i></div></label></div>
<button class="cta">${ic("lock", 15)}Pagar $24.80</button></form>`, `
.f{background:${t.c0};border-radius:${t.rad}px;padding:18px;display:grid;gap:12px;box-shadow:0 10px 26px rgba(20,22,27,.08);border:1px solid ${t.ln}}
h3{margin:0;font-size:18px;color:${t.tx}}
.sum{display:grid;grid-template-columns:1fr auto;gap:6px 10px;background:${t.sf};border-radius:14px;padding:13px 15px;font-size:13px;color:${t.mu}}
.sum b{text-align:right;color:${t.tx};font-weight:700}
.sum em{font-weight:800;color:${t.tx};font-style:normal;align-self:center}
.tt{color:${t.a}!important;font-size:15px}
label{display:grid;gap:6px}label span{font-size:12px;font-weight:700;color:${t.mu}}
.in{display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:12px;background:${t.sf};border:1.5px solid ${t.ln}}
.in i{flex:1;font-style:normal;font-size:14px;color:${t.tx}}
.row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.cta{display:flex;align-items:center;justify-content:center;gap:9px;min-height:52px;border-radius:12px;background:${t.pr};color:${t.onpr};font-weight:800;font-size:15px;border:0}`];

D["form.comment"] = t => [`
<form class="f" onsubmit="return false"><div class="hd"><span class="av">LV</span><i>Como <b>Lucía Vega</b></i></div>
<div class="in"><i>¿Qué te pareció el taller? Comparte tu experiencia…</i></div>
<div class="ft"><span class="at">${ic("image", 16)} Foto</span><span class="at">${ic("face", 16)} Ánimo</span><button>Publicar</button></div></form>`, `
.f{background:${t.c0};border-radius:${t.rad}px;padding:14px;display:grid;gap:11px;border:1px solid ${t.ln};box-shadow:0 8px 22px rgba(20,22,27,.07)}
.hd{display:flex;align-items:center;gap:9px;font-size:12.5px;color:${t.mu};font-style:normal}
.hd i b{color:${t.tx}}
.av{width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,${t.a},${t.c1});color:${t.on};font-size:12px;font-weight:800;display:grid;place-items:center}
.in{min-height:76px;background:${t.sf};border:1.5px solid ${t.ln};border-radius:14px;padding:12px 14px}
.in i{font-style:normal;font-size:13.5px;color:${t.mu}}
.ft{display:flex;align-items:center;gap:8px}
.at{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:${t.a}}
.ft button{margin-left:auto;min-height:42px;padding:10px 20px;border-radius:999px;background:${t.pr};color:${t.onpr};font-weight:800;font-size:13px;border:0}`];

D["form.edit"] = t => [`
<form class="f" onsubmit="return false"><div class="ph"><span class="av">LV</span><span class="pen">${ic("edit", 12)}</span></div>
<label><span>Nombre</span><div class="in"><i>Lucía Vega</i></div></label>
<label><span>Bio</span><div class="in tall"><i>Diseñadora en Forja. Café y cerámica.</i></div></label>
<div class="bt"><button class="c">Cancelar</button><button class="s">Guardar</button></div></form>`, `
.f{background:${t.c0};border-radius:${t.rad}px;padding:16px;display:grid;gap:12px;border:1px solid ${t.ln}}
.ph{position:relative;width:74px;margin:0 auto}
.av{width:74px;height:74px;border-radius:50%;background:linear-gradient(135deg,${t.a},${t.c1});color:${t.on};font-size:22px;font-weight:800;display:grid;place-items:center}
.pen{position:absolute;right:0;bottom:2px;width:28px;height:28px;border-radius:50%;background:${t.pr};color:${t.onpr};display:grid;place-items:center;border:2.5px solid ${t.c0}}
label{display:grid;gap:6px}label span{font-size:12px;font-weight:700;color:${t.mu}}
.in{padding:12px 14px;border-radius:12px;background:${t.sf};border:1.5px solid ${t.ln}}
.in i{font-style:normal;font-size:14px;color:${t.tx}}
.in.tall{min-height:64px}
.bt{display:grid;grid-template-columns:1fr 1fr;gap:10px}
button{min-height:46px;border-radius:12px;font-weight:800;font-size:14px;border:0}
.c{background:${t.sf};color:${t.mu};border:1px solid ${t.ln}}
.s{background:${t.pr};color:${t.onpr}}`];

D["form.wizard"] = t => [`
<form class="f" onsubmit="return false"><div class="st"><span class="on">1</span><i></i><span>2</span><i></i><span>3</span></div>
<h3>Tu espacio de trabajo</h3>
<label><span>¿Cómo se llama tu estudio?</span><div class="in"><i>Estudio Norte</i></div></label>
<div class="ch"><span class="on">Diseño</span><span>Fotografía</span><span>Ilustración</span></div>
<div class="bt"><button class="c">Atrás</button><button class="s">Continuar</button></div></form>`, `
.f{background:${t.c0};border-radius:${t.rad}px;padding:18px;display:grid;gap:12px;border:1px solid ${t.ln};box-shadow:0 10px 26px rgba(20,22,27,.08)}
.st{display:flex;align-items:center;justify-content:center;gap:7px}
.st span{width:30px;height:30px;border-radius:50%;background:${t.sf};border:1.5px solid ${t.ln};color:${t.mu};font-size:12.5px;font-weight:800;display:grid;place-items:center}
.st span.on{background:${t.pr};color:${t.onpr};border-color:transparent}
.st i{width:22px;height:2px;background:${t.ln}}
h3{margin:0;font-size:18px;color:${t.tx};text-align:center}
label{display:grid;gap:6px}label span{font-size:12px;font-weight:700;color:${t.mu}}
.in{padding:12px 14px;border-radius:12px;background:${t.sf};border:1.5px solid ${t.ln}}
.in i{font-style:normal;font-size:14px;color:${t.tx}}
.ch{display:flex;gap:8px;flex-wrap:wrap}
.ch span{font-size:12px;font-weight:700;padding:8px 15px;border-radius:999px;background:${t.sf};color:${t.mu};border:1px solid ${t.ln}}
.ch span.on{background:${t.a}1c;color:${t.a};border-color:${t.a}66}
.bt{display:grid;grid-template-columns:1fr 1.5fr;gap:10px}
button{min-height:48px;border-radius:12px;font-weight:800;font-size:14px;border:0}
.c{background:${t.sf};color:${t.mu};border:1px solid ${t.ln}}
.s{background:${t.pr};color:${t.onpr}}`];

D["form.upload"] = t => [`
<div class="u"><span class="ic">${ic("upload", 22)}</span><b>Suelta tus archivos aquí</b><small>PNG, JPG o SVG · hasta 10 MB</small><button>Elegir archivos</button></div>
<div class="f"><span class="ic ok">${ic("check", 15)}</span><div class="col"><b>logotipo.svg</b><small>18 KB · subido</small></div><em>100%</em></div>`, `
.u{display:grid;justify-items:center;gap:7px;background:${t.sf};border:2px dashed ${t.a}77;border-radius:${t.rad}px;padding:22px 16px;text-align:center}
.ic{width:50px;height:50px;border-radius:16px;background:${t.a}1c;color:${t.a};display:grid;place-items:center}
.u b{font-size:14.5px;color:${t.tx}}
.u small{font-size:11.5px;color:${t.mu}}
.u button{margin-top:6px;min-height:44px;padding:10px 22px;border-radius:999px;background:${t.pr};color:${t.onpr};font-weight:800;font-size:13.5px;border:0}
.f{display:flex;align-items:center;gap:11px;background:${t.c0};border:1px solid ${t.ln};border-radius:14px;padding:11px 14px;margin-top:10px}
.ic.ok{width:34px;height:34px;border-radius:11px;background:#16A34A1c;color:#16A34A}
.f .col{flex:1;min-width:0}.f b{display:block;font-size:13px;color:${t.tx}}.f small{font-size:11px;color:${t.mu}}
.f em{font-style:normal;font-size:11.5px;font-weight:800;color:#16A34A}`];

D["form.contact"] = t => [`
<form class="f" onsubmit="return false"><h3>Escríbenos</h3>
<label><span>Asunto</span><div class="sel"><i>Pedido #4821</i>${ic("chevD", 15)}</div></label>
<label><span>Mensaje</span><div class="in tall"><i>Hola, quiero cambiar la dirección de entrega…</i></div></label>
<button class="cta">${ic("send", 15)}Enviar mensaje</button></form>`, `
.f{background:${t.c0};border-radius:${t.rad}px;padding:18px;display:grid;gap:12px;border:1px solid ${t.ln};box-shadow:0 10px 26px rgba(20,22,27,.08)}
h3{margin:0;font-size:18px;color:${t.tx}}
label{display:grid;gap:6px}label span{font-size:12px;font-weight:700;color:${t.mu}}
.sel{display:flex;align-items:center;gap:8px;justify-content:space-between;padding:12px 14px;border-radius:12px;background:${t.sf};border:1.5px solid ${t.ln}}
.sel i{font-style:normal;font-size:14px;color:${t.tx}}
.in{padding:12px 14px;border-radius:12px;background:${t.sf};border:1.5px solid ${t.ln}}
.in.tall{min-height:84px}
.in i{font-style:normal;font-size:13.5px;color:${t.mu}}
.cta{display:flex;align-items:center;justify-content:center;gap:9px;min-height:50px;border-radius:12px;background:${t.pr};color:${t.onpr};font-weight:800;font-size:15px;border:0}`];

D["form.newsletter"] = t => [`
<div class="n"><b>Recibe las recetas de la semana</b><p>Una carta breve, cada viernes. Sin spam.</p>
<div class="in">${ic("mail", 17)}<i>tu@correo.com</i><button>Suscribirme</button></div>
<small>1,240 suscriptores · cancela cuando quieras</small></div>`, `
.n{background:linear-gradient(160deg,${mix(t.c0, t.a, .14)},${t.c0});border-radius:${t.rad}px;padding:20px;border:1px solid ${t.ln};display:grid;gap:9px}
.n b{font-size:18px;color:${t.tx};letter-spacing:-.4px;line-height:1.25}
.n p{margin:0;font-size:13px;color:${t.mu}}
.in{display:flex;align-items:center;gap:8px;background:${t.c0};border:1.5px solid ${t.ln};border-radius:999px;padding:5px 5px 5px 14px;margin-top:6px}
.in i{flex:1;font-style:normal;font-size:13px;color:${t.mu};min-width:0}
.in svg{color:${t.a}}
.in button{min-height:42px;padding:10px 18px;border-radius:999px;background:${t.pr};color:${t.onpr};font-weight:800;font-size:13px;border:0;flex:none}
.n small{font-size:10.5px;color:${t.mu}}`];

D["form.filter"] = t => [`
<div class="f"><div class="hd"><b>Filtros</b><small>Limpiar</small></div>
<label><span>Precio máximo</span><div class="rng"><i style="width:62%"></i></div><em>hasta $60</em></label>
<small class="sec">Categoría</small>
<div class="ch"><span class="on">Café</span><span>Pastelería</span><span>Té</span></div>
<small class="sec">Valoración</small>
<div class="ch"><span class="on">★ 4+</span><span>★ 3+</span></div>
<button class="cta">Ver 42 resultados</button></div>`, `
.f{background:${t.c0};border-radius:${t.rad}px;padding:16px;display:grid;gap:12px;border:1px solid ${t.ln};box-shadow:0 10px 26px rgba(20,22,27,.08)}
.hd{display:flex;justify-content:space-between;align-items:center}
.hd b{font-size:17px;color:${t.tx}}
.hd small{font-size:12.5px;font-weight:700;color:${t.a}}
label{display:grid;gap:7px}label span{font-size:12px;font-weight:700;color:${t.mu}}
.rng{height:6px;border-radius:4px;background:${t.sf};position:relative}
.rng i{position:absolute;left:0;top:0;height:100%;border-radius:4px;background:${t.a}}
.rng::after{content:"";position:absolute;left:62%;top:50%;width:20px;height:20px;border-radius:50%;background:${t.c0};border:3px solid ${t.a};transform:translate(-50%,-50%)}
label em{font-style:normal;font-size:12px;font-weight:800;color:${t.tx}}
.sec{font-size:10.5px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:${t.mu};margin-top:2px}
.ch{display:flex;gap:8px;flex-wrap:wrap}
.ch span{font-size:12.5px;font-weight:700;padding:9px 16px;border-radius:999px;background:${t.sf};color:${t.mu};border:1px solid ${t.ln}}
.ch span.on{background:${t.a}1c;color:${t.a};border-color:${t.a}66}
.cta{min-height:50px;border-radius:${t.rad}px;background:${t.pr};color:${t.onpr};font-weight:800;font-size:15px;border:0}`];

D["form.settings"] = t => [`
<div class="f"><div class="r"><div class="col"><b>Notificaciones push</b><small>Pedidos, mensajes y avisos</small></div><span class="sw on"><i></i></span></div>
<div class="r"><div class="col"><b>Resumen semanal</b><small>Cada lunes en tu correo</small></div><span class="sw on"><i></i></span></div>
<div class="r"><div class="col"><b>Modo ahorro</b><small>Menos datos al navegar</small></div><span class="sw"><i></i></span></div></div>`, `
.f{background:${t.c0};border-radius:${t.rad}px;padding:4px 14px;border:1px solid ${t.ln};box-shadow:0 8px 22px rgba(20,22,27,.07)}
.r{display:flex;align-items:center;gap:12px;padding:13px 0;border-bottom:1px solid ${t.ln}}
.r:last-child{border:0}
.col{flex:1;min-width:0}
.col b{display:block;font-size:14px;color:${t.tx}}
.col small{font-size:11.5px;color:${t.mu}}
.sw{width:46px;height:27px;border-radius:14px;background:${t.ln};position:relative;flex:none}
.sw i{position:absolute;top:3px;left:3px;width:21px;height:21px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3)}
.sw.on{background:${t.a}}
.sw.on i{left:22px}`];

/* ───────── ENTRADAS (lote «más») ───────── */

D["input.pin"] = t => [`
<div class="p"><b>Código de verificación</b><small>Enviamos un código a tu móvil</small>
<div class="bx"><span>4</span><span>8</span><span class="cur">2</span><span>·</span></div>
<small class="re">Reenviar código (0:42)</small></div>`, `
.p{display:grid;gap:10px;justify-items:center}
.p b{font-size:16.5px;color:${t.tx}}
.p small{font-size:12.5px;color:${t.mu}}
.bx{display:flex;gap:10px;margin:8px 0}
.bx span{width:52px;height:60px;border-radius:14px;background:${t.c0};border:1.5px solid ${t.ln};display:grid;place-items:center;font-size:23px;font-weight:800;color:${t.tx}}
.bx span.cur{border-color:${t.a};box-shadow:0 0 0 3px ${t.a}22;color:${t.a}}
.re{font-size:12px;font-weight:700;color:${t.a}}`];

D["input.range"] = t => [`
<div class="r"><div class="hd"><span>Volumen</span><b>64%</b></div><div class="tr"><i style="width:64%"></i><u></u></div><div class="lb"><span>0</span><span>100</span></div></div>`, `
.r{background:${t.c0};border-radius:${t.rad}px;padding:16px;border:1px solid ${t.ln}}
.hd{display:flex;justify-content:space-between;font-size:13.5px;color:${t.mu};font-weight:600;margin-bottom:12px}
.hd b{color:${t.tx};font-weight:800}
.tr{height:7px;border-radius:4px;background:${t.sf};position:relative;border:1px solid ${t.ln}}
.tr i{position:absolute;left:0;top:0;height:100%;border-radius:4px;background:${t.a}}
.tr u{position:absolute;left:64%;top:50%;width:24px;height:24px;border-radius:50%;background:${t.c0};border:3px solid ${t.a};transform:translate(-50%,-50%);text-decoration:none}
.lb{display:flex;justify-content:space-between;font-size:10.5px;color:${t.mu};margin-top:9px;font-weight:700}`];

D["input.toggle"] = t => [`
<label class="tg"><span class="tx"><b>Tema automático</b><small>Sigue el modo de tu sistema</small></span><input type="checkbox" hidden checked><span class="sw"><i></i></span></label>`, `
.tg{display:flex;align-items:center;gap:12px;background:${t.c0};border:1px solid ${t.ln};border-radius:${t.rad}px;padding:14px 16px}
.tx{flex:1;min-width:0}
.tx b{display:block;font-size:14px;color:${t.tx}}
.tx small{font-size:11.5px;color:${t.mu}}
.sw{width:50px;height:29px;border-radius:15px;background:${t.a};position:relative;flex:none;display:block}
.sw i{position:absolute;top:3.5px;left:24px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3)}`];

D["input.tags"] = t => [`
<div class="t"><b>Etiquetas del proyecto</b><div class="ch"><span class="on">cáfe ${ic("close", 11)}</span><span class="on">branding ${ic("close", 11)}</span><span>web</span><span class="add">${ic("plus", 12)} Añadir</span></div></div>`, `
.t{display:grid;gap:10px}
.t b{font-size:14px;color:${t.tx}}
.ch{display:flex;gap:8px;flex-wrap:wrap}
.ch span{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:700;padding:9px 14px;border-radius:999px;background:${t.sf};color:${t.mu};border:1px solid ${t.ln}}
.ch span.on{background:${t.a}1a;color:${t.a};border-color:${t.a}55}
.ch .add{border-style:dashed;color:${t.tx};background:transparent}`];

D["input.amount"] = t => [`
<div class="a"><small>Cantidad a enviar</small><div class="v"><b>$1,250</b><span>.00 USD</span></div>
<div class="q"><span>$500</span><span class="on">$1,250</span><span>$2,000</span></div></div>`, `
.a{background:${t.c0};border:1px solid ${t.ln};border-radius:${t.rad}px;padding:16px;display:grid;gap:12px}
.a small{font-size:11.5px;font-weight:700;color:${t.mu}}
.v b{font-size:36px;letter-spacing:-1.5px;color:${t.tx}}
.v span{font-size:13px;color:${t.mu};font-weight:700}
.q{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.q span{text-align:center;background:${t.sf};border:1px solid ${t.ln};border-radius:11px;padding:10px 4px;font-size:12.5px;font-weight:800;color:${t.mu}}
.q span.on{background:${t.a}1c;border-color:${t.a}66;color:${t.a}}`];

D["input.slider"] = t => [`
<div class="s"><div class="marks"><i style="left:0"></i><i style="left:25%"></i><i style="left:50%;transform:translateX(-50%)"></i><i style="left:75%"></i><i style="right:0"></i></div>
<div class="knobs"><u class="a" style="left:14%"></u><u class="b" style="left:66%"></u></div><small>Entre $400 y $900</small></div>`, `
.s{position:relative;height:64px;background:${t.c0};border:1px solid ${t.ln};border-radius:${t.rad}px;padding:18px 16px}
.marks{position:absolute;left:16px;right:16px;top:30px;height:6px;border-radius:4px;background:${t.sf};border:1px solid ${t.ln}}
.marks i{position:absolute;top:50%;width:2px;height:12px;background:${t.mu};transform:translateY(-50%)}
.knobs u{position:absolute;top:33px;width:26px;height:26px;border-radius:50%;transform:translateX(-50%);text-decoration:none;box-shadow:0 3px 8px rgba(0,0,0,.25)}
.knobs .a{background:${t.a}}
.knobs .b{background:${t.tx}}
.s small{position:absolute;left:16px;bottom:8px;font-size:11.5px;font-weight:700;color:${t.a}}`];

D["input.date"] = t => [`
<div class="d"><div class="hd"><b>${ic("calendar", 15)} Noviembre</b><span>${ic("chevR", 15)}</span></div>
<div class="g">${["L","M","X","J","V","S","D"].map(l => `<em>${l}</em>`).join("")}${Array.from({length: 30}, (_, i) => `<span${i === 17 ? ' class="on"' : ""}${i === 24 ? ' class="sel"' : ""}>${i + 1}</span>`).join("")}</div></div>`, `
.d{background:${t.c0};border:1px solid ${t.ln};border-radius:${t.rad}px;padding:14px}
.hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.hd b{display:inline-flex;align-items:center;gap:8px;font-size:14px;color:${t.tx}}
.hd span{color:${t.mu};display:grid;place-items:center}
.g{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}
.g em{font-style:normal;text-align:center;font-size:9.5px;font-weight:800;color:${t.mu};padding:4px 0}
.g span{text-align:center;font-size:11.5px;font-weight:600;color:${t.tx};padding:7px 0;border-radius:9px}
.g span.on{background:${t.a}1c;color:${t.a};font-weight:800}
.g span.sel{background:${t.a};color:${t.on};font-weight:800}`];

D["input.rating"] = t => [`
<div class="r"><b>¿Cómo fue tu pedido?</b><div class="st">${[1,2,3,4].map(i => `<span class="on">${ic("star", 26)}</span>`).join("")}<span>${ic("star", 26)}</span></div><small>Toca una estrella para valorar</small></div>`, `
.r{background:${t.c0};border:1px solid ${t.ln};border-radius:${t.rad}px;padding:18px;display:grid;gap:10px;justify-items:center;text-align:center}
.r b{font-size:15.5px;color:${t.tx}}
.st{display:flex;gap:8px}
.st span{color:${t.ln};display:grid;place-items:center;padding:4px}
.st span.on{color:${t.a}}
.r small{font-size:11.5px;color:${t.mu}}`];

D["input.file"] = t => [`
<label class="fl"><span class="ic">${ic("clip", 18)}</span><span class="tx"><b>Adjuntar factura</b><small>PDF o imagen · máx. 5 MB</small></span><span class="go">${ic("upload", 16)}</span><input type="file" hidden></label>`, `
.fl{display:flex;align-items:center;gap:12px;background:${t.sf};border:1.5px dashed ${t.ln};border-radius:${t.rad}px;padding:13px 14px;cursor:pointer}
.ic{width:42px;height:42px;border-radius:13px;background:${t.a}1a;color:${t.a};display:grid;place-items:center;flex:none}
.tx{flex:1;min-width:0}
.tx b{display:block;font-size:13.5px;color:${t.tx}}
.tx small{font-size:11px;color:${t.mu}}
.go{width:40px;height:40px;border-radius:50%;background:${t.pr};color:${t.onpr};display:grid;place-items:center;flex:none}`];

D["input.dial"] = t => [`
<div class="d"><div class="disp"><small>IMPORTE</small><b>$24.50</b></div>
<div class="pad">${["1","2","3","4","5","6","7","8","9","·","0","⌫"].map(k => `<button${k === "⌫" ? ' class="del" aria-label="Borrar"' : ""}>${k}</button>`).join("")}</div></div>`, `
.d{background:${t.c0};border:1px solid ${t.ln};border-radius:${t.rad}px;padding:14px;display:grid;gap:12px}
.disp{text-align:center}
.disp small{font-size:9.5px;font-weight:800;letter-spacing:1.4px;color:${t.mu}}
.disp b{display:block;font-size:31px;letter-spacing:-1px;color:${t.tx}}
.pad{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
.pad button{min-height:46px;border-radius:13px;background:${t.sf};border:1px solid ${t.ln};color:${t.tx};font-size:17px;font-weight:700}
.pad .del{background:${t.a}1a;color:${t.a};border-color:${t.a}44;font-size:15px}`];
