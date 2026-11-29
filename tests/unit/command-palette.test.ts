import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  accionesVisibles,
  esAtajoPaleta,
  normalizarTexto,
  puntuarAccion,
  type AccionPaleta,
} from "../../src/lib/forja/paleta-comandos";
import { ACCENTS } from "../../src/lib/forja/accent";

/* Paleta de comandos (función nueva B1).
 *
 * El repo prueba en entorno node (sin jsdom): lo que puede demostrarse de
 * VERDAD se prueba contra la lógica pura (`lib/forja/paleta-comandos.ts`) —
 * el atajo, el filtro tolerante a tildes y el orden estable — y lo que
 * necesita el DOM (que cmdk navegue, que Radix atrape el foco y cierre con
 * Escape) se vigila leyendo el fuente, igual que hacen pulido-visual y
 * accesibilidad-estática con su dominio. */

const RAIZ = join(import.meta.dirname, "../..");
const PALETA = readFileSync(join(RAIZ, "src/components/forja/command-palette.tsx"), "utf8");
const CHAT_APP = readFileSync(join(RAIZ, "src/components/forja/chat-app.tsx"), "utf8");
const CSS = readFileSync(join(RAIZ, "src/components/forja/command-palette.css"), "utf8");

const accion = (id: string, etiqueta: string, palabras?: string[]): AccionPaleta => ({
  id,
  etiqueta,
  grupo: "prueba",
  palabras,
  ejecutar: () => {},
});

describe("paleta de comandos — el atajo", () => {
  it("Ctrl+K y Cmd+K abren (sin Shift ni Alt)", () => {
    expect(esAtajoPaleta({ ctrlKey: true, metaKey: false, shiftKey: false, altKey: false, key: "k" })).toBe(true);
    expect(esAtajoPaleta({ ctrlKey: false, metaKey: true, shiftKey: false, altKey: false, key: "k" })).toBe(true);
    // mayúscula llega con Shift… que está vetado: Shift+K queda libre
    expect(esAtajoPaleta({ ctrlKey: true, metaKey: false, shiftKey: true, altKey: false, key: "K" })).toBe(false);
    expect(esAtajoPaleta({ ctrlKey: true, metaKey: false, shiftKey: false, altKey: true, key: "k" })).toBe(false);
  });

  it("sin modificador, o con otra tecla, no abre", () => {
    expect(esAtajoPaleta({ ctrlKey: false, metaKey: false, shiftKey: false, altKey: false, key: "k" })).toBe(false);
    expect(esAtajoPaleta({ ctrlKey: true, metaKey: false, shiftKey: false, altKey: false, key: "e" })).toBe(false);
    expect(esAtajoPaleta({ ctrlKey: false, metaKey: true, shiftKey: false, altKey: false, key: "p" })).toBe(false);
  });
});

describe("paleta de comandos — el filtro", () => {
  it("normaliza tildes y mayúsculas: «ÁMBAR» == «ambar»", () => {
    expect(normalizarTexto("Ámbar")).toBe("ambar");
    expect(normalizarTexto("Biblioteca de diseño")).toBe("biblioteca de diseno");
  });

  it("busca sin tildes y acierta también en las palabras clave", () => {
    const lista = [accion("a", "Cambiar acento: Ámbar"), accion("b", "Exportar chat a Markdown", ["descargar", "copia"])];
    expect(accionesVisibles(lista, "ambar").map((a) => a.id)).toEqual(["a"]);
    expect(accionesVisibles(lista, "descargar").map((a) => a.id)).toEqual(["b"]);
  });

  it("con búsqueda vacía lo muestra todo, en el orden de la lista", () => {
    const lista = [accion("a", "B"), accion("b", "A")];
    expect(accionesVisibles(lista, "").map((a) => a.id)).toEqual(["a", "b"]);
  });

  it("sin resultados devuelve vacío (el «Sin resultados» lo pinta el diálogo)", () => {
    expect(accionesVisibles([accion("a", "Nueva conversación")], "zzz-no-existo")).toEqual([]);
  });

  it("la puntuación ordena: acierto en etiqueta (1) antes que en palabra clave (0.5)", () => {
    const lista = [accion("palabra", "Otra cosa", ["tema"]), accion("etiqueta", "Tema claro/oscuro")];
    const orden = accionesVisibles(lista, "tema").map((a) => a.id);
    expect(orden).toEqual(["etiqueta", "palabra"]);
    expect(puntuarAccion("Tema claro/oscuro", "tema")).toBe(1);
    expect(puntuarAccion("Otra cosa", "tema", ["tema"])).toBe(0.5);
    expect(puntuarAccion("Otra cosa", "tema")).toBe(0);
  });
});

