/* ───────── LISTAS (lote «más») ───────── */

D["list.check"] = t => [`
<div class="l"><div class="d"><b>Tareas de hoy</b><small>2 de 4</small></div>
${[["Revisar la paleta", true], ["Enviar propuesta", true], ["Llamar a imprenta", false], ["Preparar exposición", false]].map(([n, ok]) => `<div class="r${ok ? " done" : ""}"><span class="ck">${ok ? ic("check", 13) : ""}</span><b>${n}</b></div>`).join("")}</div>`, `
.l{background:${t.c0};border-radius:${t.rad}px;padding:14px;border:1px solid ${t.ln};box-shadow:0 8px 22px rgba(20,22,27,.07);display:grid;gap:9px}
.d{display:flex;justify-content:space-between;align-items:center;margin-bottom:3px}
.d b{font-size:15px;color:${t.tx}}
.d small{font-size:11.5px;font-weight:800;color:${t.a}}
.r{display:flex;align-items:center;gap:11px;font-size:13.5px}
.r b{font-weight:600;color:${t.tx}}
.ck{width:24px;height:24px;border-radius:8px;border:2px solid ${t.ln};display:grid;place-items:center;color:${t.on};flex:none}
.r.done .ck{background:${t.a};border-color:${t.a}}
.r.done b{color:${t.mu};text-decoration:line-through}`];

D["list.drag"] = t => [`
<div class="l">${[["Café de especialidad", 2], ["Prensa francesa", 1], ["Filtros V60", 3]].map(([n, c]) => `<div class="r"><span class="gr">${ic("grip", 16)}</span><span class="ic">${ic("bag", 15)}</span><b>${n}</b><em>×${c}</em></div>`).join("")}</div>`, `
.l{background:${t.c0};border-radius:${t.rad}px;padding:6px 12px;border:1px solid ${t.ln};box-shadow:0 8px 22px rgba(20,22,27,.07)}
.r{display:flex;align-items:center;gap:10px;padding:12px 2px;border-bottom:1px solid ${t.ln}}
.r:last-child{border:0}
.gr{color:${t.mu};display:grid;place-items:center;cursor:grab}
.ic{width:34px;height:34px;border-radius:11px;background:${t.a}1c;color:${t.a};display:grid;place-items:center;flex:none}
.r b{flex:1;font-size:13.5px;font-weight:600;color:${t.tx}}
.r em{font-style:normal;font-size:12px;font-weight:800;color:${t.mu};background:${t.sf};border:1px solid ${t.ln};border-radius:8px;padding:3px 9px}`];

D["list.folder"] = t => [`
<div class="l">${[["Proyectos 2026", 12, "folder"], ["Referencias", 48, "image"], ["Entregas", 7, "bookmark"]].map(([n, c, i]) => `<div class="r"><span class="ic">${ic(i, 16)}</span><div class="col"><b>${n}</b><small>${c} elementos</small></div>${ic("chevR", 15)}</div>`).join("")}</div>`, `
.l{background:${t.c0};border-radius:${t.rad}px;padding:6px 14px;border:1px solid ${t.ln};box-shadow:0 8px 22px rgba(20,22,27,.07)}
.r{display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid ${t.ln};color:${t.mu}}
.r:last-child{border:0}
.ic{width:38px;height:38px;border-radius:12px;background:${t.a}1c;color:${t.a};display:grid;place-items:center;flex:none}
.col{flex:1;min-width:0}
.col b{display:block;font-size:13.5px;color:${t.tx}}
.col small{font-size:11px;color:${t.mu}}`];

D["list.feed"] = t => [`
<div class="l">${[["Estudio Norte abre su taller de verano", "Noticias · hace 1 h"], ["Diez claves del nuevo diseño editorial", "Cultura · hace 3 h"], ["El café de especialidad que viene", "Tendencias · ayer"]].map(([t2, s]) => `<div class="r"><div class="col"><b>${t2}</b><small>${s}</small></div><i></i></div>`).join("")}</div>`, `
.l{background:${t.c0};border-radius:${t.rad}px;padding:6px 14px;border:1px solid ${t.ln};box-shadow:0 8px 22px rgba(20,22,27,.07)}
.r{display:flex;gap:12px;align-items:center;padding:13px 0;border-bottom:1px solid ${t.ln}}
.r:last-child{border:0}
.col{flex:1;min-width:0}
.col b{display:block;font-size:13.5px;line-height:1.35;color:${t.tx}}
.col small{font-size:11px;color:${t.mu};display:block;margin-top:4px}
.r i{width:48px;height:48px;border-radius:12px;background:linear-gradient(135deg,${t.a},${mix(t.a, t.c0, .5)});flex:none}`];

