import type { Metadata, Viewport } from "next";
import "@fontsource-variable/montserrat/wght.css";
import "@fontsource-variable/space-grotesk/wght.css";
import "@fontsource-variable/source-serif-4/opsz.css";
import "@fontsource-variable/source-serif-4/opsz-italic.css";
import "@/styles/globals.css";
import { site } from "@/content/site";
import { TEMA_SCRIPT } from "@/components/layout/TemaBoton";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // El título por defecto y applicationName son la marca de la consultoría (sitio principal).
  // La plantilla sigue usando site.name ("Vesta Security") para las páginas de la app parental.
  title: { default: "Nebula Auditor · Ciberseguridad para pequeños negocios", template: `%s · ${site.name}` },
  description:
    "Auditorías de seguridad y pruebas de penetración para pequeños negocios en Santa Marta y toda Colombia. También, Vesta: protección digital familiar para Android.",
  applicationName: "Nebula Auditor",
  authors: [{ name: "FORBIDDEN S.A.S." }],
  formatDetection: { telephone: false, email: false, address: false },
  // Íconos de Nebula Auditor (símbolo «Horizonte», ver Marca/kit). Las páginas de la app
  // Vesta (control parental) declaran los suyos en (es)/layout.tsx y en/layout.tsx.
  icons: {
    icon: [{ url: "/favicon.ico?v=4", sizes: "48x48" }, { url: "/icon.svg?v=4", type: "image/svg+xml" }],
    apple: "/apple-touch-icon.png?v=4",
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

/**
 * The document is Spanish by default; English pages wrap their content in
 * lang="en" (see components/layout/Shell.tsx) and declare hreflang alternates.
 *
 * TEMA_SCRIPT pone data-tema="oscuro" en <html> antes de pintar si el visitante eligió
 * el modo oscuro; por eso <html> lleva suppressHydrationWarning.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: TEMA_SCRIPT }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
