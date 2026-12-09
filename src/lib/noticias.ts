/**
 * Noticias de ciberseguridad de otras fuentes (titular, extracto y enlace al original).
 * El archivo src/content/noticias.json lo regenera scripts/noticias.mjs; ver docs/NOTICIAS.md.
 */
import datos from "@/content/noticias.json";

export type Fuente = { id: string; nombre: string; idioma: string; web: string };
export type Noticia = { titulo: string; enlace: string; fuente: string; fecha: string; resumen: string };

const fuentes = new Map<string, Fuente>((datos.fuentes as Fuente[]).map((f) => [f.id, f]));

export const actualizado: string = datos.actualizado;
export const listaFuentes: Fuente[] = datos.fuentes as Fuente[];

export function noticias(): (Noticia & { origen: Fuente })[] {
  return (datos.items as Noticia[])
    .filter((n) => fuentes.has(n.fuente) && n.enlace.startsWith("https://"))
    .map((n) => ({ ...n, origen: fuentes.get(n.fuente)! }));
}

/** Fecha y hora en Colombia. */
export function fechaCo(iso: string, conHora = false) {
  return new Date(iso).toLocaleDateString("es-CO", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Bogota",
    ...(conHora ? { hour: "numeric", minute: "2-digit" } : {}),
  });
}
