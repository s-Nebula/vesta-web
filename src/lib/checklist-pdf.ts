/**
 * Informe PDF del checklist, generado en el navegador con jsPDF (sin servidor:
 * las respuestas no salen del equipo de la persona). Se carga con import()
 * solo al pulsar el botón, para no pesar en la página.
 *
 * Fuentes estándar de PDF (Helvetica, WinAnsi): admiten tildes, ñ, ¿, ¡, « » y ·,
 * pero no símbolos como ✓ o →; las casillas se dibujan con líneas.
 */
import { jsPDF } from "jspdf";
import type { Bloque } from "@/content/security/captacion";
import type { Analisis } from "@/lib/checklist-analisis";

const W = 210;
const H = 297;
const M = 18; // margen
const ANCHO = W - 2 * M;
const TINTA = "#17161f";
const GRIS = "#5f5d72";
const LINEA = "#e4e0f1";
const VIOLETA = "#6d5bc8";
const SITIO = "vestasecurity.date";

const cop = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });

export type DatosPdf = {
  checklist: Bloque[];
  marcados: boolean[];
  analisis: Analisis;
  negocio?: string;
  whatsapp: string; // enlace wa.me
  correo: string;
};

async function logo(): Promise<string | null> {
  try {
    const r = await fetch("/brand/nebula-simbolo-pdf.png");
    const b = await r.blob();
    return await new Promise((ok) => {
      const fr = new FileReader();
      fr.onload = () => ok(String(fr.result));
      fr.onerror = () => ok(null);
      fr.readAsDataURL(b);
    });
  } catch {
    return null;
  }
}