describe("paleta de comandos — el componente (contrato del fuente)", () => {
  it("es un diálogo accesible: Radix Dialog + aria-label + título oculto", () => {
    expect(PALETA).toContain("<Dialog open={open} onOpenChange={cambiarAbierto}>");
    expect(PALETA).toContain('aria-label="Paleta de comandos"');
    expect(PALETA).toContain("<DialogTitle>Paleta de comandos</DialogTitle>");
  });

  it("el cierre con Escape y la trampa de foco los aporta el diálogo (onOpenChange)", () => {
    // Radix Dialog: Escape llama al onOpenChange (cambiarAbierto) y el foco queda atrapado
    expect(PALETA).toMatch(/onOpenChange=\{cambiarAbierto\}/);
    expect(PALETA).toContain("from \"@/components/ui/dialog\"");
  });

  it("filtra con la lógica propia (shouldFilter=false) y agrupa por familia", () => {
    expect(PALETA).toContain("shouldFilter={false}");
    expect(PALETA).toContain("accionesVisibles(acciones, busqueda)");
    expect(PALETA).toContain("CommandGroup key={grupo}");
  });

  it("declara las acciones mínimas: conversación, exportar, tema, ajustes, biblioteca y modelo", () => {
    for (const presente of [
      '"Nueva conversación"',
      '"Buscar en conversaciones"',
      '"Exportar chat a Markdown"',
      '"Alternar tema claro/oscuro"',
      '"Abrir Ajustes"',
      '"Abrir Biblioteca de diseño"',
      '"Cambiar de modelo"',
    ]) {
      expect(PALETA, `falta la acción ${presente}`).toContain(presente);
    }
  });

  it("«Cambiar acento: <nombre>» genera una entrada por cada acento del catálogo", () => {
    expect(PALETA).toContain("ACCENTS.map");
    expect(PALETA).toContain("`Cambiar acento: ${a.name}`");
    // la acción aplica el acento elegido, no duplica lógica
    expect(PALETA).toContain("ejecutar: () => setSettings({ accent: a.id })");
    expect(ACCENTS.length).toBeGreaterThanOrEqual(30);
  });

  it("el modo lectura NO va en la paleta (A11 vive en el mensaje)", () => {
    expect(PALETA).not.toMatch(/modo lectura/i);
  });

  it("monta el atajo global vía esAtajoPaleta y alterna abierto/cerrado", () => {
    expect(PALETA).toContain("esAtajoPaleta(e)");
    expect(PALETA).toContain("cambiarAbierto(!open)");
    expect(PALETA).toContain('window.addEventListener("keydown", onKey)');
  });

  it("el CSS propio existe, se importa y no suelta hex: solo tokens", () => {
    expect(PALETA).toContain('import "./command-palette.css"');
    expect(CSS).toContain("var(--forja-acento)");
    expect(CSS).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
  });

  it("chat-app comparte las acciones existentes (no duplica exportar ni buscar)", () => {
    // la paleta recibe la MISMA callback que el atajo Ctrl+Shift+E
    expect(CHAT_APP).toContain("onExportarChat={exportarConversacion}");
    expect(CHAT_APP).toContain("onBuscarConversaciones={buscarConversaciones}");
    // el atajo global Ctrl+K ya no abre el selector de modelos directamente
    expect(CHAT_APP).not.toMatch(/mod && !e\.shiftKey && e\.key\.toLowerCase\(\) === "k"/);
  });
});
