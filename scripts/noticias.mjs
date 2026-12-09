#!/usr/bin/env node
/**
 * Actualiza src/content/noticias.json con titulares recientes de ciberseguridad.
 *
 * Lee los RSS/Atom de FUENTES, se queda con lo publicado en los últimos DIAS días
 * y guarda título, fuente, fecha, un extracto corto y el enlace al original
 * (nunca el artículo completo). La página /noticias/ se genera a partir de ese
 * archivo al compilar.
 *
 * Lo ejecuta el flujo de GitHub Actions antes de compilar (una vez al día y en
 * cada push a main). Si una fuente falla se omite; si fallan todas, el archivo
 * no se toca y se publica lo que ya había.
 *
 * Uso: node scripts/noticias.mjs
 * Sin dependencias: solo Node 22 (fetch incluido).
 */
import fs from "node:fs";
import path from "node:path";

const SALIDA = path.join(process.cwd(), "src/content/noticias.json");
const DIAS = 45;
const POR_FUENTE = 8;
const POR_FUENTE_EN = 4; // el público lee en español: menos fuentes en inglés
const MAXIMO = 40;
const EXTRACTO = 220;

/** Fuentes. `idioma` se muestra en la página para avisar si el original está en inglés. */
const FUENTES = [
  { id: "incibe-empresas", nombre: "INCIBE · Empresas", idioma: "es", url: "https://www.incibe.es/empresas/avisos/feed", web: "https://www.incibe.es/empresas/avisos" },
  { id: "incibe-cert", nombre: "INCIBE-CERT", idioma: "es", url: "https://www.incibe.es/incibe-cert/alerta-temprana/avisos/feed", web: "https://www.incibe.es/incibe-cert/alerta-temprana/avisos" },
  { id: "unaaldia", nombre: "Una al Día (Hispasec)", idioma: "es", url: "https://unaaldia.hispasec.com/feed", web: "https://unaaldia.hispasec.com/" },
  { id: "segu-info", nombre: "Segu-Info", idioma: "es", url: "https://blog.segu-info.com.ar/feeds/posts/default", web: "https://blog.segu-info.com.ar/" },
  { id: "bleepingcomputer", nombre: "BleepingComputer", idioma: "en", url: "https://www.bleepingcomputer.com/feed/", web: "https://www.bleepingcomputer.com/" },
];

const ENTIDADES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

function decodificar(s) {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTIDADES[n.toLowerCase()] ?? m);
}

