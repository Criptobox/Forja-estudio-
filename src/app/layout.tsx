import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/forja/theme-provider";
import { AvisoCuota } from "@/components/forja/aviso-cuota";

// Fuentes autoalojadas (paquete «geist»): el build ya no depende de que
// fonts.googleapis.com responda, y la PWA las sirve desde su propio origen.
const geistSans = GeistSans;
const geistMono = GeistMono;

const APP_NAME = "Forja IA";
const APP_DESCRIPTION =
  "Tu hub premium de IA: chat con GPT, Claude, Gemini, DeepSeek y más usando tus propias APIs. Sin cuentas, sin límites, sin restricciones.";

export const metadata: Metadata = {
  applicationName: APP_NAME,
  title: {
    default: `${APP_NAME} — Chat sin límites con tus modelos de IA`,
    template: `%s · ${APP_NAME}`,
  },
  description: APP_DESCRIPTION,
  keywords: ["IA", "chat", "AiHubMix", "OpenAI", "Claude", "Gemini", "DeepSeek", "PWA", "asistente"],
  authors: [{ name: "Forja IA" }],
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: APP_NAME,
  },
  formatDetection: { telephone: false },
  icons: {
    icon: [
      { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/forja-icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: APP_NAME,
    description: APP_DESCRIPTION,
    type: "website",
    siteName: APP_NAME,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Sin maximumScale ni userScalable: bloquear el zoom deja fuera a quien lo
  // necesita para leer. El zoom automático de iOS al enfocar se evita con
  // campos de 16px en iOS (globals.css), no prohibiendo ampliar.
  viewportFit: "cover",
  themeColor: [
    // v4.71.3 (auditoría): antes #07070C/#F7F7FB, colores que no existían en
    // la app — el tema real es #0b0d12 (obsidiana) y #f1ede7 (arena). Con el
    // color real, el marco del navegador y la PWA dejan de parecer de otra app.
    { media: "(prefers-color-scheme: dark)", color: "#0b0d12" },
    { media: "(prefers-color-scheme: light)", color: "#f1ede7" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {/* Fondo aurora de marca (v3.32): existía en CSS desde hacía
            versiones pero nadie lo renderizaba. Tres brillos lentos
            (violeta, cian, rosa) que no tocan nada más y se apagan solos
            con prefers-reduced-motion. */}
        <div className="aurora" aria-hidden="true">
          <i />
        </div>
        {/* Primer foco de la página: con teclado, saltar la cabecera y la
            barra lateral y caer en el contenido (#contenido es el <main>). */}
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:shadow-lg focus:ring-2 focus:ring-ring"
        >
          Saltar al contenido
        </a>
        <ThemeProvider>
          {children}
          {/* Cuota de localStorage llena: aviso visible en vez del error
              tragado en silencio que tenía antes (auditoría v4.71.3). */}
          <AvisoCuota />
          <Toaster position="top-center" richColors closeButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
