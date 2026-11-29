/* ───────── DATOS (lote «más») ───────── */

D["data.spark"] = t => [`
<div class="c"><div class="tp"><span>Pedidos de la semana</span><b>348</b></div>
<svg viewBox="0 0 220 44" preserveAspectRatio="none"><path d="M0 34 22 30 44 36 66 22 88 26 110 16 132 20 154 10 176 14 198 6 220 8" fill="none" stroke="${t.a}" stroke-width="2.5" stroke-linecap="round" vector-effect="non-scaling-stroke"/><circle cx="220" cy="8" r="3.5" fill="${t.a}"/></svg>
<div class="lb"><span>lun</span><span>dom</span></div></div>`, `
.c{background:${t.c0};border-radius:${t.rad}px;padding:15px 15px 11px;border:1px solid ${t.ln};box-shadow:0 6px 18px rgba(20,22,27,.06)}
.tp{display:flex;justify-content:space-between;align-items:baseline;font-size:12.5px;color:${t.mu};margin-bottom:10px}
.tp b{font-size:22px;color:${t.tx};letter-spacing:-.7px}
.c svg{width:100%;height:44px;display:block}
.lb{display:flex;justify-content:space-between;font-size:10px;font-weight:700;color:${t.mu};margin-top:7px}`];

D["data.graph"] = t => [`
<div class="c"><div class="hd"><b>Equipo</b><small>4 conectados</small></div>
<svg viewBox="0 0 220 120" aria-hidden="true"><g stroke="${t.ln}" stroke-width="1.6"><line x1="110" y1="60" x2="46" y2="30"/><line x1="110" y1="60" x2="176" y2="34"/><line x1="110" y1="60" x2="58" y2="94"/><line x1="110" y1="60" x2="168" y2="92"/></g><circle cx="46" cy="30" r="17" fill="${t.c1}"/><circle cx="176" cy="34" r="17" fill="${t.c2}"/><circle cx="58" cy="94" r="17" fill="${mix(t.c1, t.c0, .5)}"/><circle cx="168" cy="92" r="17" fill="${mix(t.c2, t.c0, .5)}"/><circle cx="110" cy="60" r="24" fill="${t.a}"/><circle cx="110" cy="60" r="30" fill="none" stroke="${t.a}" stroke-width="1.6" opacity=".4"/></svg>
<div class="lg"><span><i style="background:${t.a}"></i>Tú</span><span><i style="background:${t.c1}"></i>Diseño</span><span><i style="background:${t.c2}"></i>Código</span></div></div>`, `
.c{background:${t.c0};border-radius:${t.rad}px;padding:15px;border:1px solid ${t.ln};box-shadow:0 6px 18px rgba(20,22,27,.06)}
.hd{display:flex;justify-content:space-between;align-items:baseline}
.hd b{font-size:14.5px;color:${t.tx}}
.hd small{font-size:11px;font-weight:700;color:${t.a}}
.c svg{width:100%;height:118px;display:block}
.lg{display:flex;gap:14px;margin-top:8px}
.lg span{display:inline-flex;align-items:center;gap:6px;font-size:11px;color:${t.mu};font-weight:700}
.lg i{width:9px;height:9px;border-radius:50%}`];

D["data.kpi"] = t => [`
<div class="c"><div class="k"><small>INGRESOS</small><b>$12,840</b><em class="up">${ic("arrowUp", 11)} 8.2%</em></div>
<div class="vs"><i></i><span>vs</span><i></i></div>
<div class="k"><small>MES ANTERIOR</small><b>$11,870</b><em class="mut">+8.2% desde octubre</em></div></div>`, `
.c{display:grid;gap:10px}
.k{background:${t.c0};border:1px solid ${t.ln};border-radius:${t.rad}px;padding:14px 16px;box-shadow:0 6px 18px rgba(20,22,27,.06)}
.k small{font-size:10px;font-weight:800;letter-spacing:1.2px;color:${t.mu}}
.k b{display:block;font-size:28px;letter-spacing:-1px;color:${t.tx};margin:5px 0 7px}
.k em{font-style:normal;display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:800;border-radius:999px;padding:4px 10px}
.up{color:#15803D;background:#DCFCE7}
.mut{color:${t.mu};background:${t.sf};border:1px solid ${t.ln}}
.vs{display:flex;align-items:center;gap:9px}
.vs i{flex:1;height:1px;background:${t.ln}}
.vs span{font-size:10px;font-weight:800;letter-spacing:1px;color:${t.mu}}`];