D["list.ranking"] = t => [`
<div class="l">${[["Lucía Vega", "2.480 pts"], ["Jon Martínez", "2.240 pts"], ["Alex Río", "1.980 pts"]].map(([n, p], i) => `<div class="r${i === 0 ? " top" : ""}"><span class="pos">${i + 1}</span><span class="av">${n.split(" ").map(x => x[0]).join("")}</span><div class="col"><b>${n}</b><small>${p}</small></div>${i === 0 ? `<em class="crown">${ic("star", 14)}</em>` : ""}</div>`).join("")}</div>`, `
.l{background:${t.c0};border-radius:${t.rad}px;padding:8px 14px;border:1px solid ${t.ln};box-shadow:0 8px 22px rgba(20,22,27,.07)}
.r{display:flex;align-items:center;gap:11px;padding:11px 0;border-bottom:1px solid ${t.ln}}
.r:last-child{border:0}
.pos{width:26px;height:26px;border-radius:50%;background:${t.sf};border:1px solid ${t.ln};color:${t.mu};font-size:12px;font-weight:800;display:grid;place-items:center;flex:none}
.av{width:40px;height:40px;border-radius:50%;background:${t.a}22;color:${t.a};font-size:13px;font-weight:800;display:grid;place-items:center;flex:none}
.r.top .av{background:${t.a};color:${t.on}}
.r.top .pos{background:${t.a};color:${t.on};border-color:transparent}
.col{flex:1;min-width:0}
.col b{display:block;font-size:13.5px;color:${t.tx}}
.col small{font-size:11px;color:${t.mu};font-weight:700}
.crown{color:${t.a};display:grid;place-items:center}`];

D["list.basket"] = t => [`
<div class="l">${[["Tarta de queso", "$18.00", 1], ["Café en grano", "$12.50", 2], ["Molino manual", "$34.90", 1]].map(([n, p, c]) => `<div class="r"><div class="im"></div><div class="col"><b>${n}</b><small>${p}</small><div class="qty"><span>${ic("minus", 12)}</span><em>${c}</em><span>${ic("plus", 12)}</span></div></div></div>`).join("")}</div>`, `
.l{display:grid;gap:10px}
.r{display:flex;gap:12px;background:${t.c0};border:1px solid ${t.ln};border-radius:${t.rad}px;padding:11px}
.im{width:54px;height:54px;border-radius:13px;background:linear-gradient(135deg,${t.c1},${t.c2});flex:none}
.col{flex:1;min-width:0;display:grid;gap:5px;align-content:center}
.col b{font-size:13.5px;color:${t.tx}}
.col small{font-size:11.5px;font-weight:800;color:${t.a}}
.qty{display:inline-flex;align-items:center;gap:9px}
.qty span{width:26px;height:26px;border-radius:8px;background:${t.sf};border:1px solid ${t.ln};color:${t.mu};display:grid;place-items:center}
.qty em{font-style:normal;font-size:12.5px;font-weight:800;color:${t.tx}}`];

D["list.log"] = t => [`
<div class="l"><b class="hd">Actividad</b>
${[["Diseño aprobado", "09:24"], ["Versión 2 subida", "08:51"], ["Comentario de Marta", "ayer"]].map(([n, h], i) => `<div class="r"><span class="dot${i === 0 ? " on" : ""}"></span><div class="col"><b>${n}</b><small>${h}</small></div></div>`).join("")}</div>`, `
.l{background:${t.c0};border-radius:${t.rad}px;padding:14px;border:1px solid ${t.ln};box-shadow:0 8px 22px rgba(20,22,27,.07);display:grid;gap:12px}
.hd{font-size:15px;color:${t.tx}}
.r{position:relative;display:flex;gap:13px;padding-left:6px}
.r::before{content:"";position:absolute;left:11px;top:22px;bottom:-14px;width:2px;background:${t.ln}}
.r:last-child::before{display:none}
.dot{width:12px;height:12px;border-radius:50%;background:${t.ln};flex:none;margin-top:4px;position:relative;z-index:1}
.dot.on{background:${t.a};box-shadow:0 0 0 4px ${t.a}22}
.col{flex:1;padding-bottom:2px}
.col b{display:block;font-size:13.5px;color:${t.tx}}
.col small{font-size:11px;color:${t.mu}}`];

