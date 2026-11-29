/** Forja IA — Idioma del «shell» visible (función nueva B4).
 *
 * Diccionario ES/EN de las cadenas fijas de la interfaz: bienvenida,
 * compositor, barra móvil y cabecera de Ajustes. El CONTENIDO del chat
 * (lo que escribas y lo que responda el modelo) no pasa por aquí: cada
 * modelo habla en el idioma que le pida quien lo usa.
 *
 * El español es la fuente de la verdad: `ES` define las claves y `EN` las
 * declara con el mismo tipo (`Record<ClaveIdioma, string>`), así que añadir
 * una cadena en un idioma y olvidarla en el otro NO compila. El valor por
 * defecto de la app es «es»: salvo que el usuario cambie el selector de
 * Ajustes se ve exactamente lo de siempre (los tests E2E dependen de esos
 * textos, y los data-testid no se tocan en ningún caso).
 */
import { useForja } from "@/lib/forja/store";

export type Idioma = "es" | "en";

export const IDIOMAS: { id: Idioma; etiqueta: string }[] = [
  { id: "es", etiqueta: "Español" },
  { id: "en", etiqueta: "English" },
];

const ES = {
  // ——— Bienvenida (welcome.tsx) ———
  bienvenidaTitulo: "¿Qué quieres crear",
  bienvenidaTituloRemate: "hoy",
  bienvenidaSub:
    "Describe tu app o tu web y la ves nacer al lado. No hace falta ninguna IA: la diseña el equipo de Forja.",
  tienesClave: "¿Tienes una clave de IA?",
  conectarOpcional: "Conéctala (opcional)",
  pedirCambios: "para pedir cambios con tus palabras.",
  activar: "Activar",
  atajoCafeteria: "App para mi cafetería",
  atajoBarberia: "Web para mi barbería",
  atajoGimnasio: "App de gimnasio",
  atajoTienda: "Tienda de ropa",
  bibliotecaDiseno: "Biblioteca de diseño",
  continuar: "Continuar",
  modelosGratisHoy: "Modelos gratis de hoy",
  descifrarError: "Descifrar un error",
  atajosGrupo: "Atajos para empezar",
  skillsPie: "Skills · desarrollador, mentor, traductor…",
  // ——— Compositor (chat-input.tsx) ———
  placeholderMensaje: "Escribe tu mensaje…",
  mensajeAria: "Mensaje",
  enviarMensaje: "Enviar mensaje",
  detenerGeneracion: "Detener generación",
  masOpciones: "Más opciones",
  ocultarOpciones: "Ocultar opciones",
  // ——— Mascotas (mascotas.tsx, welcome.tsx) ———
  cambiarMascota: "Cambiar asistente",
  mascotasTitulo: "Elige tu asistente",
  mascotasSub: "Acompaña el saludo del chat y tu chip de asistente. Se guarda solo aquí.",
  mascotaFavorita: "Marcar como favorita",
  mascotaFavoritaQuitar: "Quitar de favoritas",
  usarEnMiChat: "Usar en mi chat",
  cancelar: "Cancelar",
  mascotaAplicada: ":nombre saluda en tu chat",
  // ——— Barra de acción del chat (barra-accion.tsx, referencia del usuario) ———
  barraTuIdea: "Tu idea",
  barraProyectos: "Proyectos",
  // ——— Barra móvil (mobile-nav.tsx) ———
  navegacionPrincipal: "Navegación principal",
  pestana: "Pestaña",
  pestanaCrear: "Crear",
  pestanaCerebro: "Cerebro",
  pestanaEstudio: "Estudio",
  pestanaEcosistema: "Ecosistema",
  // ——— Ajustes, cabecera (settings-dialog.tsx) ———
  ajustes: "Ajustes",
  ajustesDescripcion: "Todo se guarda solo en este dispositivo. Sin cuentas, sin nube.",
  tabClaves: "Claves",
  tabChat: "Chat",
  tabLook: "Look",
  tabDatos: "Datos",
  // ——— Ajustes, fila nueva + selectores de la pestaña Look ———
  idioma: "Idioma",
  densidad: "Densidad",
  densidadComoda: "Cómoda",
  densidadCompacta: "Compacta",
  densidadDesc: "Compacta reduce el aire de burbujas y listas en pantallas grandes.",
  contraste: "Contraste",
  contrasteNormal: "Normal",
  contrasteAlto: "Alto",
  contrasteDesc: "Alto sube los contrastes al máximo (AAA), en claro y en oscuro.",
  colorAcento: "Color de acento",
  misTemas: "Mis temas",
  nombreTema: "Nombre del tema",
  guardarTemaActual: "Guardar tema actual",
  aplicar: "Aplicar",
  borrar: "Borrar",
  temasTecho: "Máximo 12 temas: borra alguno para guardar otro.",
  temasVacios: "Todavía no hay temas guardados.",
} as const;