D["data.calendar"] = t => [`
<div class="c"><div class="hd"><b>Noviembre</b><span class="nav">${ic("chevR", 14)}</span></div>
<div class="g"><em>L</em><em>M</em><em>X</em><em>J</em><em>V</em><em>S</em><em>D</em>${Array.from({length: 30}, (_, i) => `<span${i === 17 ? ' class="sel"' : ""}${[6, 12, 24].includes(i) ? ' class="evt"' : ""}>${i + 1}</span>`).join("")}</div></div>`, `
.c{background:${t.c0};border-radius:${t.rad}px;padding:15px;border:1px solid ${t.ln};box-shadow:0 6px 18px rgba(20,22,27,.06)}
.hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.hd b{font-size:15px;color:${t.tx}}
.nav{color:${t.mu};display:grid;place-items:center}
.g{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}
.g em{font-style:normal;text-align:center;font-size:9.5px;font-weight:800;color:${t.mu};padding:4px 0}
.g span{text-align:center;font-size:11.5px;font-weight:600;color:${t.tx};padding:7px 0;border-radius:9px;position:relative}
.g span.sel{background:${t.a};color:${t.on};font-weight:800}
.g span.evt::after{content:"";position:absolute;left:50%;bottom:2px;width:4px;height:4px;border-radius:50%;background:${t.a};transform:translateX(-50%)}`];

D["data.clock"] = t => [`
<div class="c">${[["Madrid", "18:42", "+0"], ["Lisboa", "17:42", "−1"], ["Buenos Aires", "14:42", "−4"]].map(([c, h, z]) => `<div class="r"><div class="col"><b>${c}</b><small>GMT${z}</small></div><em>${h}</em></div>`).join("")}</div>`, `
.c{background:${t.c0};border-radius:${t.rad}px;padding:6px 16px;border:1px solid ${t.ln};box-shadow:0 6px 18px rgba(20,22,27,.06)}
.r{display:flex;align-items:center;padding:11px 0;border-bottom:1px solid ${t.ln}}
.r:last-child{border:0}
.col{flex:1;min-width:0}
.col b{display:block;font-size:13.5px;color:${t.tx}}
.col small{font-size:10.5px;color:${t.mu};font-weight:700}
.r em{font-style:normal;font-size:19px;font-weight:700;color:${t.a};letter-spacing:-.5px;font-variant-numeric:tabular-nums}`];

D["data.table"] = t => [`
<div class="c"><table><thead><tr><th>Producto</th><th>Ventas</th><th>Stock</th></tr></thead>
<tbody><tr><td>Blend casa</td><td><b>$1,240</b></td><td><span class="ok">42</span></td></tr><tr><td>Molino manual</td><td><b>$980</b></td><td><span class="warn">7</span></td></tr><tr><td>Prensa francesa</td><td><b>$430</b></td><td><span class="bad">0</span></td></tr></tbody></table></div>`, `
.c{background:${t.c0};border-radius:${t.rad}px;padding:8px 14px;border:1px solid ${t.ln};box-shadow:0 6px 18px rgba(20,22,27,.06)}
table{width:100%;border-collapse:collapse;font-size:12.5px}
th{text-align:left;font-size:10px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:${t.mu};padding:10px 0 7px;border-bottom:1px solid ${t.ln}}
td{padding:10px 0;border-bottom:1px solid ${t.ln};color:${t.mu}}
tr:last-child td{border:0}
td b{color:${t.tx};font-weight:700;font-variant-numeric:tabular-nums}
td:nth-child(2),th:nth-child(2){text-align:right}
td:last-child,th:last-child{text-align:right}
td span{font-weight:800;border-radius:7px;padding:3px 9px;font-size:11px}
.ok{color:#15803D;background:#DCFCE7}
.warn{color:#B45309;background:#FEF3C7}
.bad{color:#B91C1C;background:#FEE2E2}`];