D["list.contact"] = t => [`
<div class="l">${[["Alex Río", "Diseñadora"], ["Bego Sanz", "Frontend"], ["Carla Ibáñez", "Producto"]].map(([n, r]) => `<div class="r"><span class="in">${n.split(" ").map(x => x[0]).join("")}</span><div class="col"><b>${n}</b><small>${r}</small></div><button aria-label="Llamar">${ic("phone", 16)}</button></div>`).join("")}</div>`, `
.l{background:${t.c0};border-radius:${t.rad}px;padding:6px 14px;border:1px solid ${t.ln};box-shadow:0 8px 22px rgba(20,22,27,.07)}
.r{display:flex;align-items:center;gap:12px;padding:11px 0;border-bottom:1px solid ${t.ln}}
.r:last-child{border:0}
.in{width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,${t.c1},${t.c2});color:${t.on};font-size:13px;font-weight:800;display:grid;place-items:center;flex:none}
.col{flex:1;min-width:0}
.col b{display:block;font-size:13.5px;color:${t.tx}}
.col small{font-size:11px;color:${t.mu}}
.r button{width:38px;height:38px;border-radius:50%;background:${t.a}1c;color:${t.a};border:0;display:grid;place-items:center}`];

D["list.media"] = t => [`
<div class="l">${[["Cafés del mundo", "12 episodios", "play"], ["Historia del diseño", "8 episodios", "music"], ["Entrevistas Forja", "24 episodios", "mic"]].map(([n, s, i]) => `<div class="r"><span class="ic">${ic(i, 16)}</span><div class="col"><b>${n}</b><small>${s}</small></div><button>${ic("play", 14)}</button></div>`).join("")}</div>`, `
.l{background:${t.c0};border-radius:${t.rad}px;padding:6px 14px;border:1px solid ${t.ln};box-shadow:0 8px 22px rgba(20,22,27,.07)}
.r{display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid ${t.ln}}
.r:last-child{border:0}
.ic{width:44px;height:44px;border-radius:14px;background:linear-gradient(135deg,${t.a},${mix(t.a, t.c0, .4)});color:${t.on};display:grid;place-items:center;flex:none}
.col{flex:1;min-width:0}
.col b{display:block;font-size:13.5px;color:${t.tx}}
.col small{font-size:11px;color:${t.mu}}
.r button{width:36px;height:36px;border-radius:50%;background:${t.pr};color:${t.onpr};border:0;display:grid;place-items:center}`];

D["list.subtle"] = t => [`
<div class="l">${["Mis notas", "Guardados", "Compartidos", "Papelera"].map((n, i) => `<div class="r${i === 0 ? " on" : ""}">${ic(["folder", "bookmark", "users", "trash"][i], 16)}<b>${n}</b>${i === 0 ? '<em>24</em>' : ""}${ic("chevR", 14)}</div>`).join("")}</div>`, `
.l{background:${t.c0};border-radius:${t.rad}px;padding:6px 10px;border:1px solid ${t.ln}}
.r{display:flex;align-items:center;gap:11px;padding:11px 12px;border-radius:11px;font-size:13.5px;color:${t.mu};font-weight:600}
.r.on{background:${t.a}14;color:${t.a}}
.r b{flex:1;font-weight:600}
.r em{font-style:normal;font-size:11px;font-weight:800;background:${t.a}1f;color:${t.a};border-radius:999px;padding:2px 9px}
.r svg:last-child{opacity:.6}`];

/* ───────── HOJAS INFERIORES (lote «más») ───────── */

D["sheet.filter"] = t => [`
<div class="sc"><div class="sh"><i class="hd"></i><div class="ttl"><b>Filtros</b><small>Limpiar</small></div>
<small class="sec">Ordenar por</small><div class="ch"><span class="on">Cercanía</span><span>Precio</span><span>Novedades</span></div>
<small class="sec">Entrega</small><div class="ch"><span class="on">Hoy</span><span>Mañana</span><span>Esta semana</span></div>
<button class="cta">Ver 42 lugares</button></div></div>`, `
.sc{${SCRIM}display:flex;align-items:flex-end;overflow:hidden}
.sh{width:100%;background:${t.c0};border-radius:${t.r} ${t.r} 0 0;padding:10px 18px 18px;display:grid;gap:11px}
.hd{width:40px;height:5px;border-radius:3px;background:${t.ln};margin:0 auto}
.ttl{display:flex;justify-content:space-between;align-items:center}
.ttl b{font-size:18px;color:${t.tx}}
.ttl small{font-size:13px;font-weight:700;color:${t.a}}
.sec{font-size:10.5px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:${t.mu}}
.ch{display:flex;gap:8px}
.ch span{font-size:12.5px;font-weight:700;padding:10px 16px;border-radius:999px;background:${t.sf};color:${t.mu};border:1px solid ${t.ln}}
.ch span.on{background:${t.a}1c;color:${t.a};border-color:${t.a}66}
.cta{min-height:52px;border-radius:${t.rad}px;background:${t.pr};color:${t.onpr};font-weight:800;font-size:15px;border:0;margin-top:4px}`];

