"use client";
/** Forja IA — Proveedor de tema */
import { useEffect } from "react";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { useForja } from "@/lib/forja/store";

/** Colores de la barra del navegador; los mismos que `viewport.themeColor`. */
const THEME_COLOR = { dark: "#07070C", light: "#F7F7FB" } as const;

/** `viewport.themeColor` solo sabe del tema del SISTEMA. Si eliges «Oscuro»
 * con el dispositivo en claro, la barra del navegador quedaba clara sobre
 * una app oscura: aquí las dos metas pasan a decir el tema que se ve. */
function ThemeColorSync() {
  const { resolvedTheme } = useTheme();
  useEffect(() => {
    if (resolvedTheme !== "dark" && resolvedTheme !== "light") return;
    for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
      meta.content = THEME_COLOR[resolvedTheme];
    }
  }, [resolvedTheme]);
  return null;
}

/** Preferencias de ambiente que viven en el store y se pintan como clase /
 * atributo en <html> (mismo mecanismo que el tema de next-themes):
 *  - `densidad-compacta` (A7): el CSS de globals.css reduce el padding de
 *    burbujas y filas con el token --densidad, solo en pantallas ≥768 px.
 *  - `data-contraste="alta"` (B3): overrides de contraste AAA en globals.css.
 * El acento no va aquí: lo aplica chat-app con `applyAccent` (páginas que
 * no son el chat también lo hacen por su cuenta). */
function PreferenciasUi() {
  const densidad = useForja((s) => s.settings.densidad ?? "comoda");
  const contraste = useForja((s) => s.settings.contraste ?? "normal");

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("densidad-compacta", densidad === "compacta");
    return () => root.classList.remove("densidad-compacta");
  }, [densidad]);

  useEffect(() => {
    const root = document.documentElement;
    if (contraste === "alta") root.dataset.contraste = "alta";
    else delete root.dataset.contraste;
    return () => {
      delete root.dataset.contraste;
    };
  }, [contraste]);

  return null;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      /* Por defecto se sigue al sistema: el oscuro forzado dejaba la app a
         contramano de quien tiene el dispositivo en claro. */
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <ThemeColorSync />
      <PreferenciasUi />
      {children}
    </NextThemesProvider>
  );
}