D["data.meter"] = t => [`
<div class="c"><div class="hd"><b>Almacenamiento</b><small>64 de 128 GB</small></div>
<div class="seg"><i style="width:30%;background:${t.a}"></i><i style="width:16%;background:${t.c1}"></i><i style="width:4%;background:${t.c2}"></i></div>
<div class="lg"><span><i style="background:${t.a}"></i>Fotos · 30 GB</span><span><i style="background:${t.c1}"></i>Vídeo · 16 GB</span><span><i style="background:${t.c2}"></i>Docs · 4 GB</span><span><i style="background:${t.ln}"></i>Libre · 64 GB</span></div></div>`, `
.c{background:${t.c0};border-radius:${t.rad}px;padding:15px;border:1px solid ${t.ln};box-shadow:0 6px 18px rgba(20,22,27,.06)}
.hd{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:11px}
.hd b{font-size:14.5px;color:${t.tx}}
.hd small{font-size:11px;color:${t.mu};font-weight:700}
.seg{display:flex;height:12px;border-radius:7px;overflow:hidden;background:${t.sf};border:1px solid ${t.ln}}
.seg i{display:block;height:100%}
.lg{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:11px}
.lg span{display:inline-flex;align-items:center;gap:6px;font-size:10.5px;color:${t.mu};font-weight:700}
.lg i{width:9px;height:9px;border-radius:3px}`];

D["data.feed"] = t => [`
<div class="c">${[["ic","Nueva reserva confirmada","Mesa 4 · hoy 21:00","9:24"],["star","Valoración de 5 estrellas","«La mejor torrija del barrio»","8:51"],["cart","Pedido para llevar","2 blends y prensa francesa","8:12"]].map(([i, t2, s, h]) => `<div class="r"><span class="ic">${ic(i === "ic" ? "cart" : i, 15)}</span><div class="col"><b>${t2}</b><small>${s}</small></div><em>${h}</em></div>`).join("")}</div>`, `
.c{background:${t.c0};border-radius:${t.rad}px;padding:6px 14px;border:1px solid ${t.ln};box-shadow:0 6px 18px rgba(20,22,27,.06)}
.r{display:flex;align-items:center;gap:11px;padding:11px 0;border-bottom:1px solid ${t.ln}}
.r:last-child{border:0}
.ic{width:34px;height:34px;border-radius:11px;background:${t.a}1c;color:${t.a};display:grid;place-items:center;flex:none}
.col{flex:1;min-width:0}
.col b{display:block;font-size:12.5px;color:${t.tx}}
.col small{font-size:10.5px;color:${t.mu}}
.r em{font-style:normal;font-size:10px;font-weight:800;color:${t.mu};font-variant-numeric:tabular-nums}`];

D["data.map"] = t => [`
<div class="c"><div class="map"><i class="p1"></i><i class="p2"></i><i class="p3"></i><span class="me"></span></div>
<div class="hd"><b>4 talleres cerca</b><button>Ver mapa</button></div></div>`, `
.c{background:${t.c0};border-radius:${t.rad}px;padding:10px;border:1px solid ${t.ln};box-shadow:0 6px 18px rgba(20,22,27,.06)}
.map{position:relative;height:130px;border-radius:12px;background:${t.sf};overflow:hidden;background-image:linear-gradient(${t.ln} 1.5px,transparent 1.5px),linear-gradient(90deg,${t.ln} 1.5px,transparent 1.5px);background-size:26px 26px}
.map i{position:absolute;width:26px;height:26px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:${t.a};border:2.5px solid ${t.c0};box-shadow:0 4px 10px ${t.a}66}
.p1{left:22%;top:20%}.p2{left:58%;top:34%}.p3{left:38%;top:58%}
.me{position:absolute;left:76%;top:68%;width:14px;height:14px;border-radius:50%;background:${t.pr};border:3px solid ${t.c0}}
.hd{display:flex;justify-content:space-between;align-items:center;padding:10px 4px 2px}
.hd b{font-size:13.5px;color:${t.tx}}
.hd button{min-height:36px;padding:7px 15px;border-radius:999px;background:${t.a}1a;color:${t.a};font-weight:800;font-size:12px;border:0}`];

