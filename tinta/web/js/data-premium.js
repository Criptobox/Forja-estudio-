/* Presets del lote PREMIUM (lote «pro»): 20 estilos con efecto 3D, cristal,
   flotante y degradado. Cada uno apunta a su variante de designs-premium.js (v),
   así que se adaptan a la paleta que tenga puesta la persona. Sin recursos
   externos; las animaciones respetan prefers-reduced-motion. */
const SEED_PRO = [
  /* ——— Tarjetas ——— */
  { id: "pro-tar-1", tab: "Tarjetas", name: "Panel de cristal", ref: "Estilos · Premium", desc: "Tarjeta translúcida con desenfoque, borde de luz y botón de acento con degradado.", colors: ["#5B4BFF", "#A78BFA", "#F7F8FF"], radius: "22", tip: "Sobre fondos con color o foto: el cristal deja ver lo que hay detrás.", mode: "light", v: "card.cristal" },
  { id: "pro-tar-2", tab: "Tarjetas", name: "Producto flotante", ref: "Estilos · Premium", desc: "Producto sobre cristal que levita con sombra larga y etiqueta de oferta.", colors: ["#0EA5E9", "#67E8F9", "#F0F9FF"], radius: "24", tip: "Una sola tarjeta flotante por pantalla: si flotan todas, no flota ninguna.", mode: "light", v: "card.flotante3d" },
  { id: "pro-tar-3", tab: "Tarjetas", name: "Metal negro y oro", ref: "Estilos · Premium", desc: "Membresía oscura con brillo diagonal, numeración y sello dorado en 3D.", colors: ["#111111", "#E0B354", "#FFF8E7"], radius: "20", tip: "Para programas de fidelidad y ediciones limitadas; con paletas oscuras luce doble.", mode: "dark", v: "card.oro3d" },
  { id: "pro-tar-4", tab: "Tarjetas", name: "Perfil con halo", ref: "Estilos · Premium", desc: "Avatar con anillo de acento giratorio, punto de conexión y tres cifras.", colors: ["#14B8A6", "#99F6E4", "#F8FFFE"], radius: "24", tip: "El anillo giratorio da vida sin ruido; con «reducir movimiento» se queda quieto.", mode: "light", v: "card.perfil3d" },
  /* ——— Encabezados ——— */
  { id: "pro-enc-1", tab: "Encabezados", name: "Aurora de color", ref: "Estilos · Premium", desc: "Hero con degradado de la paleta, halos difusos y dos llamadas a la acción.", colors: ["#8B5CF6", "#38BDF8", "#F5F3FF"], radius: "24", tip: "Los halos translúcidos crean profundidad sin cargar la pantalla.", mode: "light", v: "head.aurora" },
  { id: "pro-enc-2", tab: "Encabezados", name: "Orbe de cristal", ref: "Estilos · Premium", desc: "Cabecera de vidrio con esfera 3D que respira en la esquina.", colors: ["#2563EB", "#93C5FD", "#EFF6FF"], radius: "24", tip: "El orbe respira despacio; con «reducir movimiento» se detiene.", mode: "light", v: "head.cristal3d" },
  { id: "pro-enc-3", tab: "Encabezados", name: "Gema radiante", ref: "Estilos · Premium", desc: "Portada oscura con gema facetada que brilla y valoración destacada.", colors: ["#1B1F8F", "#7986CB", "#EFF0F9"], radius: "22", tip: "Para joyería, lujo y noches de gala; el brillo pide fondo oscuro.", mode: "dark", v: "head.diamante" },
  /* ——— Botones ——— */
  { id: "pro-bot-1", tab: "Botones", name: "Cristal pulsable", ref: "Estilos · Premium", desc: "Botón de vidrio con luz superior que se hunde al pulsar, junto a uno secundario.", colors: ["#0F766E", "#5EEAD4", "#F0FDFA"], radius: "16", tip: "El hundimiento de 2 px dice «se pulsó» sin cambiar de color.", mode: "light", v: "btn.cristal3d" },
  { id: "pro-bot-2", tab: "Botones", name: "Neón que late", ref: "Estilos · Premium", desc: "Botón con doble resplandor de acento y eco que late despacio.", colors: ["#D6001C", "#FF6B6B", "#FFF1F1"], radius: "24", tip: "Uno por pantalla, para la acción estrella; el latido avisa sin gritar.", mode: "dark", v: "btn.neon3d" },
  /* ——— Barras ——— */
  { id: "pro-bar-1", tab: "Barras", name: "Cristal con botón central", ref: "Estilos · Premium", desc: "Barra flotante de vidrio con acción central elevada y degradado.", colors: ["#6D5BD0", "#B7A9F0", "#F1EEFA"], radius: "26", tip: "El botón que sobresale pide el toque antes que las pestañas.", mode: "light", v: "bar.cristal" },
  { id: "pro-bar-2", tab: "Barras", name: "Pastilla de herramientas", ref: "Estilos · Premium", desc: "Pastilla oscura flotante con la acción principal en círculo de acento.", colors: ["#0F172A", "#94A3B8", "#E6ECF3"], radius: "24", tip: "Para editores y chats: herramientas a mano sin ocupar la esquina.", mode: "dark", v: "bar.flotante" },
  /* ——— Chat ——— */
  { id: "pro-cha-1", tab: "Chat", name: "Burbujas de vidrio", ref: "Estilos · Premium", desc: "Chat sobre cristal: burbuja de acento para el usuario y burbuja translúcida para la IA.", colors: ["#5B4BFF", "#F472B6", "#F5F3FF"], radius: "18", tip: "El degradado del acento distingue al usuario sin leer el remite.", mode: "light", v: "chat.cristal" },
  /* ——— Entradas ——— */
  { id: "pro-ent-1", tab: "Entradas", name: "Buscador de cristal", ref: "Estilos · Premium", desc: "Campo translúcido con lupa, botón de voz y anillo de acento al enfocar.", colors: ["#0EA5E9", "#7DD3FC", "#F0F9FF"], radius: "24", tip: "El anillo de foco se ve a tres metros; úsalo también en formularios largos.", mode: "light", v: "input.cristal" },
  /* ——— Listas ——— */
  { id: "pro-lis-1", tab: "Listas", name: "Filas de vidrio", ref: "Estilos · Premium", desc: "Tres filas translúcidas con icono en caja de acento, dato y progreso.", colors: ["#1F7A5A", "#8FD6B8", "#E9F5EF"], radius: "18", tip: "Un icono por fila, la misma caja para todos: el orden se lee solo.", mode: "light", v: "list.cristal" },
  /* ——— Hojas ——— */
  { id: "pro-hoj-1", tab: "Hojas", name: "Hoja de cristal", ref: "Estilos · Premium", desc: "Hoja inferior translúcida con tirador, dos datos y confirmación en degradado.", colors: ["#C2492A", "#F0B27A", "#FFF6F0"], radius: "22", tip: "Para confirmaciones rápidas sin abandonar la pantalla.", mode: "light", v: "sheet.cristal" },
  /* ——— Avisos ——— */
  { id: "pro-avi-1", tab: "Avisos", name: "Aviso que levita", ref: "Estilos · Premium", desc: "Tostada de cristal con check verde en 3D, texto y deshacer.", colors: ["#16A34A", "#86EFAC", "#F0FDF4"], radius: "20", tip: "Flota al guardar y baja al leer; no lo uses para errores graves.", mode: "light", v: "notice.flotante3d" },
  /* ——— Datos ——— */
  { id: "pro-dat-1", tab: "Datos", name: "KPIs de cristal", ref: "Estilos · Premium", desc: "Tres cifras en vidrio; la destacada sube con sombra de acento.", colors: ["#2563EB", "#60A5FA", "#EFF6FF"], radius: "18", tip: "La tarjeta elevada marca la métrica del día sin cambiar el número.", mode: "light", v: "data.cristal3d" },
  /* ——— Avatares ——— */
  { id: "pro-ava-1", tab: "Avatares", name: "Chip de asistente", ref: "Estilos · Premium", desc: "Avatar cuadrado con bisel 3D de acento, punto de conexión y etiqueta IA.", colors: ["#7C3AED", "#C4B5FD", "#FAF5FF"], radius: "22", tip: "El bisel con doble luz hace el relieve; reservado a asistentes y bots.", mode: "light", v: "avatar.cristal3d" },
  /* ——— Tipografía ——— */
  { id: "pro-tip-1", tab: "Tipografía", name: "Titular degradado", ref: "Estilos · Premium", desc: "Titular enorme con degradado de tinta a acento y remate de luz.", colors: ["#14161B", "#E4572E", "#FDF1EA"], radius: "12", tip: "Sobra con 4-6 palabras; el degradado ya es el adorno.", mode: "light", v: "type.degradado3d" },
  /* ——— Formularios ——— */
  { id: "pro-for-1", tab: "Formularios", name: "Campos de vidrio", ref: "Estilos · Premium", desc: "Correo con check verde y contraseña vacía sobre campos translúcidos.", colors: ["#0E7490", "#67C6D9", "#EAF3F6"], radius: "16", tip: "El check dentro del campo confirma sin toast; el foco tiñe el borde.", mode: "light", v: "form.cristal" },
  /* ——— Movimiento ——— */
  { id: "pro-mov-1", tab: "Movimiento", name: "CTA que respira", ref: "Estilos · Premium", desc: "Botón principal con un halo del acento que late despacio.", colors: ["#EA580C", "#FDBA74", "#FFF7ED"], radius: "999", tip: "Uno por pantalla: es la acción estrella; con «reducir movimiento» el halo queda fijo.", mode: "light", v: "mov.pulso" },
  { id: "pro-mov-2", tab: "Movimiento", name: "Cristal con luz que pasa", ref: "Estilos · Premium", desc: "Banner de vidrio que una luz recorre en diagonal cada pocos segundos.", colors: ["#0EA5E9", "#7DD3FC", "#F0F9FF"], radius: "22", tip: "Para avisos y novedades; la luz no debe repetirse en más de una tarjeta.", mode: "light", v: "mov.brillo" },
  { id: "pro-mov-3", tab: "Movimiento", name: "Nodo con ondas", ref: "Estilos · Premium", desc: "Punto de acento del que salen anillos concéntricos: «en vivo».", colors: ["#16A34A", "#86EFAC", "#F0FDF4"], radius: "20", tip: "Radios de grabación, conexiones y estados en directo; no para todo.", mode: "light", v: "mov.ondas" },
  { id: "pro-mov-4", tab: "Movimiento", name: "Chat escribiendo…", ref: "Estilos · Premium", desc: "Burbujas de chat con los tres puntos que botan del «escribiendo…».", colors: ["#5B4BFF", "#F472B6", "#F5F3FF"], radius: "16", tip: "El estado de espera clásico, con los tokens de la paleta elegida.", mode: "light", v: "mov.mecanografo" },
  { id: "pro-mov-5", tab: "Movimiento", name: "Cinta en movimiento", ref: "Estilos · Premium", desc: "Marquesina continua de avisos y ofertas con degradado de acento.", colors: ["#D6001C", "#FF6B6B", "#FFF1F1"], radius: "999", tip: "Texto corto y repetido; con «reducir movimiento» se queda centrada.", mode: "dark", v: "mov.marquesina" },
  { id: "pro-mov-6", tab: "Movimiento", name: "Lista por escalones", ref: "Estilos · Premium", desc: "Filas de vidrio que entran escalonadas, como algo que se ordena.", colors: ["#1F7A5A", "#8FD6B8", "#E9F5EF"], radius: "14", tip: "Checklists y subidas de archivo; cada escalón va 180 ms después.", mode: "light", v: "mov.escalera" }
];

SEED.push(...SEED_PRO);