D["sheet.share"] = t => [`
<div class="sc"><div class="sh"><i class="hd"></i><b>Compartir «Cafetería Nube»</b>
<div class="p">${[["LV", "Lucía"], ["JM", "Jon"], ["AR", "Alex"], ["+", "Más"]].map(([i, n]) => `<div class="c"><span class="${i === "+" ? "add" : "a"}">${i}</span><small>${n}</small></div>`).join("")}</div>
<div class="ln">${ic("clip", 16)}<i>forja.studio/nube</i><span class="cp">${ic("copy", 14)}</span></div></div></div>`, `
.sc{${SCRIM}display:flex;align-items:flex-end;overflow:hidden}
.sh{width:100%;background:${t.c0};border-radius:${t.r} ${t.r} 0 0;padding:12px 18px 20px;display:grid;gap:14px}
.hd{width:40px;height:5px;border-radius:3px;background:${t.ln};margin:0 auto}
.sh b{font-size:16px;color:${t.tx}}
.p{display:flex;justify-content:space-between}
.c{display:grid;justify-items:center;gap:6px}
.a{width:52px;height:52px;border-radius:50%;background:${t.a}1c;color:${t.a};font-size:15px;font-weight:800;display:grid;place-items:center}
.add{width:52px;height:52px;border-radius:50%;background:${t.sf};border:1.5px dashed ${t.ln};color:${t.mu};display:grid;place-items:center;font-size:19px}
.c small{font-size:10.5px;color:${t.mu};font-weight:600}
.ln{display:flex;align-items:center;gap:10px;background:${t.sf};border:1px solid ${t.ln};border-radius:13px;padding:12px 14px}
.ln svg{color:${t.mu};flex:none}
.ln i{flex:1;font-style:normal;font-size:13px;color:${t.tx};overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cp{color:${t.a};display:grid;place-items:center}`];

D["sheet.detail"] = t => [`
<div class="sc"><div class="sh"><i class="hd"></i><div class="im"></div>
<div class="ttl"><div><b>Silla Nordic</b><small>$89 · Roble macizo</small></div><em>${ic("heart", 18)}</em></div>
<p>Hecha a mano en Galicia, con acabado de aceite natural.</p>
<button class="cta">Añadir al carrito · $89</button></div></div>`, `
.sc{${SCRIM}display:flex;align-items:flex-end;overflow:hidden}
.sh{width:100%;background:${t.c0};border-radius:${t.r} ${t.r} 0 0;padding:12px 18px 18px;display:grid;gap:12px}
.hd{width:40px;height:5px;border-radius:3px;background:${t.ln};margin:0 auto}
.im{height:110px;border-radius:16px;background:linear-gradient(135deg,${t.c1},${t.c2})}
.ttl{display:flex;justify-content:space-between;align-items:flex-start}
.ttl b{display:block;font-size:17px;color:${t.tx}}
.ttl small{font-size:12.5px;font-weight:700;color:${t.a}}
.ttl em{color:${t.mu};display:grid;place-items:center}
.sh p{margin:0;font-size:13px;line-height:1.5;color:${t.mu}}
.cta{min-height:52px;border-radius:${t.rad}px;background:${t.pr};color:${t.onpr};font-weight:800;font-size:15px;border:0}`];

D["sheet.menu"] = t => [`
<div class="sc"><div class="sh"><i class="hd"></i>
${[["edit", "Editar proyecto", ""], ["copy", "Duplicar", ""], ["share", "Compartir enlace", ""], ["trash", "Eliminar", "danger"]].map(([i, n, c]) => `<button class="o ${c}">${ic(i, 18)}${n}</button>`).join("")}</div></div>`, `
.sc{${SCRIM}display:flex;align-items:flex-end;overflow:hidden}
.sh{width:100%;background:${t.c0};border-radius:${t.r} ${t.r} 0 0;padding:12px 14px 16px;display:grid;gap:2px}
.hd{width:40px;height:5px;border-radius:3px;background:${t.ln};margin:0 auto 8px}
.o{display:flex;align-items:center;gap:13px;width:100%;min-height:50px;padding:12px 14px;border-radius:13px;background:none;border:0;font-size:14.5px;font-weight:600;color:${t.tx};text-align:left}
.o:active{background:${t.sf}}
.danger{color:#DC2626}`];

