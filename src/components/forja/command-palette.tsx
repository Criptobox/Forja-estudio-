"use client";
/** Forja IA — Paleta de comandos (función nueva B1).
 *
 * Se abre con Ctrl/Cmd+K (atajo global que antes abría solo el selector de
 * modelos: ahora la paleta ES la puerta, y «Cambiar de modelo» sigue
 * dentro, a un Enter de distancia). Filtra por texto sin depender de
 * tildes, navega con flechas, ejecuta con Enter y cierra con Escape —
 * la navegación y la trampa de foco las pone cmdk + Radix (ui/command),
 * aquí solo se elige qué se puede hacer y con qué clases se pinta.
 *
 * La lógica FILTRABLE vive en `lib/forja/paleta-comandos.ts` (pura, sin
 * DOM) para que el test unitario la pruebe de verdad y no de oídas.
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import { useTheme } from "next-themes";
import {
  Check,
  Download,
  LayoutGrid,
  MessageSquarePlus,
  MoonStar,
  Palette,
  Search,
  Settings,
  Sparkles,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command";
import { ACCENTS } from "@/lib/forja/accent";
import { useForja } from "@/lib/forja/store";
import { accionesVisibles, esAtajoPaleta, type AccionPaleta } from "@/lib/forja/paleta-comandos";
import type { LucideIcon } from "lucide-react";
import "./command-palette.css";

export function PaletaComandos({
  open,
  onOpenChange,
  onBuscarConversaciones,
  onExportarChat,
  onAbrirAjustes,
  onAbrirBiblioteca,
  onCambiarModelo,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  /** abre el panel donde se buscan sesiones (hoja lateral en móvil, foco al buscador) */
  onBuscarConversaciones: () => void;
  /** exporta la conversación activa a Markdown (la misma acción de Ctrl+Shift+E) */
  onExportarChat: () => void;
  onAbrirAjustes: () => void;
  onAbrirBiblioteca: () => void;
  /** abre el selector de modelos (el destino histórico de Ctrl/Cmd+K) */
  onCambiarModelo: () => void;
}) {
  const createSession = useForja((s) => s.createSession);
  const setSettings = useForja((s) => s.setSettings);
  const accentActual = useForja((s) => s.settings.accent);
  const { resolvedTheme, setTheme } = useTheme();

  const [busqueda, setBusqueda] = useState("");

  /** Cambia el estado del diálogo y, al cerrar, deja la búsqueda limpia:
   * la próxima apertura abre sin filtros (evento, no efecto). */
  const cambiarAbierto = useCallback(
    (v: boolean) => {
      if (!v) setBusqueda("");
      onOpenChange(v);
    },
    [onOpenChange]
  );

  // Atajo global: Ctrl/Cmd+K abre (y cierra, por toggle). El listener vive
  // aquí para que el componente sea autocontenido: montado siempre, escucha
  // siempre. Sin Shift ni Alt: Shift+K queda libre (ver esAtajoPaleta).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!esAtajoPaleta(e)) return;
      e.preventDefault();
      cambiarAbierto(!open);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, cambiarAbierto]);

  const acciones = useMemo<AccionPaleta[]>(
    () => [
      {
        id: "nueva-conversacion",
        grupo: "Conversación",
        etiqueta: "Nueva conversación",
        palabras: ["sesion", "chat", "lienzo"],
        ejecutar: () => createSession(),
      },
      {
        id: "buscar-conversaciones",
        grupo: "Conversación",
        etiqueta: "Buscar en conversaciones",
        palabras: ["sesiones", "historial", "buscar"],
        ejecutar: onBuscarConversaciones,
      },
      {
        id: "exportar-chat",
        grupo: "Conversación",
        etiqueta: "Exportar chat a Markdown",
        atajo: "Ctrl+Shift+E",
        palabras: ["descargar", "copia", "markdown"],
        ejecutar: onExportarChat,
      },
      {
        id: "cambiar-modelo",
        grupo: "Conversación",
        etiqueta: "Cambiar de modelo",
        palabras: ["modelo", "ia", "proveedor"],
        ejecutar: onCambiarModelo,
      },
      {
        id: "alternar-tema",
        grupo: "Apariencia",
        etiqueta: "Alternar tema claro/oscuro",
        palabras: ["tema", "claro", "oscuro", "dark", "light"],
        ejecutar: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
      },
      ...ACCENTS.map(
        (a): AccionPaleta => ({
          id: `acento-${a.id}`,
          grupo: "Acento",
          etiqueta: `Cambiar acento: ${a.name}`,
          palabras: ["color", "tema", a.id],
          ejecutar: () => setSettings({ accent: a.id }),
        })
      ),
      {
        id: "abrir-ajustes",
        grupo: "Paneles",
        etiqueta: "Abrir Ajustes",
        palabras: ["configuracion", "claves", "preferencias"],
        ejecutar: onAbrirAjustes,
      },
      {
        id: "abrir-biblioteca",
        grupo: "Paneles",
        etiqueta: "Abrir Biblioteca de diseño",
        palabras: ["bloques", "paletas", "letras", "tinta"],
        ejecutar: onAbrirBiblioteca,
      },
    ],
    [createSession, onBuscarConversaciones, onExportarChat, onCambiarModelo, onAbrirAjustes, onAbrirBiblioteca, setSettings, resolvedTheme, setTheme]
  );

  const visibles = useMemo(() => accionesVisibles(acciones, busqueda), [acciones, busqueda]);

  /** agrupa conservando el orden del array (Map respeta la inserción) */
  const grupos = useMemo(() => {
    const mapa = new Map<string, AccionPaleta[]>();
    for (const a of visibles) {
      const lista = mapa.get(a.grupo) ?? [];
      lista.push(a);
      mapa.set(a.grupo, lista);
    }
    return [...mapa.entries()];
  }, [visibles]);

  return (
    <Dialog open={open} onOpenChange={cambiarAbierto}>
      <DialogContent
        className="overflow-hidden p-0"
        aria-label="Paleta de comandos"
        data-testid="paleta-comandos"
        showCloseButton={false}
      >
        {/* Título oculto para lectores: Radix lo cuelga como aria-labelledby
         * del diálogo; el aria-label de arriba dice lo mismo por si acaso. */}
        <DialogHeader className="sr-only">
          <DialogTitle>Paleta de comandos</DialogTitle>
          <DialogDescription>
            Escribe para filtrar, muévete con las flechas y ejecuta con Enter. Escape cierra.
          </DialogDescription>
        </DialogHeader>

        {/* shouldFilter=false: el filtrado es cosa de paleta-comandos.ts
         * (normaliza tildes); cmdk solo aporta navegación y selección. */}
        <Command shouldFilter={false} loop>
          <CommandInput
            placeholder="Escribe un comando o busca…"
            value={busqueda}
            onValueChange={setBusqueda}
            aria-label="Filtrar comandos"
          />
          <CommandList>
            <CommandEmpty>Sin resultados para tu búsqueda.</CommandEmpty>
            {grupos.map(([grupo, lista]) => (
              <CommandGroup key={grupo} heading={grupo}>
                {lista.map((a) => {
                  const Icono = iconoDe(a.id);
                  const activo = a.id.startsWith("acento-") && accentActual === a.id.slice("acento-".length);
                  return (
                    <CommandItem
                      key={a.id}
                      value={a.id}
                      onSelect={() => {
                        cambiarAbierto(false);
                        a.ejecutar();
                      }}
                      className="gap-2.5"
                    >
                      <Icono className="size-4 shrink-0 text-forja-acento" aria-hidden />
                      <span className="min-w-0 flex-1 truncate">{a.etiqueta}</span>
                      {activo && <Check className="size-3.5 shrink-0 text-forja-acento" aria-hidden />}
                      {a.atajo && <CommandShortcut>{a.atajo}</CommandShortcut>}
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}

/** Icono por familia de acción: se deduce del id, sin estado extra. */
function iconoDe(id: string): LucideIcon {
  if (id === "nueva-conversacion") return MessageSquarePlus;
  if (id === "buscar-conversaciones") return Search;
  if (id === "exportar-chat") return Download;
  if (id === "cambiar-modelo") return Sparkles;
  if (id === "alternar-tema") return MoonStar;
  if (id.startsWith("acento-")) return Palette;
  if (id === "abrir-ajustes") return Settings;
  return LayoutGrid;
}