export type ClaveIdioma = keyof typeof ES;

/** EN debe cubrir EXACTAMENTE las mismas claves que ES: si falta una o sobra
 * una, este `Record` no compila. Los valores no son literales a propósito:
 * solo se leen como texto. */
const EN: Record<ClaveIdioma, string> = {
  // ——— Welcome ———
  bienvenidaTitulo: "What do you want to create",
  bienvenidaTituloRemate: "today",
  bienvenidaSub:
    "Describe your app or website and watch it come to life next to you. No AI needed: Forja's team designs it.",
  tienesClave: "Got an AI key?",
  conectarOpcional: "Connect it (optional)",
  pedirCambios: "to request changes in your own words.",
  activar: "Activate",
  atajoCafeteria: "App for my coffee shop",
  atajoBarberia: "Website for my barbershop",
  atajoGimnasio: "Gym workout app",
  atajoTienda: "Clothing store app",
  bibliotecaDiseno: "Design library",
  continuar: "Continue",
  modelosGratisHoy: "Today's free models",
  descifrarError: "Decipher an error",
  atajosGrupo: "Starter shortcuts",
  skillsPie: "Skills · developer, mentor, translator…",
  // ——— Composer ———
  placeholderMensaje: "Type your message…",
  mensajeAria: "Message",
  enviarMensaje: "Send message",
  detenerGeneracion: "Stop generating",
  masOpciones: "More options",
  ocultarOpciones: "Hide options",
  // ——— Assistant and mascots ———
  cambiarMascota: "Change assistant",
  mascotasTitulo: "Choose your assistant",
  mascotasSub: "Greets you in the chat and signs your assistant chip. Stored on this device only.",
  mascotaFavorita: "Mark as favorite",
  mascotaFavoritaQuitar: "Remove from favorites",
  usarEnMiChat: "Use in my chat",
  cancelar: "Cancel",
  mascotaAplicada: ":name greets in your chat now",
  barraTuIdea: "Your idea",
  barraProyectos: "Projects",
  // ——— Mobile nav ———
  navegacionPrincipal: "Main navigation",
  pestana: "Tab",
  pestanaCrear: "Create",
  pestanaCerebro: "Brain",
  pestanaEstudio: "Studio",
  pestanaEcosistema: "Ecosystem",
  // ——— Settings header ———
  ajustes: "Settings",
  ajustesDescripcion: "Everything is stored on this device only. No accounts, no cloud.",
  tabClaves: "Keys",
  tabChat: "Chat",
  tabLook: "Look",
  tabDatos: "Data",
  // ——— Settings, new row + Look selectors ———
  idioma: "Language",
  densidad: "Density",
  densidadComoda: "Comfy",
  densidadCompacta: "Compact",
  densidadDesc: "Compact tightens bubbles and lists on large screens.",
  contraste: "Contrast",
  contrasteNormal: "Normal",
  contrasteAlto: "High",
  contrasteDesc: "High raises contrast to AAA, in light and dark.",
  colorAcento: "Accent color",
  misTemas: "My themes",
  nombreTema: "Theme name",
  guardarTemaActual: "Save current theme",
  aplicar: "Apply",
  borrar: "Delete",
  temasTecho: "Maximum 12 themes: delete one to save another.",
  temasVacios: "No saved themes yet.",
};

const DICCIONARIO: Record<Idioma, Record<ClaveIdioma, string>> = { es: ES, en: EN };

/** Traduce una clave al idioma dado. La clave está cerrada por tipos, así
 * que esta función no puede recibir una cadena suelta del exterior. */
export function traducir(idioma: Idioma, clave: ClaveIdioma): string {
  return DICCIONARIO[idioma][clave];
}

/** Hook del shell: lee el idioma del settings store y devuelve `t(clave)`.
 * Ajustes viejos no traen el campo → «es» (comportamiento de siempre).
 * Cambiar el selector repinta al momento los cuatro ficheros que usan el
 * diccionario (welcome, chat-input, mobile-nav, settings). */
export function useIdioma() {
  const idioma = useForja((s) => s.settings.idioma ?? "es");
  return {
    idioma,
    t: (clave: ClaveIdioma): string => traducir(idioma, clave),
  };
}