D["sheet.player"] = t => [`
<div class="sc"><div class="sh"><i class="hd"></i>
<div class="np"><div class="cv"></div><div class="col"><b>Medianoche</b><small>Forja Radio · directo</small></div><em>${ic("heart", 17)}</em></div>
<div class="bar"><i style="width:42%"></i></div>
<div class="ct"><span>1:24</span><span class="m">${ic("back", 16)}</span><span class="pp">${ic("play", 20)}</span><span class="m">${ic("chevR", 16)}</span><span>3:48</span></div></div></div>`, `
.sc{${SCRIM}display:flex;align-items:flex-end;overflow:hidden}
.sh{width:100%;background:${t.c0};border-radius:${t.r} ${t.r} 0 0;padding:12px 18px 16px;display:grid;gap:13px}
.hd{width:40px;height:5px;border-radius:3px;background:${t.ln};margin:0 auto}
.np{display:flex;align-items:center;gap:12px}
.cv{width:56px;height:56px;border-radius:15px;background:linear-gradient(135deg,${t.pr},${t.c1});flex:none}
.np .col{flex:1;min-width:0}
.np b{display:block;font-size:15px;color:${t.tx}}
.np small{font-size:11.5px;color:${t.mu}}
.np em{color:${t.mu};font-style:normal;display:grid;place-items:center}
.bar{height:5px;border-radius:3px;background:${t.sf};border:1px solid ${t.ln}}
.bar i{display:block;height:100%;background:${t.a};border-radius:3px}
.ct{display:flex;align-items:center;justify-content:space-between;color:${t.mu};font-size:11px;font-weight:700}
.m{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:${t.sf};color:${t.tx}}
.pp{width:56px;height:56px;border-radius:50%;background:${t.pr};color:${t.onpr};display:grid;place-items:center;box-shadow:0 10px 22px ${t.a}55}`];

D["sheet.form"] = t => [`
<div class="sc"><div class="sh"><i class="hd"></i><b>Nueva dirección</b>
<label><span>Calle y número</span><div class="in"><i>Calle Mayor 12, 3ºB</i></div></label>
<div class="r"><label><span>Ciudad</span><div class="in"><i>Madrid</i></div></label><label><span>Código</span><div class="in"><i>28013</i></div></label></div>
<button class="cta">Guardar dirección</button></div></div>`, `
.sc{${SCRIM}display:flex;align-items:flex-end;overflow:hidden}
.sh{width:100%;background:${t.c0};border-radius:${t.r} ${t.r} 0 0;padding:12px 18px 18px;display:grid;gap:12px}
.hd{width:40px;height:5px;border-radius:3px;background:${t.ln};margin:0 auto}
.sh b{font-size:17px;color:${t.tx}}
label{display:grid;gap:6px}label span{font-size:12px;font-weight:700;color:${t.mu}}
.in{padding:12px 14px;border-radius:12px;background:${t.sf};border:1.5px solid ${t.ln}}
.in i{font-style:normal;font-size:14px;color:${t.tx}}
.r{display:grid;grid-template-columns:1.6fr 1fr;gap:10px}
.cta{min-height:50px;border-radius:${t.rad}px;background:${t.pr};color:${t.onpr};font-weight:800;font-size:15px;border:0}`];

D["sheet.calendar"] = t => [`
<div class="sc"><div class="sh"><i class="hd"></i><div class="ttl"><b>Noviembre 2026</b><span class="nav">${ic("chevD", 15)}</span></div>
<div class="g"><em>L</em><em>M</em><em>X</em><em>J</em><em>V</em><em>S</em><em>D</em>${Array.from({length: 30}, (_, i) => `<span${i === 17 ? ' class="on"' : ""}${i === 23 ? ' class="dot"' : ""}${i === 25 ? ' class="dot"' : ""}>${i + 1}</span>`).join("")}</div>
<button class="cta">Ver agenda del 18</button></div></div>`, `
.sc{${SCRIM}display:flex;align-items:flex-end;overflow:hidden}
.sh{width:100%;background:${t.c0};border-radius:${t.r} ${t.r} 0 0;padding:12px 18px 18px;display:grid;gap:12px}
.hd{width:40px;height:5px;border-radius:3px;background:${t.ln};margin:0 auto}
.ttl{display:flex;justify-content:space-between;align-items:center}
.ttl b{font-size:17px;color:${t.tx}}
.nav{color:${t.mu};display:grid;place-items:center}
.g{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}
.g em{font-style:normal;text-align:center;font-size:9.5px;font-weight:800;color:${t.mu};padding:4px 0}
.g span{text-align:center;font-size:11.5px;font-weight:600;color:${t.tx};padding:7px 0;border-radius:9px;position:relative}
.g span.on{background:${t.a};color:${t.on};font-weight:800}
.g span.dot::after{content:"";position:absolute;left:50%;bottom:2px;width:4px;height:4px;border-radius:50%;background:${t.a};transform:translateX(-50%)}
.cta{min-height:50px;border-radius:${t.rad}px;background:${t.pr};color:${t.onpr};font-weight:800;font-size:15px;border:0}`];

