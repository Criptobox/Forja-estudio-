import { describe, it, expect, beforeEach } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { useMascotaPendiente } from "../../src/lib/forja/mascota-pendiente";
import { traducir } from "../../src/lib/forja/idioma";

/* Barra de acción del chat (v4.80, referencia del usuario).
 *
 * La referencia mostraba la cápsula «Cancelar / Usar en mi chat» FLOTANDO
 * encima de la barra inferior y tapando «Tu idea» y «Proyectos» («se ve
 * superpuesto»). Aquí: la barra es UNA fila flex (shrink-0 + min-w-0 +
 * truncate) donde el solape es geométricamente imposible, la confirmación
 * de mascota sale del diálogo y vive en esa barra, y «Tu idea»/«Proyectos»
 * quedan siempre alcanzables.
 *
 * Entorno node (sin jsdom): la lógica pura (store pendiente, idiomas) se
 * prueba de verdad; el layout y el flujo React se vigilan leyendo el fuente,
 * igual que pulido-visual o command-palette. */

const RAIZ = join(import.meta.dirname, "../..");
const BARRA = readFileSync(join(RAIZ, "src/components/forja/barra-accion.tsx"), "utf8");
const MASCOTAS = readFileSync(join(RAIZ, "src/components/forja/mascotas.tsx"), "utf8");
const CHAT_APP = readFileSync(join(RAIZ, "src/components/forja/chat-app.tsx"), "utf8");
const CSS = readFileSync(join(RAIZ, "src/app/globals.css"), "utf8");

describe("store de mascota pendiente", () => {
  beforeEach(() => {
    useMascotaPendiente.getState().poner(null);
  });

  it("empieza sin nada pendiente", () => {
    expect(useMascotaPendiente.getState().id).toBeNull();
  });

  it("poner(id) deja la selección pendiente y poner(null) la limpia", () => {
    useMascotaPendiente.getState().poner("tofu");
    expect(useMascotaPendiente.getState().id).toBe("tofu");
    useMascotaPendiente.getState().poner(null);
    expect(useMascotaPendiente.getState().id).toBeNull();
  });

  it("cambiar de opinión sobrescribe el pendiente (no acumula)", () => {
    useMascotaPendiente.getState().poner("lumen");
    useMascotaPendiente.getState().poner("michi");
    expect(useMascotaPendiente.getState().id).toBe("michi");
  });
});

describe("barra de acción: anti-solape por construcción", () => {
  it("los botones laterales no encogen y la cápsula cede el espacio", () => {
    // laterales fijos…
    expect(BARRA).toContain("shrink-0");
    // …y cápsula que cede con min-w-0 + flex-1 y botones truncados
    expect(BARRA).toContain("min-w-0 flex-1");
    expect(BARRA).toContain("truncate");
  });

  it("con pantalla estrecha las etiquetas laterales se ocultan antes de pisar", () => {
    expect(BARRA).toContain("max-[400px]:hidden");
  });

  it("la cápsula ya NO vive dentro del diálogo de mascotas", () => {
    // el solape de la referencia venía de flotar la cápsula sobre la barra:
    // ahora la cápsula es parte de la barra y el diálogo solo elige
    expect(MASCOTAS).not.toContain("forja-capsula-accion");
    expect(BARRA).toContain("forja-capsula-accion");
  });
});

describe("barra de acción: acciones", () => {
  it("«Tu idea» lleva el foco al compositor (textarea data-compositor)", () => {
    expect(BARRA).toContain('querySelector<HTMLTextAreaElement>("[data-compositor]")');
  });

  it("«Proyectos» abre el Estudio de diseño (/forja)", () => {
    expect(BARRA).toContain('router.push("/forja")');
  });

  it("la barra está montada en el chat, fuera del modo foco", () => {
    expect(CHAT_APP).toContain("<BarraAccion />");
    expect(CHAT_APP).toContain("!focusMode && <BarraAccion />");
  });
});

describe("barra de acción: flujo de confirmación", () => {
  it("el diálogo deja la mascota pendiente y se cierra (sin confirmar dentro)", () => {
    expect(MASCOTAS).toContain("elegirPendiente");
    expect(MASCOTAS).toContain("ponerPendiente(id)");
    expect(MASCOTAS).toContain("onOpenChange(false)");
  });

  it("«Usar en mi chat» aplica la mascota y limpia el pendiente", () => {
    expect(BARRA).toContain('setSettings({ mascota: def.id })');
    expect(BARRA).toContain("ponerPendiente(null)");
    expect(BARRA).toContain('t("usarEnMiChat")');
    expect(BARRA).toContain('t("cancelar")');
  });
});

describe("barra de acción: movimiento e idiomas", () => {
  it("el movimiento de la barra respeta prefers-reduced-motion", () => {
    // las reglas viven dentro del bloque no-preference (patrón del repo)
    const bloque = CSS.slice(CSS.indexOf("prefers-reduced-motion: no-preference"));
    expect(bloque).toContain(".forja-barra-accion");
    expect(bloque).toContain(".forja-ba-icono");
  });

  it("las claves nuevas existen en español e inglés", () => {
    expect(traducir("es", "barraTuIdea")).toBe("Tu idea");
    expect(traducir("es", "barraProyectos")).toBe("Proyectos");
    expect(traducir("en", "barraTuIdea")).toBe("Your idea");
    expect(traducir("en", "barraProyectos")).toBe("Projects");
    // y las que reutiliza la cápsula siguen ahí
    expect(traducir("es", "usarEnMiChat")).toBe("Usar en mi chat");
    expect(traducir("es", "cancelar")).toBe("Cancelar");
  });
});
