import type { Metadata, Viewport } from "next";
import "@fontsource-variable/montserrat/wght.css";
import "@fontsource-variable/space-grotesk/wght.css";
import "@fontsource-variable/source-serif-4/opsz.css";
import "@fontsource-variable/source-serif-4/opsz-italic.css";
import "@/styles/globals.css";
import { site } from "@/content/site";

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
 * El sitio usa un único tema claro.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-dvh">
        {/* Filtro «dibujo a lápiz» para las fotos (escala de grises + bordes + tono de papel). */}
        <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
          <filter id="lapiz" colorInterpolationFilters="sRGB">
            <feColorMatrix type="saturate" values="0" result="g" />
            <feGaussianBlur in="g" stdDeviation="0.5" result="gb" />
            <feConvolveMatrix in="gb" order="3" preserveAlpha="true" kernelMatrix="1 1 1 1 -8 1 1 1 1" result="edge" />
            <feComponentTransfer in="edge" result="lines">
              <feFuncR type="table" tableValues="1 0" />
              <feFuncG type="table" tableValues="1 0" />
              <feFuncB type="table" tableValues="1 0" />
            </feComponentTransfer>
            <feComponentTransfer in="gb" result="wash">
              <feFuncR type="linear" slope="0.4" intercept="0.52" />
              <feFuncG type="linear" slope="0.4" intercept="0.5" />
              <feFuncB type="linear" slope="0.4" intercept="0.46" />
            </feComponentTransfer>
            <feBlend in="wash" in2="lines" mode="multiply" />
          </filter>
        </svg>
        {children}
      </body>
    </html>
  );
}