D["sheet.carousel"] = t => [`
<div class="sc"><div class="sh"><i class="hd"></i><b>Elige un tamaño</b>
<div class="cr"><div class="c on"><b>S</b><small>9 oz</small></div><div class="c"><b>M</b><small>12 oz</small></div><div class="c"><b>L</b><small>16 oz</small></div></div>
<button class="cta">Continuar con M</button></div></div>`, `
.sc{${SCRIM}display:flex;align-items:flex-end;overflow:hidden}
.sh{width:100%;background:${t.c0};border-radius:${t.r} ${t.r} 0 0;padding:12px 18px 18px;display:grid;gap:13px}
.hd{width:40px;height:5px;border-radius:3px;background:${t.ln};margin:0 auto}
.sh b{font-size:17px;color:${t.tx}}
.cr{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}
.c{background:${t.sf};border:1.5px solid ${t.ln};border-radius:15px;padding:16px 8px;text-align:center;display:grid;gap:3px}
.c b{font-size:19px;color:${t.tx}}
.c small{font-size:11px;color:${t.mu}}
.c.on{border-color:${t.a};background:${t.a}14}
.c.on b{color:${t.a}}
.cta{min-height:50px;border-radius:${t.rad}px;background:${t.pr};color:${t.onpr};font-weight:800;font-size:15px;border:0}`];

D["sheet.panel"] = t => [`
<div class="sc"><div class="sh"><i class="hd"></i><div class="ttl"><span class="av">LV</span><div class="col"><b>Lucía Vega</b><small>Estudio Norte</small></div><em>${ic("chevR", 15)}</em></div>
<div class="s">${[["folder", "Mis proyectos", "12"], ["star", "Favoritos", "8"], ["clock", "Recientes", "24"]].map(([i, n, c]) => `<div class="r"><span class="ic">${ic(i, 16)}</span><b>${n}</b><em>${c}</em></div>`).join("")}</div>
<button class="o">${ic("sliders", 16)}Ajustes del estudio</button></div></div>`, `
.sc{${SCRIM}display:flex;align-items:flex-end;overflow:hidden}
.sh{width:100%;background:${t.c0};border-radius:${t.r} ${t.r} 0 0;padding:12px 18px 16px;display:grid;gap:12px}
.hd{width:40px;height:5px;border-radius:3px;background:${t.ln};margin:0 auto}
.ttl{display:flex;align-items:center;gap:11px}
.av{width:46px;height:46px;border-radius:50%;background:linear-gradient(135deg,${t.a},${t.c1});color:${t.on};font-size:15px;font-weight:800;display:grid;place-items:center;flex:none}
.col{flex:1;min-width:0}
.col b{display:block;font-size:15px;color:${t.tx}}
.col small{font-size:11.5px;color:${t.mu}}
.ttl em{color:${t.mu};font-style:normal}
.s{display:grid}
.r{display:flex;align-items:center;gap:12px;padding:11px 4px;border-bottom:1px solid ${t.ln}}
.r:last-child{border:0}
.ic{width:36px;height:36px;border-radius:11px;background:${t.a}1c;color:${t.a};display:grid;place-items:center}
.r b{flex:1;font-size:13.5px;color:${t.tx};font-weight:600}
.r em{font-style:normal;font-size:11px;font-weight:800;color:${t.mu}}
.o{display:flex;align-items:center;justify-content:center;gap:9px;min-height:48px;border-radius:${t.rad}px;background:${t.sf};border:1px solid ${t.ln};color:${t.tx};font-weight:700;font-size:14px}`];

D["sheet.review"] = t => [`
<div class="sc"><div class="sh"><i class="hd"></i><b>Valora tu pedido</b>
<div class="st">${[1,2,3,4,5].map(() => `<span>${ic("star", 30)}</span>`).join("")}</div>
<div class="qs"><span>☀︎ Puntual</span><span>☆ Cuidado</span><span>♡ Amable</span></div>
<div class="in"><i>¿Algo más que contar? (opcional)</i></div>
<button class="cta">Enviar valoración</button></div></div>`, `
.sc{${SCRIM}display:flex;align-items:flex-end;overflow:hidden}
.sh{width:100%;background:${t.c0};border-radius:${t.r} ${t.r} 0 0;padding:12px 18px 18px;display:grid;gap:12px}
.hd{width:40px;height:5px;border-radius:3px;background:${t.ln};margin:0 auto}
.sh b{font-size:17px;color:${t.tx};text-align:center}
.st{display:flex;justify-content:center;gap:10px}
.st span{color:${t.ln};display:grid;place-items:center;padding:3px}
.st span:nth-child(-n+4){color:${t.a}}
.qs{display:flex;justify-content:center;gap:8px;flex-wrap:wrap}
.qs span{font-size:12px;font-weight:700;padding:9px 14px;border-radius:999px;background:${t.sf};color:${t.mu};border:1px solid ${t.ln}}
.qs span:first-child{background:${t.a}1a;color:${t.a};border-color:${t.a}55}
.in{padding:12px 14px;border-radius:13px;background:${t.sf};border:1.5px solid ${t.ln}}
.in i{font-style:normal;font-size:13px;color:${t.mu}}
.cta{min-height:50px;border-radius:${t.rad}px;background:${t.pr};color:${t.onpr};font-weight:800;font-size:15px;border:0}`];