D["data.pie"] = t => [`
<div class="c"><svg viewBox="0 0 42 42" class="donut"><circle cx="21" cy="21" r="15.9" fill="none" stroke="${t.sf}" stroke-width="6"/><circle cx="21" cy="21" r="15.9" fill="none" stroke="${t.a}" stroke-width="6" stroke-dasharray="42 58" stroke-dashoffset="25" stroke-linecap="butt"/><circle cx="21" cy="21" r="15.9" fill="none" stroke="${t.c1}" stroke-width="6" stroke-dasharray="30 70" stroke-dashoffset="-17" stroke-linecap="butt"/></svg>
<div class="lg"><b>48 % café · 30 % pastelería · 22 % otros</b><span>Ventas por categoría · esta semana</span></div></div>`, `
.c{display:flex;align-items:center;gap:16px;background:${t.c0};border-radius:${t.rad}px;padding:15px;border:1px solid ${t.ln};box-shadow:0 6px 18px rgba(20,22,27,.06)}
.donut{width:86px;height:86px;flex:none;transform:rotate(0deg)}
.lg b{display:block;font-size:13px;line-height:1.45;color:${t.tx}}
.lg span{font-size:11px;color:${t.mu};display:block;margin-top:4px}`];

/* ───────── PALETAS (lote «más») ───────── */

D["pal.swatch"] = t => {
  const r = roles(t);
  return [`
<div class="p"><div class="big"><b>${t.c[0]}</b><small>Color principal</small></div>
<div class="rest">${t.c.slice(1).map(c => `<div class="sw" style="background:${c}"><span>${c}</span></div>`).join("")}</div></div>`, `
.p{display:grid;gap:9px}
.big{background:${t.c[0]};border-radius:${t.rad}px;padding:18px;color:${inkOn(t.c[0])};display:grid;gap:3px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}
.big b{font-size:17px;font-weight:800;letter-spacing:.3px}
.big small{font-size:11px;opacity:.8}
.rest{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.sw{height:44px;border-radius:11px;display:grid;align-items:end;padding:5px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}
.sw span{font-size:8.5px;font-weight:700;color:${inkOn("#888888")};mix-blend-mode:difference;letter-spacing:.2px}`];
};

D["pal.mix"] = t => {
  const r = roles(t);
  return [`
<div class="p"><div class="two"><div class="a" style="background:${t.c[0]}"><span>${t.c[0]}</span></div><div class="b" style="background:${t.c[1] || t.c[0]}"><span>${t.c[1] || t.c[0]}</span></div></div>
<div class="row">${[.25, .5, .75].map(p => `<div class="m" style="background:${mix(t.c[0], t.c[1] || t.c[0], p)}"><span>${Math.round(p * 100)}%</span></div>`).join("")}</div></div>`, `
.p{display:grid;gap:9px}
.two{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.two div{height:74px;border-radius:${t.rad}px;display:grid;align-items:end;padding:9px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}
.two span{font-size:10px;font-weight:800;color:#fff;mix-blend-mode:difference}
.row{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.m{height:40px;border-radius:11px;display:grid;align-items:end;justify-items:center;padding:4px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}
.m span{font-size:9px;font-weight:800;color:#fff;mix-blend-mode:difference}`];
};

D["pal.dots"] = t => [`
<div class="p"><div class="ds">${t.c.map(c => `<i style="background:${c}"></i>`).join("")}</div>
<div class="ex"><b>Escoge y combina</b><p>Cada punto guarda el hex al tocarlo.</p></div></div>`, `
.p{display:grid;gap:14px;justify-items:center}
.ds{display:flex;gap:12px}
.ds i{width:42px;height:42px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(0,0,0,.12),0 5px 12px rgba(0,0,0,.14);display:block}
.ex{text-align:center}
.ex b{font-size:14px;color:${t.tx}}
.ex p{margin:4px 0 0;font-size:12px;color:${t.mu}}`];

D["pal.strip"] = t => [`
<div class="p"><div class="st">${t.c.map((c, i) => `<i style="background:${c};flex:${i === 0 ? 2 : 1}"></i>`).join("")}</div>
<div class="lb">${t.c.map(c => `<span>${c}</span>`).join("")}</div></div>`, `
.p{display:grid;gap:8px}
.st{display:flex;height:58px;border-radius:${t.rad}px;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}
.st i{display:block}
.lb{display:flex;gap:4px;justify-content:space-around}
.lb span{font-size:9px;font-weight:700;color:${t.mu};letter-spacing:.2px}`];

