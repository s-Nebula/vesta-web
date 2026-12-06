import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nebula Auditor",
    short_name: "Nebula",
    description: "Ciberseguridad y pruebas de penetración para pequeños negocios. Una marca de FORBIDDEN S.A.S.",
    start_url: "/",
    display: "browser",
    background_color: "#0E1014",
    theme_color: "#0E1014",
    lang: "es",
    icons: [
      { src: "/icon-192.png?v=3", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png?v=3", sizes: "512x512", type: "image/png" },
      { src: "/icon.svg?v=3", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
