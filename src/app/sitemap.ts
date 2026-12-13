import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { docHref, href, locales, type DocKey, type PageKey } from "@/i18n";
import { actualizado } from "@/lib/noticias";

export const dynamic = "force-static";

const pages: PageKey[] = ["home", "platform", "features", "mission", "downloads", "help", "docs", "deleteAccount"];
const docs: DocKey[] = ["terms", "privacy", "guide"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-22");
  const entry = (paths: Record<"es" | "en", string>, priority: number) =>
    locales.map((l) => ({
      url: `${site.url}${paths[l]}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages: { es: `${site.url}${paths.es}`, en: `${site.url}${paths.en}` } },
    }));
  const security = [
    { url: `${site.url}/`, lastModified: new Date("2026-11-26"), changeFrequency: "monthly" as const, priority: 1 },
    { url: `${site.url}/servicios/`, lastModified: new Date("2026-11-26"), changeFrequency: "monthly" as const, priority: 0.9 },
    ...["/aplicaciones/", "/aplicaciones/financial-security/", "/aplicaciones/nebula-pdf/", "/aplicaciones/nebula-defender/", "/aplicaciones/nebula-defender/terminos/", "/aplicaciones/nebula-defender/privacidad/", "/aplicaciones/financial-security/politica-de-datos/"].map((u) => ({
      url: `${site.url}${u}`,
      lastModified: new Date("2026-11-27"),
      changeFrequency: "monthly" as const,
      priority: /politica|terminos|privacidad/.test(u) ? 0.5 : 0.85,
    })),
    { url: `${site.url}/checklist-seguridad/`, lastModified: new Date("2026-12-08"), changeFrequency: "monthly" as const, priority: 0.85 },
    { url: `${site.url}/ciberseguridad-santa-marta/`, lastModified: new Date("2026-12-09"), changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${site.url}/contacto/`, lastModified: new Date("2026-12-09"), changeFrequency: "yearly" as const, priority: 0.7 },
    { url: `${site.url}/noticias/`, lastModified: new Date(actualizado), changeFrequency: "daily" as const, priority: 0.6 },
  ];
  return [
    ...security,
    ...pages.flatMap((p) => entry({ es: href("es", p), en: href("en", p) }, 0.8)),
    ...docs.flatMap((d) => entry({ es: docHref("es", d), en: docHref("en", d) }, 0.6)),
  ];
}