D["pal.hues"] = t => [`
<div class="p"><div class="wheel">${[0, 60, 120, 180, 240, 300].map(h => `<i style="background:hsl(${h} 70% 55%)"></i>`).join("")}<span class="core"></span></div>
<small>Gira el círculo para explorar matices vecinos</small></div>`, `
.p{display:grid;gap:10px;justify-items:center}
.wheel{position:relative;width:104px;height:104px;display:grid;place-items:center}
.wheel i{position:absolute;width:34px;height:34px;border-radius:50%;box-shadow:0 4px 10px rgba(0,0,0,.18)}
.wheel i:nth-child(1){top:-2px;left:35px}
.wheel i:nth-child(2){top:24px;right:0}
.wheel i:nth-child(3){bottom:4px;right:14px}
.wheel i:nth-child(4){bottom:4px;left:14px}
.wheel i:nth-child(5){top:24px;left:0}
.wheel i:nth-child(6){top:-2px;left:35px}
.core{width:36px;height:36px;border-radius:50%;background:${t.c0};box-shadow:0 3px 9px rgba(0,0,0,.2);position:relative;z-index:1}
small{font-size:11px;color:${t.mu};text-align:center}`];

D["pal.card"] = t => {
  const r = roles(t);
  return [`
<div class="p"><div class="demo" style="background:${r.bg};color:${r.text}">
<small>NUEVO</small><b>Paleta en acción</b><span>La muestra sobre su propio fondo.</span>
<button style="background:${r.accent};color:${inkOn(r.accent)}">Ver más</button></div></div>`, `
.p{display:grid}
.demo{border-radius:${t.rad}px;padding:18px;display:grid;gap:7px;justify-items:start;box-shadow:0 10px 24px rgba(0,0,0,.1)}
.demo small{font-size:9px;font-weight:800;letter-spacing:1.6px;opacity:.7}
.demo b{font-size:18px;letter-spacing:-.4px}
.demo span{font-size:12px;opacity:.75;line-height:1.4}
.demo button{margin-top:7px;min-height:42px;padding:9px 20px;border-radius:999px;font-weight:800;font-size:12.5px;border:0}`];
};

D["pal.mood"] = t => [`
<div class="p">${[["Cálido", t.c[0]], ["Equilibrado", t.c[1] || t.c[0]], ["Sereno", t.c[2] || t.c[0]]].map(([n, c]) => `<div class="m" style="background:${c};color:${inkOn(c)}"><b>${n}</b><small>${c}</small></div>`).join("")}</div>`, `
.p{display:grid;gap:9px}
.m{border-radius:${t.rad}px;padding:14px 16px;display:flex;justify-content:space-between;align-items:center;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}
.m b{font-size:14.5px}
.m small{font-size:10.5px;opacity:.8;font-weight:700}`];

D["pal.tint"] = t => [`
<div class="p"><b class="t">Tintes del acento</b><div class="row">${[.82, .62, .42, .26, .12].map(p => `<div class="sw" style="background:${mix(t.a, t.c0, p)}"><span>${Math.round((1 - p) * 100)}%</span></div>`).join("")}</div></div>`, `
.p{display:grid;gap:10px}
.t{font-size:13px;color:${t.tx}}
.row{display:grid;grid-template-columns:repeat(5,1fr);gap:7px}
.sw{height:52px;border-radius:12px;display:grid;align-items:end;padding:4px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}
.sw span{font-size:8.5px;font-weight:800;color:#fff;mix-blend-mode:difference;text-align:center}`];

