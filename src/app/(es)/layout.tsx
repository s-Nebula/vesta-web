import type { Metadata } from "next";

/** Íconos propios de la app Vesta (control parental): no usa el símbolo de Nebula Auditor. */
export const metadata: Metadata = {
  icons: {
    icon: [{ url: "/vesta-iconos/favicon.ico?v=3", sizes: "any" }, { url: "/vesta-iconos/icon.svg?v=3", type: "image/svg+xml" }],
    apple: "/vesta-iconos/apple-touch-icon.png?v=3",
  },
};

import { SecurityHeader } from "@/components/layout/SecurityHeader";
import { SecurityFooter } from "@/components/layout/SecurityFooter";
import { VestaAppBar } from "@/components/layout/AppBar";

/**
 * Páginas en español de la app Vesta (control parental): marco común de
 * Vesta Security y, debajo, la barra y los colores propios de la app.
 * Las páginas en inglés (/en/) conservan su propia cabecera.
 */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="es">
      <SecurityHeader />
      <VestaAppBar />
      <main id="contenido" className="bg-ivory text-ink">
        {children}
      </main>
      <SecurityFooter />
    </div>
  );
}
