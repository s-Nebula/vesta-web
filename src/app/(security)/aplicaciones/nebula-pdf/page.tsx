import { ArrowUpRight, Download } from "lucide-react";
import { Head, securityMeta } from "@/components/security/parts";
import { JsonLd } from "@/lib/seo";
import { site, company } from "@/content/site";
import { nebulaPdf } from "@/content/apps";

/** AAAA-MM-DD → «9 de diciembre de 2026». */
const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("es-CO", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const metadata = securityMeta(
  "Nebula PDF · Traduce libros de ciberseguridad sin romper los comandos",
  "App para Android que traduce PDF conservando el diseño y la portada. Deja en inglés exploits, payloads, comandos y nombres de herramientas. Traducción en el teléfono.",
  "/aplicaciones/nebula-pdf/",
);

const ACCENT = "#A99BEB";
/** El mismo lila, oscurecido para texto sobre fondo claro (contraste AA). */
const ACCENT_TEXT = "var(--nebula-pdf-texto)"; // #5A47B0 en claro, #B9ADF0 en oscuro (globals.css)

const features: [string, string][] = [
  ["Mismo diseño", "El texto traducido se escribe en la misma posición, con el mismo tamaño, color y tipo de letra aproximado. Imágenes, gráficos y fondos no se tocan."],
  ["Portadas originales", "La portada, la portadilla y la contraportada se quedan como en el libro. Puedes cambiarlo antes de traducir."],
  ["Ocho idiomas", "Inglés, español, portugués, francés, italiano, alemán, catalán y neerlandés, en cualquier dirección."],
  ["Modo ciberseguridad", "Un glosario editable con más de 200 términos (exploit, payload, reverse shell, Burp Suite, Mimikatz…) que no se traducen. También puedes fijar tu propia traducción de una palabra."],
  ["Código intacto", "Los bloques en letra monoespaciada, las líneas de comandos y el código fuente se copian tal cual."],
  ["Detección automática", "Se conservan IPs, URLs, correos, rutas de Unix y Windows, claves de registro, CVE/CWE, técnicas MITRE ATT&CK, opciones de comandos, siglas, hashes y nombres de funciones."],
  ["Libros largos", "La traducción corre en segundo plano con una notificación de progreso. Puedes pausar y continuar donde ibas, o traducir solo unas páginas."],
  ["PDF escaneados", "Si una página es solo imagen, la app reconoce el texto (OCR) y escribe la traducción encima."],
];

const steps: [string, string][] = [
  ["Análisis de cada página", "Se leen los glifos con su posición, tamaño, fuente y color, y se agrupan en párrafos, títulos, celdas, listas y bloques de código. Se detectan columnas y sangrías."],
  ["Protección de términos", "Antes de traducir, los términos técnicos se cambian por marcadores que el traductor no toca, y luego se restauran. El código no pasa por el traductor."],
  ["Traducción en el teléfono", "Cada bloque se traduce con Google ML Kit en el dispositivo. Cada idioma se descarga una sola vez y ocupa unos 30 MB."],
  ["Reescritura de la página", "Se quita solo el texto traducido, sin tocar el código, las imágenes ni los gráficos, y la traducción se escribe en el mismo lugar."],
];

const limits = [
  "La traducción automática es buena pero no perfecta: revisa el resultado en textos legales o para publicar.",
  "El texto traducido usa fuentes estándar (Helvetica, Times y Courier), así que el aspecto es parecido pero no idéntico.",
  "Si una página tiene poco espacio libre, la letra traducida puede quedar algo más pequeña.",
  "Las páginas giradas se dejan sin traducir y los PDF con contraseña de apertura no se pueden abrir.",
];

const shots: [string, string, string][] = [
  ["elegir", "Elige el libro", "Pantalla de Nebula PDF con un libro elegido, los idiomas inglés y español, el rango de páginas y la opción de no traducir portadas"],
  ["progreso", "Sigue el avance", "Pantalla de Nebula PDF traduciendo la página 19 de 48, con el botón Pausar"],
  ["lista", "Ábrelo o compártelo", "Pantalla de Nebula PDF con la traducción lista y los botones Abrir, Guardar y Compartir"],
];

/** Captura real de la app dentro de un marco de teléfono. */
function Phone({ name, alt, eager = false }: { name: string; alt: string; eager?: boolean }) {
  return (
    <div className="overflow-hidden rounded-[2.2rem] border-[7px] border-[#17151f] bg-[#17151f] shadow-2xl shadow-black/30">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/img/seguridad/nebula-pdf-${name}-720.webp`}
        srcSet={`/img/seguridad/nebula-pdf-${name}-360.webp 360w, /img/seguridad/nebula-pdf-${name}-720.webp 720w`}
        sizes="(min-width: 640px) 300px, 80vw"
        width={720}
        height={1600}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        className="block h-auto w-full rounded-[1.75rem]"
      />
    </div>
  );
}

/** Antes y después: lo que se traduce y lo que no. */
function BeforeAfter() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="sx-panel p-6">
        <p className="sx-label !text-mist">Original</p>
        <p className="mt-4 leading-relaxed">
          Start a listener with <code className="sx-mono text-violet-200">nc -lvnp 4444</code> and send the <b>reverse shell</b> payload through the vulnerable
          parameter. Then use <b>Mimikatz</b> to dump the hashes.
        </p>
      </div>
      <div className="sx-panel p-6" style={{ borderColor: `${ACCENT}55` }}>
        <p className="sx-label" style={{ color: ACCENT_TEXT }}>
          Nebula PDF
        </p>
        <p className="mt-4 leading-relaxed">
          Inicia un listener con <code className="sx-mono text-violet-200">nc -lvnp 4444</code> y envía el <b style={{ color: ACCENT_TEXT }}>payload</b> de{" "}
          <b style={{ color: ACCENT_TEXT }}>reverse shell</b> por el parámetro vulnerable. Luego usa <b style={{ color: ACCENT_TEXT }}>Mimikatz</b> para extraer los{" "}
          <b style={{ color: ACCENT_TEXT }}>hashes</b>.
        </p>
      </div>
      <p className="text-[0.88rem] text-dim md:col-span-2">
        En lila, lo que el glosario deja en inglés. El comando se copia tal cual. Ejemplo ilustrativo; la traducción real depende del modelo de ML Kit.
      </p>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Nebula PDF",
          operatingSystem: "Android 8.0+",
          applicationCategory: "UtilitiesApplication",
          softwareVersion: nebulaPdf.version,
          downloadUrl: `${site.url}${nebulaPdf.apk}`,
          offers: { "@type": "Offer", price: 0, priceCurrency: "COP" },
          publisher: { "@type": "Organization", name: company.legalName, url: site.url },
        }}
      />

      {/* Portada */}
      <section className="relative overflow-hidden border-b border-night-600">
        <div className="sx-wrap relative grid items-center gap-14 pb-16 pt-16 md:pb-24 md:pt-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="flex flex-wrap items-center gap-2">
              <span className="sx-chip" style={{ borderColor: `${ACCENT}66`, color: ACCENT_TEXT }}>
                Aplicaciones · Traductor de PDF
              </span>
              {nebulaPdf.beta && <span className="sx-chip">Beta</span>}
            </p>
            <h1 className="sx-display mt-7">
              Traduce libros de hacking <span className="sx-em-hero" style={{ color: ACCENT_TEXT }}>sin romper los comandos</span>
            </h1>
            <p className="sx-lead mt-7 max-w-xl">
              Nebula PDF toma un PDF (un artículo, un manual o un libro entero) y genera el mismo PDF en español u otro idioma: mismas páginas,
              misma portada, mismas imágenes y tablas. Los exploits, los payloads y los nombres de herramientas se quedan en inglés, como deben estar.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#descargar" className="sx-btn text-[#0e1014]" style={{ background: ACCENT }}>
                <Download aria-hidden="true" className="size-4" /> Descargar para Android
              </a>
              <a href={nebulaPdf.repo} target="_blank" rel="noopener noreferrer" className="sx-btn sx-btn-ghost">
                Código en GitHub <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-[17.5rem]">
              <Phone name="oscuro" alt="Nebula PDF en modo oscuro, con un libro listo para traducir de inglés a español" eager />
            </div>
          </div>
        </div>
      </section>

      {/* La app */}
      <section className="border-b border-night-600 py-20 md:py-24">
        <div className="sx-wrap">
          <Head label="La app" title="Tres pasos y listo" />
          <ol className="mt-12 grid gap-10 sm:grid-cols-3">
            {shots.map(([name, label, alt]) => (
              <li key={name} className="mx-auto w-full max-w-[17.5rem]">
                <Phone name={name} alt={alt} />
                <p className="mt-4 text-center font-semibold">{label}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Antes / después */}
      <section className="py-20 md:py-24">
        <div className="sx-wrap">
          <Head
            label="Modo ciberseguridad"
            title={
              <>
                Lo técnico se queda en inglés
              </>
            }
            lead="Un traductor normal convierte «reverse shell» en «concha inversa» y rompe los comandos. Nebula PDF los protege antes de traducir."
          />
          <div className="mt-12">
            <BeforeAfter />
          </div>
        </div>
      </section>

      {/* Características */}
      <section className="border-y border-night-600 bg-night-950/60 py-20 md:py-24">
        <div className="sx-wrap">
          <Head label="Qué hace" title="Pensado para libros técnicos" />
          <dl className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map(([t, d]) => (
              <div key={t} className="sx-panel p-6">
                <dt className="sx-h3 !text-[1.15rem]" style={{ color: t === "Modo ciberseguridad" ? ACCENT_TEXT : undefined }}>
                  {t}
                </dt>
                <dd className="mt-2 text-[0.93rem] leading-relaxed text-mist">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="py-20 md:py-24">
        <div className="sx-wrap grid gap-14 lg:grid-cols-12">
          <Head
            className="lg:col-span-5"
            label="Por dentro"
            title={
              <>
                Tu PDF nunca sale del teléfono
              </>
            }
            lead="La traducción y el OCR se hacen en el dispositivo. La app solo usa internet para descargar cada idioma la primera vez."
          />
          <ol className="lg:col-span-7">
            {steps.map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[3.2rem_1fr] gap-4 border-t border-night-600 py-6 last:border-b">
                <span className="sx-mono pt-1 text-sm" style={{ color: ACCENT_TEXT }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[1.1rem] font-semibold tracking-[-0.015em]">{t}</h3>
                  <p className="mt-1 text-mist">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Descargar */}
      <section id="descargar" className="scroll-mt-24 pb-20 md:pb-24">
        <div className="sx-wrap grid gap-5 lg:grid-cols-12">
          <div className="sx-panel p-8 md:p-10 lg:col-span-7" style={{ borderColor: `${ACCENT}55` }}>
            <p className="sx-label" style={{ color: ACCENT_TEXT }}>
              Descargar
            </p>
            <h2 className="sx-h2 mt-4">Nebula PDF {nebulaPdf.version}</h2>
            <p className="mt-3 text-mist">
              Android 8.0 o superior · APK de {nebulaPdf.sizeMb} MB · Gratis · Publicada el {formatDate(nebulaPdf.date)}
            </p>
            <a href={nebulaPdf.apk} className="sx-btn mt-7 text-[#0e1014]" style={{ background: ACCENT }}>
              <Download aria-hidden="true" className="size-4" /> Descargar APK
            </a>
            <p className="sx-mono mt-6 text-[0.8rem] text-dim">SHA-256</p>
            <p className="sx-mono mt-1 break-all text-[0.85rem] text-mist">{nebulaPdf.sha256}</p>
            <p className="sx-mono mt-4 text-[0.8rem] text-dim">Certificado de firma (SHA-256)</p>
            <p className="sx-mono mt-1 break-all text-[0.85rem] text-mist">{nebulaPdf.certSha256}</p>
            <p className="mt-6 border-l pl-4 text-[0.95rem] text-mist" style={{ borderColor: ACCENT }}>
              Versión firmada por FORBIDDEN S.A.S. Si tienes la 1.0.0 o la 1.0.1, esta no se instala encima porque la firma
              cambió. Guarda o comparte antes tus traducciones, desinstala la app e instala la 1.1.0: al desinstalar se borra
              lo que haya dentro.
            </p>
          </div>
          <div className="sx-panel p-8 md:p-10 lg:col-span-5">
            <p className="sx-label !text-mist">Limitaciones conocidas</p>
            <ul className="mt-5 space-y-3 text-[0.92rem] leading-relaxed text-mist">
              {limits.map((l) => (
                <li key={l} className="flex gap-3">
                  <span aria-hidden="true" className="sx-mono text-xs" style={{ color: ACCENT_TEXT }}>
                    !
                  </span>
                  {l}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

    </>
  );
}