D["pal.ramp"] = t => {
  const r = roles(t);
  return [`
<div class="p"><div class="cl">${[0, .2, .4, .6, .8, 1].map(p => `<i style="background:${mix("#000000", "#ffffff", p)}"></i>`).join("")}</div>
<small class="a">Rampa neutra · de negro a blanco en 6 pasos</small></div>`, `
.p{display:grid;gap:8px}
.cl{display:flex;height:52px;border-radius:${t.rad}px;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(0,0,0,.1)}
.cl i{flex:1;display:block}
.a{font-size:11px;color:${t.mu};text-align:center}`];
};

D["pal.split"] = t => {
  const r = roles(t);
  return [`
<div class="p"><div class="s1" style="background:${r.accent};color:${inkOn(r.accent)}"><b>Acento</b><small>${r.accent}</small></div>
<div class="s2"><div class="q" style="background:${r.surface};color:${r.text}"><b>Superficie</b><small>${r.surface}</small></div><div class="q" style="background:${r.text};color:${r.bg === r.text ? r.surface : r.bg}"><b>Texto</b><small>${r.text}</small></div></div></div>`, `
.p{display:grid;gap:9px}
.s1{border-radius:${t.rad}px;padding:16px;display:grid;gap:3px;box-shadow:0 8px 20px rgba(0,0,0,.12)}
.s1 b{font-size:16px}.s1 small{font-size:10.5px;opacity:.85;font-weight:700}
.s2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.q{border-radius:${t.rad}px;padding:13px;display:grid;gap:3px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}
.q b{font-size:13px}.q small{font-size:9.5px;opacity:.8;font-weight:700}`];
};

/* ───────── TIPOGRAFÍA (lote «más») ───────── */

D["type.poster"] = t => [`
<div class="p"><h1>NUEVA<br>COLECCIÓN</h1><small>Otoño–invierno · 2026</small></div>`, `
.p{padding:6px 2px}
h1{font-size:44px;line-height:.98;letter-spacing:-1.5px;font-weight:900;color:${t.tx};margin:0}
h1::after{content:"";display:block;width:56px;height:6px;background:${t.a};border-radius:3px;margin-top:14px}
small{display:block;font-size:11px;font-weight:800;letter-spacing:2.4px;color:${t.mu};margin-top:12px}`];

D["type.serif"] = t => [`
<div class="p"><h1>La calma<br><em>entre líneas</em></h1><p>Una serif de revista con cuerpo sans para apoyarla. El contraste hace el resto.</p></div>`, `
.p{padding:4px 2px}
h1{font-family:Georgia,"Times New Roman",serif;font-size:31px;line-height:1.1;font-weight:700;letter-spacing:-.5px;color:${t.tx};margin:0}
h1 em{font-style:italic;color:${t.a}}
p{font-size:13.5px;line-height:1.6;color:${t.mu};max-width:36ch;margin:12px 0 0}`];

D["type.mono"] = t => [`
<div class="p"><small>BLOQUE DE CÓDIGO</small>
<pre><span class="c">// reloj del estudio</span>
<span class="k">const</span> hora = <span class="v">"17:42"</span>;
<span class="f">saluda</span>(hora);</pre></div>`, `
.p{background:${t.dark ? t.sf : "#1E293B"};border-radius:${t.rad}px;padding:15px;display:grid;gap:9px}
.p small{font-size:9.5px;font-weight:800;letter-spacing:1.6px;color:${t.dark ? t.mu : "#94A3B8"}}
pre{margin:0;font-family:ui-monospace,"SF Mono",Menlo,Consolas,monospace;font-size:12px;line-height:1.75;color:${t.dark ? t.tx : "#E2E8F0"}}
.c{color:#64748B}.k{color:#C084FC}.v{color:#FCA5A5}.f{color:#7DD3FC}`];

D["type.caps"] = t => [`
<div class="p"><small>EST. 2026 · HECHO A MANO</small><h1>Pequeños<br>rituales</h1><span class="ln"></span></div>`, `
.p{padding:4px 2px;text-align:center}
small{font-size:10px;font-weight:800;letter-spacing:3px;color:${t.a}}
h1{font-size:27px;letter-spacing:2px;font-weight:600;color:${t.tx};margin:10px 0 0;text-transform:uppercase}
.ln{display:block;width:38px;height:2px;background:${t.a};margin:14px auto 0}`];

D["type.round"] = t => [`
<div class="p"><h1>¡Hola de nuevo!</h1><p>Letras redonditas para apps amables: postres, mascotas y bienestar.</p>
<span class="chips"><span>Suave</span><span>Feliz</span></span></div>`, `
.p{padding:4px 2px}
h1{font-size:30px;font-weight:800;letter-spacing:-.5px;color:${t.a};margin:0;font-family:ui-rounded,"SF Pro Rounded","Nunito","Quicksand","Trebuchet MS",sans-serif}
p{font-size:13.5px;line-height:1.55;color:${t.mu};margin:9px 0 0;max-width:36ch}
.chips{display:flex;gap:8px;margin-top:13px}
.chips span{font-size:12px;font-weight:800;padding:8px 15px;border-radius:999px;background:${t.a}1a;color:${t.a}}`];

D["type.editorial"] = t => [`
<div class="p"><div class="bar"><span>Nº 07</span><span>—</span><span>Nov 2026</span></div>
<h1>La noticia<br>larga</h1>
<p class="ent">E s   e l   p á r r a f o   d e   e n t r a d a ,   e n   v e r s a l i t a s   y   a i r e ,   c o m o   e n   l a s   r e v i s t a s   d e   s i e m p r e.</p>
<p>El cuerpo de texto manda: 13,5 puntos, interlineado 1,6 y una sola columna.</p></div>`, `
.p{padding:4px 2px}
.bar{display:flex;justify-content:space-between;font-size:10px;font-weight:800;letter-spacing:1.6px;color:${t.mu};border-bottom:2px solid ${t.tx};padding-bottom:9px}
h1{font-family:Georgia,serif;font-size:36px;line-height:1.02;letter-spacing:-1px;color:${t.tx};margin:16px 0 12px}
.ent{font-variant:small-caps;letter-spacing:.5px;color:${t.tx};font-size:13px;line-height:1.7;margin:0 0 10px}
p{font-size:13.5px;line-height:1.6;color:${t.mu};margin:0}`];

D["type.stack"] = t => [`
<div class="p"><div class="l"><b class="d1">Titular 28</b><b class="d2">Subtítulo 18</b><p>Cuerpo 14, para leer sin prisa ni esfuerzo.</p><small>Pie 11 · notas y metadatos</small></div></div>`, `
.p{padding:2px}
.l{display:grid;gap:8px}
.d1{font-size:28px;font-weight:800;letter-spacing:-1px;color:${t.tx}}
.d2{font-size:18px;font-weight:700;color:${t.a}}
p{margin:0;font-size:14px;line-height:1.5;color:${t.tx}}
small{font-size:11px;color:${t.mu}}`];

D["type.underline"] = t => [`
<div class="p"><h1>Aprende <em>haciendo</em></h1><p>El resaltado guía la lectura sin gritar.</p></div>`, `
.p{padding:4px 2px}
h1{font-size:30px;line-height:1.15;letter-spacing:-.8px;color:${t.tx};margin:0;font-weight:800}
h1 em{font-style:normal;background:linear-gradient(transparent 62%,${t.a}55 62%);padding:0 3px}
p{font-size:13.5px;color:${t.mu};margin:10px 0 0}`];

D["type.ghost"] = t => [`
<div class="p"><span class="gh">FORJA</span><b>Textos que flotan</b><small>Una palabra gigante de fondo, 6 % de tinta.</small></div>`, `
.p{position:relative;padding:26px 4px;overflow:hidden;text-align:center}
.gh{position:absolute;left:50%;top:50%;transform:translate(-50%,-52%);font-size:74px;font-weight:900;letter-spacing:2px;color:${t.a};opacity:.14;pointer-events:none;white-space:nowrap}
.p b{position:relative;display:block;font-size:19px;color:${t.tx}}
.p small{position:relative;display:block;font-size:11.5px;color:${t.mu};margin-top:6px}`];

D["type.gradient"] = t => [`
<div class="p"><h1>Diseño<br>que <em>brilla</em></h1><small>El degradado solo en la palabra clave.</small></div>`, `
.p{padding:4px 2px}
h1{font-size:34px;line-height:1.08;letter-spacing:-1.1px;color:${t.tx};margin:0;font-weight:900}
h1 em{font-style:normal;background:linear-gradient(90deg,${t.a},${t.c1});-webkit-background-clip:text;background-clip:text;color:transparent}
small{display:block;font-size:11.5px;color:${t.mu};margin-top:10px}`];