export async function generarPdf(d: DatosPdf): Promise<void> {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const img = await logo();
  const fecha = new Date().toLocaleDateString("es-CO", { day: "numeric", month: "long", year: "numeric" });
  let y = M;

  const color = (c: string) => doc.setTextColor(c);
  const fuente = (estilo: "normal" | "bold", tam: number) => {
    doc.setFont("helvetica", estilo);
    doc.setFontSize(tam);
  };
  /** Escribe un párrafo con ajuste de línea y devuelve la nueva y. */
  const parrafo = (texto: string, x: number, ancho: number, tam = 10, estilo: "normal" | "bold" = "normal", c = TINTA, interlinea = 1.4) => {
    fuente(estilo, tam);
    color(c);
    const lineas = doc.splitTextToSize(texto, ancho) as string[];
    const alto = (tam * 0.3528) * interlinea;
    for (const l of lineas) {
      doc.text(l, x, y + tam * 0.3528);
      y += alto;
    }
    return y;
  };
  const salto = (necesario: number) => {
    if (y + necesario > H - 22) {
      doc.addPage();
      y = M;
    }
  };
  const subtitulo = (t: string) => {
    salto(16);
    y += 3;
    fuente("bold", 12.5);
    color(TINTA);
    doc.text(t, M, y + 4.5);
    y += 8;
  };

  // Encabezado
  if (img) doc.addImage(img, "PNG", M, y - 1, 11, 11);
  fuente("bold", 13);
  color(TINTA);
  doc.text("NEBULA", M + (img ? 13.5 : 0), y + 6.5);
  const anchoMarca = doc.getTextWidth("NEBULA") + 1.8;
  fuente("normal", 13);
  color(VIOLETA);
  doc.text("Auditor", M + (img ? 13.5 : 0) + anchoMarca, y + 6.5);
  fuente("normal", 9);
  color(GRIS);
  doc.text("Informe de autoevaluación", W - M, y + 3, { align: "right" });
  doc.text(fecha, W - M, y + 8, { align: "right" });
  y += 14;
  doc.setDrawColor(LINEA);
  doc.line(M, y, W - M, y);
  y += 6;

  // Título
  parrafo("Checklist de seguridad", M, ANCHO, 22, "bold", TINTA, 1.2);
  if (d.negocio?.trim()) parrafo(d.negocio.trim(), M, ANCHO, 12, "normal", GRIS);
  y += 3;

  // Puntaje y nivel
  const a = d.analisis;
  doc.setFillColor("#f6f4fd");
  doc.setDrawColor(LINEA);
  fuente("normal", 9.5);
  const lineasNivel = (doc.splitTextToSize(a.nivel.texto, ANCHO - 64) as string[]).length;
  const altoCaja = Math.max(31, 17 + lineasNivel * 4.7 + 4);
  doc.roundedRect(M, y, ANCHO, altoCaja, 3, 3, "FD");
  fuente("bold", 30);
  color(TINTA);
  doc.text(`${a.puntaje}`, M + 8, y + 17);
  const anchoNum = doc.getTextWidth(`${a.puntaje}`);
  fuente("normal", 13);
  color(GRIS);
  doc.text(`de ${a.total}`, M + 9.5 + anchoNum, y + 17);
  fuente("normal", 8.5);
  doc.text("controles cumplidos", M + 8, y + 24);
  // Etiqueta del nivel
  fuente("bold", 10);
  const anchoEtiqueta = doc.getTextWidth(a.nivel.nombre) + 8;
  doc.setFillColor(a.nivel.color);
  doc.roundedRect(M + 58, y + 7, anchoEtiqueta, 7, 3.5, 3.5, "F");
  doc.setTextColor("#ffffff");
  doc.text(a.nivel.nombre, M + 62, y + 12);
  const yCaja = y;
  y = yCaja + 17;
  parrafo(a.nivel.texto, M + 58, ANCHO - 64, 9.5, "normal", TINTA, 1.35);
  y = Math.max(y, yCaja + altoCaja) + 2;

  // Por categoría
  subtitulo("Por categoría");
  for (const c of a.categorias) {
    salto(9);
    fuente("normal", 10);
    color(TINTA);
    doc.text(c.titulo, M, y + 4);
    const xb = M + 72;
    const anchoBarra = 60;
    doc.setFillColor("#ece9f6");
    doc.roundedRect(xb, y + 1.2, anchoBarra, 3.6, 1.8, 1.8, "F");
    if (c.marcados > 0) {
      doc.setFillColor(c.estado === "Completo" ? "#3c6a4f" : c.estado === "A medias" ? "#8a5a14" : "#a2434f");
      doc.roundedRect(xb, y + 1.2, (anchoBarra * c.marcados) / c.total, 3.6, 1.8, 1.8, "F");
    }
    fuente("normal", 9);
    color(GRIS);
    doc.text(`${c.marcados}/${c.total} · ${c.estado}`, W - M, y + 4, { align: "right" });
    y += 7;
  }

  // Prioridades
  if (a.prioridades.length) {
    subtitulo(a.prioridades.length === 1 ? "Tu prioridad" : `Tus ${a.prioridades.length} prioridades`);
    parrafo("Los pendientes más importantes, en orden. Empieza por el primero.", M, ANCHO, 9.5, "normal", GRIS);
    y += 1;
    a.prioridades.forEach((p, k) => {
      salto(18);
      doc.setFillColor(VIOLETA);
      doc.circle(M + 3.2, y + 3, 3.2, "F");
      fuente("bold", 9.5);
      doc.setTextColor("#ffffff");
      doc.text(String(k + 1), M + 3.2, y + 4.3, { align: "center" });
      parrafo(`${p.t} (control ${p.n})`, M + 10, ANCHO - 10, 10.5, "bold");
      parrafo(p.d, M + 10, ANCHO - 10, 9.5, "normal", GRIS);
      y += 2;
    });
  }

  // Recomendación
  const r = a.recomendacion;
  salto(48);
  subtitulo("Qué te recomiendo");
  if (r) {
    parrafo(r.motivo, M, ANCHO, 10);
    y += 2;
    doc.setDrawColor(VIOLETA);
    doc.setLineWidth(0.6);
    const y0 = y;
    y += 4;
    parrafo(r.servicio.name, M + 6, ANCHO - 12, 12, "bold");
    if (r.servicio.price > 0) parrafo(`${cop.format(r.servicio.price).replace(/\s/g, " ")} IVA incluido`, M + 6, ANCHO - 12, 9.5, "normal", VIOLETA);
    y += 1;
    parrafo(r.servicio.summary, M + 6, ANCHO - 12, 9.5, "normal", GRIS);
    y += 3;
    doc.line(M, y0, M, y);
    doc.setLineWidth(0.2);
    if (r.extra) {
      y += 3;
      parrafo(r.extra, M, ANCHO, 9.5, "normal", GRIS);
    }
  } else {
    parrafo("Cumples los 20 controles básicos. Para confirmar que de verdad protegen tu negocio, lo siguiente es una revisión desde afuera.", M, ANCHO, 10);
  }

  // Siguiente paso
  salto(31);
  y += 4;
  doc.setFillColor("#f6f4fd");
  const yp = y;
  doc.roundedRect(M, yp, ANCHO, 27, 3, 3, "F");
  y += 4;
  parrafo("Siguiente paso: diagnóstico gratuito", M + 6, ANCHO - 12, 11, "bold");
  parrafo("30 minutos por videollamada (o en persona en Santa Marta). Reviso tu web, tu dominio y tu correo desde afuera y te digo qué haría primero. Sin compromiso.", M + 6, ANCHO - 12, 9.5, "normal", GRIS);
  fuente("bold", 9.5);
  color(VIOLETA);
  doc.textWithLink("Agendar por WhatsApp", M + 6, y + 3.6, { url: d.whatsapp });
  const xCorreo = M + 6 + doc.getTextWidth("Agendar por WhatsApp") + 8;
  fuente("normal", 9.5);
  doc.textWithLink(d.correo, xCorreo, y + 3.6, { url: `mailto:${d.correo}` });
  y = yp + 27 + 4;

  // Checklist completo
  doc.addPage();
  y = M;
  parrafo("Tu checklist completo", M, ANCHO, 16, "bold", TINTA, 1.2);
  parrafo("Lo que marcaste como hecho y lo que queda pendiente.", M, ANCHO, 9.5, "normal", GRIS);
  let n = 0;
  for (const b of d.checklist) {
    subtitulo(b.titulo);
    for (const it of b.items) {
      const hecho = d.marcados[n];
      n++;
      const lineasDesc = (doc.splitTextToSize(it.d, ANCHO - 10) as string[]).length;
      salto(8 + lineasDesc * 4.6);
      // Casilla
      doc.setLineWidth(0.35);
      if (hecho) {
        doc.setFillColor("#3c6a4f");
        doc.setDrawColor("#3c6a4f");
        doc.roundedRect(M, y + 0.6, 4.4, 4.4, 0.9, 0.9, "FD");
        doc.setDrawColor("#ffffff");
        doc.setLineWidth(0.6);
        doc.lines(
          [
            [1.0, 1.0],
            [1.9, -2.2],
          ],
          M + 1.0,
          y + 2.9,
        );
      } else {
        doc.setDrawColor("#a2434f");
        doc.roundedRect(M, y + 0.6, 4.4, 4.4, 0.9, 0.9, "S");
      }
      doc.setLineWidth(0.2);
      parrafo(`${n}. ${it.t}`, M + 8, ANCHO - 8, 10, "bold", hecho ? TINTA : "#a2434f");
      parrafo(it.d, M + 8, ANCHO - 8, 9, "normal", GRIS, 1.35);
      y += 1.6;
    }
  }

  // Pie en todas las páginas
  const paginas = doc.getNumberOfPages();
  for (let p = 1; p <= paginas; p++) {
    doc.setPage(p);
    doc.setDrawColor(LINEA);
    doc.line(M, H - 16, W - M, H - 16);
    fuente("normal", 7.5);
    color(GRIS);
    doc.text(`${SITIO} · FORBIDDEN S.A.S. (Nebula Auditor) · NIT 901.653.270-2`, M, H - 11);
    doc.text("Análisis orientativo basado en tus respuestas. No reemplaza una auditoría.", M, H - 7.5);
    doc.text(`${p} / ${paginas}`, W - M, H - 11, { align: "right" });
  }

  const slug = (d.negocio ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
  doc.save(`informe-seguridad${slug ? `-${slug}` : ""}.pdf`);
}