/* ───────── AVISOS (lote «más») ───────── */

D["notice.sticky"] = t => [`
<div class="n"><span class="ic">${ic("info", 17)}</span><p><b>Mantenimiento el sábado</b><br>De 02:00 a 04:00 la app estará en obras.</p><button aria-label="Cerrar">${ic("close", 15)}</button></div>`, `
.n{display:flex;align-items:flex-start;gap:11px;background:${t.c0};border:1px solid ${t.a}55;border-left:4px solid ${t.a};border-radius:${t.rad}px;padding:13px 14px;box-shadow:0 8px 22px rgba(20,22,27,.08)}
.ic{color:${t.a};flex:none;margin-top:2px}
.n p{margin:0;font-size:12.5px;line-height:1.45;color:${t.mu};flex:1}
.n b{color:${t.tx}}
.n button{color:${t.mu};background:none;border:0;padding:2px}`];

D["notice.callout"] = t => [`
<div class="c"><span class="ic">${ic("spark", 18)}</span><div class="col"><b>Consejo de diseño</b><p>Duplica la tarjeta y cambia el acento para comparar direcciones.</p></div></div>`, `
.c{display:flex;gap:13px;background:linear-gradient(135deg,${t.a}14,${t.c0});border:1px solid ${t.a}44;border-radius:${t.rad}px;padding:15px}
.ic{width:42px;height:42px;border-radius:13px;background:${t.a}22;color:${t.a};display:grid;place-items:center;flex:none}
.col b{display:block;font-size:14px;color:${t.tx}}
.col p{margin:3px 0 0;font-size:12.5px;line-height:1.45;color:${t.mu}}`];

D["notice.progress"] = t => [`
<div class="n"><div class="hd"><span class="ic">${ic("upload", 16)}</span><div class="col"><b>Subiendo maqueta-v3.png</b><small>1.2 MB de 2.8 MB</small></div><em>43%</em></div>
<div class="bar"><i style="width:43%"></i></div></div>`, `
.n{background:${t.c0};border:1px solid ${t.ln};border-radius:${t.rad}px;padding:13px 15px;box-shadow:0 8px 22px rgba(20,22,27,.08)}
.hd{display:flex;align-items:center;gap:10px}
.ic{width:36px;height:36px;border-radius:11px;background:${t.a}1a;color:${t.a};display:grid;place-items:center;flex:none}
.col{flex:1;min-width:0}
.col b{display:block;font-size:13px;color:${t.tx}}
.col small{font-size:11px;color:${t.mu}}
.hd em{font-style:normal;font-size:12px;font-weight:800;color:${t.a}}
.bar{height:6px;border-radius:4px;background:${t.sf};margin-top:10px;border:1px solid ${t.ln}}
.bar i{display:block;height:100%;background:${t.a};border-radius:4px}`];

D["notice.alert"] = t => [`
<div class="a"><div class="hd"><span class="ic">${ic("alert", 18)}</span><b>Quedan 2 unidades</b></div>
<p>De este modelo en tu talla. No vuelve hasta enero.</p>
<button>Ver ahora</button></div>`, `
.a{background:${t.c0};border:1.5px solid #DC262655;border-radius:${t.rad}px;padding:14px 16px;box-shadow:0 10px 26px rgba(220,38,38,.1)}
.hd{display:flex;align-items:center;gap:9px}
.ic{color:#DC2626;flex:none}
.hd b{font-size:14px;color:${t.tx}}
.a p{margin:7px 0 11px;font-size:12.5px;color:${t.mu};line-height:1.45}
.a button{min-height:44px;padding:10px 20px;border-radius:${t.rad}px;background:#DC2626;color:#fff;font-weight:800;font-size:13.5px;border:0}`];

D["notice.pill"] = t => [`
<div class="p">${ic("check", 15)}Guardado hace un momento<span class="undo">Deshacer</span></div>`, `
.p{display:inline-flex;align-items:center;gap:9px;background:${t.tx};color:${t.bg};font-size:13px;font-weight:700;padding:12px 16px;border-radius:999px;box-shadow:0 12px 28px rgba(0,0,0,.3)}
.p svg{color:${t.a}}
.undo{margin-left:6px;font-weight:800;text-decoration:underline;text-underline-offset:3px}`];