/** Texto plano: decodifica, quita etiquetas HTML y espacios de más. */
function texto(s) {
  let t = decodificar(s ?? "");
  t = decodificar(t.replace(/<[^>]*>/g, " ")); // el HTML suele venir escapado dos veces
  return t.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function etiqueta(bloque, nombre) {
  const m = bloque.match(new RegExp(`<${nombre}(?:\\s[^>]*)?>([\\s\\S]*?)</${nombre}>`, "i"));
  return m ? m[1] : "";
}

function enlaceAtom(bloque) {
  const links = [...bloque.matchAll(/<link\b([^>]*)\/?>/gi)].map((m) => m[1]);
  const alt = links.find((a) => /rel=["']alternate["']/i.test(a)) ?? links.find((a) => !/rel=/i.test(a));
  return alt?.match(/href=["']([^"']+)["']/i)?.[1] ?? "";
}

/** Solo https (http se sube a https), sin parámetros de seguimiento. "" si no es válido. */
function limpiarEnlace(u) {
  try {
    const url = new URL(decodificar(u.trim()));
    if (url.protocol === "http:") url.protocol = "https:";
    if (url.protocol !== "https:") return "";
    for (const k of [...url.searchParams.keys()]) if (/^utm_/i.test(k)) url.searchParams.delete(k);
    return url.toString();
  } catch {
    return "";
  }
}

function recortar(s, n) {
  if (s.length <= n) return s;
  const corte = s.slice(0, n);
  return corte.slice(0, corte.lastIndexOf(" ") > n * 0.6 ? corte.lastIndexOf(" ") : n).replace(/[\s,;:.–-]+$/, "") + "…";
}

function analizar(xml, fuente) {
  const esAtom = /<feed[\s>]/i.test(xml) && !/<rss[\s>]/i.test(xml);
  const bloques = [...xml.matchAll(esAtom ? /<entry[\s>][\s\S]*?<\/entry>/gi : /<item[\s>][\s\S]*?<\/item>/gi)].map((m) => m[0]);
  return bloques.map((b) => {
    const titulo = texto(etiqueta(b, "title"));
    const enlace = limpiarEnlace(esAtom ? enlaceAtom(b) : texto(etiqueta(b, "link")));
    const fechaTxt = esAtom
      ? etiqueta(b, "published") || etiqueta(b, "updated")
      : etiqueta(b, "pubDate") || etiqueta(b, "dc:date");
    const fecha = new Date(texto(fechaTxt));
    let resumen = texto(etiqueta(b, "description") || etiqueta(b, "summary") || etiqueta(b, "content"));
    // INCIBE repite el título y la fecha al inicio de la descripción.
    if (resumen.startsWith(titulo)) resumen = resumen.slice(titulo.length).trim();
    resumen = resumen.replace(/^[A-Za-zÁÉÍÓÚáéíóú]{3}, \d{2}\/\d{2}\/\d{4} - \d{2}:\d{2}\s*/, "");
    resumen = resumen.replace(/^Aviso\s+Recursos Afectados\s+/i, "Afecta a: ");
    resumen = resumen.replace(/\s*The post .* appeared first on .*$/i, "").replace(/[\s.]*\[(…|\.\.\.)\]\s*$/, "…");
    return {
      titulo: recortar(titulo, 200),
      enlace,
      fuente: fuente.id,
      fecha: Number.isNaN(fecha.getTime()) ? "" : fecha.toISOString(),
      resumen: recortar(resumen, EXTRACTO),
    };
  });
}

async function leer(fuente) {
  const ctrl = AbortSignal.timeout(20_000);
  const r = await fetch(fuente.url, {
    signal: ctrl,
    headers: { "User-Agent": "VestaSecurityNoticias/1.0 (+https://vestasecurity.date/noticias/)", Accept: "application/rss+xml, application/atom+xml, application/xml, text/xml" },
  });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const xml = await r.text();
  if (xml.length > 5_000_000) throw new Error("respuesta demasiado grande");
  return analizar(xml, fuente);
}

const limite = Date.now() - DIAS * 86_400_000;
const futuro = Date.now() + 86_400_000;
const vistos = new Set();
const items = [];
const estado = [];

for (const fuente of FUENTES) {
  try {
    const todos = await leer(fuente);
    const validos = todos
      .filter((i) => i.titulo && i.enlace && i.fecha)
      .filter((i) => {
        const t = Date.parse(i.fecha);
        return t >= limite && t <= futuro;
      })
      .filter((i) => {
        const clave = i.enlace.replace(/[?#].*$/, "");
        if (vistos.has(clave)) return false;
        vistos.add(clave);
        return true;
      })
      .sort((a, b) => b.fecha.localeCompare(a.fecha))
      .slice(0, fuente.idioma === "es" ? POR_FUENTE : POR_FUENTE_EN);
    items.push(...validos);
    estado.push(`${fuente.id}: ${validos.length} de ${todos.length}`);
  } catch (e) {
    estado.push(`${fuente.id}: ERROR ${e.message}`);
  }
}

console.log(estado.join("\n"));

if (items.length === 0) {
  console.warn("Ninguna fuente respondió con noticias recientes: se deja noticias.json como estaba.");
  process.exit(0);
}

// Más reciente primero; el mismo día, primero las de español.
const idioma = new Map(FUENTES.map((f) => [f.id, f.idioma]));
items.sort((a, b) => b.fecha.slice(0, 10).localeCompare(a.fecha.slice(0, 10))
  || (idioma.get(a.fuente) === "es" ? 0 : 1) - (idioma.get(b.fuente) === "es" ? 0 : 1)
  || b.fecha.localeCompare(a.fecha));
const datos = {
  actualizado: new Date().toISOString(),
  fuentes: FUENTES.map(({ id, nombre, idioma, web }) => ({ id, nombre, idioma, web })),
  items: items.slice(0, MAXIMO),
};
fs.writeFileSync(SALIDA, JSON.stringify(datos, null, 2) + "\n");
console.log(`Guardadas ${datos.items.length} noticias en ${path.relative(process.cwd(), SALIDA)}`);
