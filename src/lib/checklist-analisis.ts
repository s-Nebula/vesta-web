/**
 * Análisis simplificado del checklist de seguridad (/checklist-seguridad/gracias/).
 *
 * Función pura: recibe el checklist y qué controles marcó la persona, y devuelve
 * puntaje, nivel, estado por categoría, prioridades y el servicio recomendado.
 * La usan la página (resumen en vivo) y el PDF. Las marcas nunca salen del
 * navegador de la persona.
 */
import type { Bloque } from "@/content/security/captacion";

export type Servicio = { id: string; name: string; price: number; summary: string };

/** Servicio que resuelve los pendientes de cada categoría, en el orden del checklist. */
const SERVICIO_POR_CATEGORIA: Record<string, string> = {
  "Correo del negocio": "express",
  "Contraseñas y accesos": "oficina",
  "Equipos y red": "red",
  "Página web": "express",
  "Copias de seguridad y personas": "oficina",
};

export type Nivel = { nombre: string; texto: string; color: string };

export function nivel(puntaje: number, total: number): Nivel {
  if (puntaje >= total)
    return {
      nombre: "Excelente",
      color: "#3c6a4f",
      texto: "Tienes los controles básicos. El siguiente paso es comprobar que de verdad funcionan: una revisión desde afuera confirma lo que ves desde adentro.",
    };
  if (puntaje >= 15)
    return {
      nombre: "Buena base",
      color: "#5944c2",
      texto: "Tienes la mayoría de los controles. Cierra los pendientes y estarás mejor protegido que la mayoría de los pequeños negocios.",
    };
  if (puntaje >= 10)
    return {
      nombre: "Riesgo medio",
      color: "#8a5a14",
      texto: "Tienes lo básico a medias. Un ataque común, como un correo falso o una contraseña filtrada, todavía puede causarte un daño real.",
    };
  return {
    nombre: "Riesgo alto",
    color: "#a2434f",
    texto: "A tu negocio le faltan protecciones básicas. Estás expuesto a los ataques más comunes, los que no necesitan a un experto.",
  };
}

export type EstadoCategoria = { titulo: string; marcados: number; total: number; estado: "Completo" | "A medias" | "Débil" };

export type Analisis = {
  puntaje: number;
  total: number;
  nivel: Nivel;
  categorias: EstadoCategoria[];
  /** Las tres primeras pendientes, en el orden del checklist (que ya va por prioridad). */
  prioridades: { n: number; t: string; d: string }[];
  recomendacion: { servicio: Servicio; motivo: string; extra?: string } | null;
};

export function analizar(checklist: Bloque[], marcados: boolean[], servicios: Record<string, Servicio>): Analisis {
  const total = checklist.reduce((n, b) => n + b.items.length, 0);
  let i = 0;
  const pendientes: { n: number; t: string; d: string }[] = [];
  const categorias: EstadoCategoria[] = checklist.map((b) => {
    let m = 0;
    for (const it of b.items) {
      if (marcados[i]) m++;
      else pendientes.push({ n: i + 1, t: it.t, d: it.d });
      i++;
    }
    const estado = m === b.items.length ? "Completo" : m >= b.items.length / 2 ? "A medias" : "Débil";
    return { titulo: b.titulo, marcados: m, total: b.items.length, estado };
  });
  const puntaje = total - pendientes.length;

  // La categoría con más pendientes decide el servicio; si empatan, gana la que va primero.
  let recomendacion: Analisis["recomendacion"] = null;
  const peor = categorias.reduce<EstadoCategoria | null>((a, c) => (c.marcados < c.total && (!a || c.total - c.marcados > a.total - a.marcados) ? c : a), null);
  if (peor) {
    const servicio = servicios[SERVICIO_POR_CATEGORIA[peor.titulo] ?? "express"];
    const faltan = peor.total - peor.marcados;
    const web = categorias.find((c) => c.titulo === "Página web");
    recomendacion = servicio ? {
      servicio,
      motivo: `Tu mayor pendiente está en «${peor.titulo}»: te ${faltan === 1 ? "falta 1 control" : `faltan ${faltan} controles`} de ${peor.total}.`,
      extra:
        web && web.total - web.marcados >= 2 && servicios.tienda
          ? `Si vendes por internet, mira también ${servicios.tienda.name}: una prueba a tu tienda como la haría un atacante.`
          : undefined,
    } : null;
  }

  return { puntaje, total, nivel: nivel(puntaje, total), categorias, prioridades: pendientes.slice(0, 3), recomendacion };
}