D["notice.counter"] = t => [`
<div class="r"><div class="ic">${ic("bell", 19)}<i>7</i></div><div class="col"><b>7 avisos sin leer</b><small>Tres piden tu respuesta hoy</small></div><span class="go">${ic("chevR", 16)}</span></div>`, `
.r{display:flex;align-items:center;gap:12px;background:${t.c0};border:1px solid ${t.ln};border-radius:${t.rad}px;padding:13px 14px;box-shadow:0 8px 22px rgba(20,22,27,.07)}
.ic{position:relative;width:46px;height:46px;border-radius:14px;background:${t.a}1c;color:${t.a};display:grid;place-items:center;flex:none}
.ic i{position:absolute;top:-6px;right:-6px;min-width:20px;height:20px;border-radius:999px;background:#DC2626;color:#fff;font-size:10.5px;font-weight:800;font-style:normal;display:grid;place-items:center;border:2px solid ${t.c0};padding:0 5px}
.col{flex:1;min-width:0}
.col b{display:block;font-size:14px;color:${t.tx}}
.col small{font-size:11.5px;color:${t.mu}}
.go{color:${t.mu};display:grid;place-items:center}`];

D["notice.onboard"] = t => [`
<div class="o"><div class="dots"><i class="on"></i><i></i><i></i></div><b>Así se organizan tus proyectos</b><p>Cada proyecto guarda su paleta, sus bloques y sus notas. Puedes duplicarlos cuando quieras.</p>
<button>Entendido</button><small>Saber más</small></div>`, `
.o{background:linear-gradient(160deg,${mix(t.c0, t.a, .12)},${t.c0});border:1px solid ${t.ln};border-radius:${t.rad}px;padding:18px;display:grid;gap:9px;justify-items:center;text-align:center}
.dots{display:flex;gap:6px}
.dots i{width:7px;height:7px;border-radius:50%;background:${t.ln}}
.dots i.on{width:20px;border-radius:4px;background:${t.a}}
.o b{font-size:15.5px;color:${t.tx};letter-spacing:-.3px}
.o p{margin:0;font-size:12.5px;line-height:1.5;color:${t.mu};max-width:34ch}
.o button{min-height:46px;width:100%;border-radius:${t.rad}px;background:${t.pr};color:${t.onpr};font-weight:800;font-size:14px;border:0;margin-top:4px}
.o small{font-size:12px;font-weight:700;color:${t.mu}}`];

D["notice.warning"] = t => [`
<div class="w"><div class="hd"><span class="ic">${ic("alert", 16)}</span><b>Quedan 3 días de prueba</b></div>
<div class="bar"><i style="width:70%"></i></div>
<div class="bt"><small>Termina el 21 de nov</small><button>Mejorar a Pro</button></div></div>`, `
.w{background:${t.c0};border:1px solid ${t.a}55;border-radius:${t.rad}px;padding:14px 16px;box-shadow:0 8px 22px ${t.a}22}
.hd{display:flex;align-items:center;gap:9px}
.ic{color:${t.a};flex:none}
.hd b{font-size:13.5px;color:${t.tx}}
.bar{height:5px;border-radius:3px;background:${t.sf};margin:10px 0;border:1px solid ${t.ln}}
.bar i{display:block;height:100%;background:${t.a};border-radius:3px}
.bt{display:flex;justify-content:space-between;align-items:center}
.bt small{font-size:11px;color:${t.mu}}
.bt button{min-height:38px;padding:8px 16px;border-radius:999px;background:${t.pr};color:${t.onpr};font-weight:800;font-size:12.5px;border:0}`];

D["notice.snack"] = t => [`
<div class="s"><span class="ic">${ic("trash", 16)}</span><p>Nota eliminada</p><span class="ac">Deshacer</span></div>`, `
.s{display:flex;align-items:center;gap:11px;background:${t.tx};color:${t.bg};border-radius:${t.rad}px;padding:13px 16px;box-shadow:0 14px 30px rgba(0,0,0,.32)}
.ic{opacity:.8;flex:none}
.s p{margin:0;flex:1;font-size:13px;font-weight:600}
.ac{font-size:13px;font-weight:800;color:${t.a}}`];

D["notice.update"] = t => [`
<div class="u"><span class="v">v7.2</span><div class="col"><b>Novedades de esta versión</b><p>· Hojas de filtros renovadas<br>· Paletas ordenadas por familia<br>· 3 Plantillas nuevas de cafetería</p></div><button class="ok">Vale</button></div>`, `
.u{display:flex;gap:12px;background:${t.c0};border:1px solid ${t.ln};border-radius:${t.rad}px;padding:14px;box-shadow:0 8px 22px rgba(20,22,27,.08)}
.v{align-self:flex-start;background:${t.a}1c;color:${t.a};font-size:11px;font-weight:800;border-radius:9px;padding:6px 10px;flex:none}
.col{flex:1;min-width:0}
.col b{display:block;font-size:13.5px;color:${t.tx}}
.col p{margin:5px 0 0;font-size:11.5px;line-height:1.7;color:${t.mu}}
.ok{align-self:flex-end;min-height:38px;padding:8px 18px;border-radius:999px;background:${t.pr};color:${t.onpr};font-weight:800;font-size:12.5px;border:0;flex:none}`];
