import type { Metadata } from "next";

/** Íconos propios de la app Vesta (control parental): no usa el símbolo de Nebula Auditor. */
export const metadata: Metadata = {
  icons: {
    icon: [{ url: "/vesta-iconos/favicon.ico?v=3", sizes: "any" }, { url: "/vesta-iconos/icon.svg?v=3", type: "image/svg+xml" }],
    apple: "/vesta-iconos/apple-touch-icon.png?v=3",
  },
};

import { Shell } from "@/components/layout/Shell";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell locale="en">{children}</Shell>;
}
