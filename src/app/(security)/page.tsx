import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ChecklistBand, ContactBand, Head, Ribbon, ServiceCard, SxFaq, securityMeta } from "@/components/security/parts";
import { stepIcons } from "@/components/security/illustrations";
import { NebulosaHex } from "@/components/security/NebulosaHex";
import { PasosLinea } from "@/components/security/PasosLinea";
import { Revela } from "@/components/security/Revela";
import { JsonLd } from "@/lib/seo";
import { fechaCo, noticias } from "@/lib/noticias";
import { site, company } from "@/content/site";
import { apps } from "@/content/apps";
import { certifications, faq, formatCop, marca, segments, services, sinIva, steps } from "@/content/security";

const desde = Math.min(...services.filter((s) => s.price > 0).map((s) => s.price));

export const metadata = securityMeta(
  "Nebula Auditor · Ciberseguridad para pequeños negocios en Santa Marta y Colombia",
  `Auditorías de seguridad y pruebas de penetración para comercios, tiendas en línea, consultorios y startups. Precios fijos desde ${formatCop(sinIva(desde))} + IVA. Diagnóstico gratuito.`,
  "/",
  true,
);

const schema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: marca,
  legalName: company.legalName,
  url: site.url,
  email: company.email,
  telephone: company.phone,
  priceRange: "$$",
  areaServed: { "@type": "Country", name: "Colombia" },
  address: { "@type": "PostalAddress", addressLocality: "Santa Marta", addressRegion: "Magdalena", addressCountry: "CO" },
  makesOffer: services
    .filter((s) => s.price > 0)
    .map((s) => ({ "@type": "Offer", name: s.name, price: s.price, priceCurrency: "COP", url: `${site.url}/servicios/#${s.id}` })),
};

const ribbon = [
  "Red Segura para Comercios",
  "OWASP Top 10",
  "Tienda en Línea Segura",
  "SPF · DKIM · DMARC",
  "Reglas de Firebase",
  "Ley 1581 de 2012",
  "Pentest Android",
  "Oficina Protegida",
  "Revisión de código",
];

/** Estándares y metodologías internacionales en los que se apoya cada servicio. */
const estandares = [
  ["PTES · NIST SP 800-115", "La estructura de todo pentest: preparación, reconocimiento, explotación e informe."],
  ["OWASP WSTG · ASVS · API Top 10", "La lista de chequeo para páginas web, tiendas en línea y APIs."],
  ["OWASP MASVS · MASTG", "Qué verificar y cómo probarlo en aplicaciones móviles."],
  ["CIS Controls v8", "Controles mínimos para redes y oficinas: Red Segura y Oficina Protegida."],
  ["CVSS 3.1 (FIRST)", "Cómo califico la gravedad de cada hallazgo, igual en todos los informes."],
  ["CWE (MITRE)", "Clasificación estándar del tipo de falla, para que tu técnico la ubique rápido."],
];

const orden = "nebula web tienda-ejemplo.co";
const lineas: [string, string][] = [
  ["rutas encontradas", "214"],
  ["formularios con pago", "3"],
  ["probando la lógica del carrito", "12 casos"],
];

/** Un hallazgo de ejemplo, con el formato real de los informes, que se «escribe» al cargar. */
function InformeVivo() {
  return (
    <figure className="sx-panel relative overflow-hidden p-0 shadow-[0_8px_24px_rgb(0_0_0/0.06)] dark:shadow-none">
      <div className="flex items-center justify-between border-b border-night-600 px-5 py-3">
        <span className="sx-mono text-[0.8rem] text-dim">informe · tienda-ejemplo.co</span>
        <span className="sx-mono text-[0.8rem] text-dim max-sm:hidden">autorización NA-2026-031</span>
      </div>
      <div className="sx-mono space-y-1.5 border-b border-night-600 bg-night-900 px-5 py-4 text-[0.82rem]">
        <p className="text-haze">
          <span className="text-dim">$ </span>
          <span className="iv-orden" style={{ ["--n" as string]: orden.length }}>
            {orden}
          </span>
        </p>
        {lineas.map(([k, v], i) => (
          <p key={k} className="iv-linea flex justify-between gap-4 text-mist" style={{ ["--i" as string]: i }}>
            <span>{k}</span>
            <span className="shrink-0 tabular-nums text-haze">{v}</span>
          </p>
        ))}
      </div>
      <div className="iv-hallazgo space-y-4 px-5 py-5">
        <div className="flex items-center justify-between gap-4">
          <span className="sx-mono text-[0.8rem] text-violet-300">Hallazgo NA-07</span>
          <span className="inline-flex items-center gap-2 text-[0.82rem] font-medium text-[#a3302a] dark:text-[#f3a7a7]">
            <span className="size-1.5 rounded-full bg-[#d9473f] dark:bg-[#f07a7a]" /> Alta · CVSS 8.1
          </span>
        </div>
        <div className="iv-medidor h-1 overflow-hidden rounded-full bg-night-700" aria-hidden="true">
          <span className="block h-full w-[81%] rounded-full bg-[#d9473f] dark:bg-[#f07a7a]" />
        </div>
        <p className="text-[1.08rem] font-medium leading-snug">El cupón de bienvenida se puede aplicar varias veces en el mismo pedido</p>
        <dl className="grid grid-cols-[5.5rem_1fr] gap-x-4 gap-y-2.5 text-[0.88rem]">
          <dt className="sx-mono text-[0.8rem] text-dim">Impacto</dt>
          <dd className="text-mist">Un pedido de $96.000 se pagó en $12.000</dd>
          <dt className="sx-mono text-[0.8rem] text-dim">Evidencia</dt>
          <dd className="sx-mono text-[0.84rem] text-haze">POST /checkout · coupon=BIENVENIDA ×8</dd>
          <dt className="sx-mono text-[0.8rem] text-dim">Corrección</dt>
          <dd className="text-mist">Validar el cupón en el servidor y marcarlo como usado al confirmar el pago</dd>
        </dl>
      </div>
      <figcaption className="border-t border-night-600 px-5 py-3 text-[0.82rem] text-dim">Así se ve un hallazgo en tus informes. Ejemplo ilustrativo</figcaption>
    </figure>
  );
}

export default function Page() {
  const featured = services.filter((s) => s.featured);
  const ultimas = noticias().slice(0, 3);

  return (
    <>
      <JsonLd data={schema} />

      {/* Portada */}
      <section className="relative overflow-hidden">
        <NebulosaHex className="absolute inset-0 size-full" />
        <div className="sx-wrap relative grid items-center gap-12 pb-16 pt-16 md:pt-24 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h1 className="sx-display">
              Encuentro las fallas de tu negocio <span className="sx-em-hero">antes que un delincuente</span>
            </h1>
            <p className="sx-lead mt-7 max-w-xl">
              Reviso tu WiFi, tu página web, tu tienda en línea, tu correo o tu app como lo haría un atacante, con autorización y sin detener tu
              operación. Te entrego qué encontré, qué tan grave es y cómo corregirlo, en palabras que se entienden.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/checklist-seguridad/" className="sx-btn sx-btn-primary">
                Haz el test de seguridad gratis <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link href="/servicios/" className="sx-btn sx-btn-ghost">
                Servicios y precios
              </Link>
            </div>
            <p className="sx-mono mt-4 text-[0.8rem] text-dim">20 preguntas · 15 minutos · puntaje e informe en PDF</p>
          </div>
          <div className="lg:col-span-5">
            <InformeVivo />
          </div>
        </div>

        {/* Datos reales, no métricas de relleno */}
        <div className="sx-wrap relative pb-10">
          <dl className="grid grid-cols-2 border-t border-night-600 md:grid-cols-4">
            {[
              [formatCop(sinIva(desde)), `+ IVA (${formatCop(desde)} en total), el servicio más económico, con precio cerrado`],
              ["OSWE · PNPT · eJPT", "certificaciones internacionales en pruebas de penetración"],
              ["60 días", "para la nueva prueba incluida, cuando corrijas"],
              ["0", "pruebas sin autorización firmada (Ley 1273 de 2009)"],
            ].map(([k, v], i) => (
              <div key={k} className={`py-7 pr-6 ${i > 0 ? "md:border-l md:border-night-600 md:pl-6" : ""} ${i % 2 ? "border-l border-night-600 pl-6 md:pl-6" : ""}`}>
                <dt className="text-[1.45rem] font-medium tabular-nums tracking-[-0.02em] md:text-[1.75rem]">{k}</dt>
                <dd className="mt-2 text-[0.86rem] leading-snug text-mist">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Ribbon words={ribbon} />

      {/* Para quién */}
      <section className="py-20 md:py-28">
        <div className="sx-wrap">
          <Revela>
          <Head
            label="Para quién"
            title={
              <>
                ¿A cuál se parece tu negocio?
              </>
            }
            lead="Cada tipo de negocio tiene un riesgo típico. Empieza por el que más se parece al tuyo."
          />
          </Revela>
          <Revela as="ol" escalonado className="mt-12 grid gap-4 md:grid-cols-2">
            {segments.map((seg, i) => {
              const pick = services.find((s) => s.id === seg.pick)!;
              return (
                <li key={seg.id} className="sx-panel flex flex-col overflow-hidden">
                  <div className="relative aspect-[16/7] overflow-hidden border-b border-night-600">
                    <img
                      src={`/img/seguridad/${seg.id}-960.webp`}
                      srcSet={`/img/seguridad/${seg.id}-480.webp 480w, /img/seguridad/${seg.id}-960.webp 960w`}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      alt={seg.alt}
                      width={960}
                      height={640}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-8">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="sx-h3">{seg.name}</h3>
                      <span className="sx-mono text-xs text-dim">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <p className="mt-1 text-[0.88rem] text-dim">{seg.who}</p>
                    <p className="mt-4 flex-1 leading-relaxed text-mist">{seg.risk}</p>
                    <Link href={`/servicios/#${pick.id}`} className="sx-arrow mt-6">
                      {pick.name} <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                  </div>
                </li>
              );
            })}
          </Revela>
        </div>
      </section>

      {/* Servicios destacados */}
      <section className="border-y border-night-600 bg-night-950/60 py-20 md:py-28">
        <div className="sx-wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Head
              label="Servicios"
              title={
                <>
                  Precio cerrado, sin sorpresas
                </>
              }
              lead="Alcance y entregables definidos desde el principio. Estos son los que más piden los pequeños negocios."
            />
            <Link href="/servicios/" className="sx-arrow">
              Los 9 servicios <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <Revela escalonado className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {featured.map((s, i) => (
              <ServiceCard key={s.id} s={s} index={i} />
            ))}
          </Revela>
        </div>
      </section>

      {/* Cómo trabajo */}
      <section className="py-20 md:py-28">
        <div className="sx-wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
          <Head
            label="Cómo trabajo"
            title={
              <>
                Del primer mensaje al informe, en 1 a 3 semanas
              </>
            }
            lead="Siempre con autorización por escrito. Si encuentro algo crítico durante las pruebas, te aviso ese mismo día."
          />
          <figure className="mt-10 overflow-hidden rounded-2xl border border-night-600 max-lg:hidden">
            <img
              src="/img/seguridad/trabajo-960.webp"
              srcSet="/img/seguridad/trabajo-480.webp 480w, /img/seguridad/trabajo-960.webp 960w"
              sizes="(min-width: 1024px) 40vw, 100vw"
              alt="Manos escribiendo código en un portátil"
              width={960}
              height={640}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
          </figure>
          </div>
          <div className="lg:col-span-7 lg:pt-2">
            <PasosLinea pasos={steps} iconos={stepIcons.map((Icon, i) => <Icon key={i} className="size-[18px]" strokeWidth={1.5} />)} />
          </div>
        </div>
      </section>

      {/* Metodología y estándares */}
      <section className="border-t border-night-600 py-20 md:py-28">
        <div className="sx-wrap">
          <Revela>
          <Head
            label="Metodología y estándares"
            title="Trabajo con estándares reconocidos"
            lead="No improviso: cada servicio sigue metodologías internacionales y cumple la ley colombiana. Son marcos de trabajo, no una certificación ISO."
          />
          </Revela>
          <Revela as="ul" escalonado className="mt-12 grid gap-x-12 md:grid-cols-2">
            {estandares.map(([name, desc]) => (
              <li key={name} className="grid gap-1 border-t border-night-600 py-5 sm:grid-cols-[14rem_1fr] sm:gap-6">
                <h3 className="sx-mono text-[0.88rem] font-medium text-haze">{name}</h3>
                <p className="text-[0.95rem] leading-relaxed text-mist">{desc}</p>
              </li>
            ))}
          </Revela>
          <p className="mt-8 text-[0.92rem] text-mist">
            Además cumplo la <b>Ley 1273 de 2009</b> (ninguna prueba sin autorización firmada) y la{" "}
            <b>Ley 1581 de 2012</b> sobre protección de datos. Mira la{" "}
            <Link href="/politica-de-tratamiento-de-datos/" className="sx-link">
              política de tratamiento de datos
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Quién soy */}
      <section className="pb-20 md:pb-28">
        <div className="sx-wrap">
          <div className="sx-glass grid gap-12 p-8 md:p-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="sx-label">Quién está detrás</p>
              <h2 className="sx-h2 mt-4">
                Hola, soy Nebula
              </h2>
              <div className="sx-lead mt-6 space-y-4">
                <p>
                  Soy especialista en seguridad ofensiva, ingeniero de software y profesional en comercio internacional. Como desarrollador, leo
                  el código y entiendo cómo se construyó tu sistema: así encuentro los fallos de lógica que los escáneres automáticos no ven.
                </p>
                <p>
                  Empiezo con pequeños negocios porque son los que más ataques reciben y los que menos acceso tienen a una auditoría seria. Cuando
                  escribes, hablas directamente conmigo.
                </p>
              </div>
            </div>
            <div className="lg:col-span-6">
              <h3 className="sx-label">Certificaciones</h3>
              <ul className="mt-4">
                {certifications.map((c) => (
                  <li key={c.name} className="grid grid-cols-[5.5rem_1fr] gap-4 border-t border-night-600 py-4">
                    <span className="text-[1.25rem] font-medium">{c.name}</span>
                    <div>
                      <p className="text-[0.95rem]">
                        {c.full} <span className="text-mist">· {c.issuer}</span>
                      </p>
                      <p className="text-[0.86rem] text-mist">{c.focus}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <a href="https://github.com/s-Nebula" target="_blank" rel="noopener noreferrer" className="sx-arrow mt-4">
                Mi código en GitHub <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Aplicaciones */}
      <section className="border-y border-night-600 bg-night-950/60 py-20 md:py-28">
        <div className="sx-wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Head
              label="Aplicaciones"
              title={
                <>
                  Construyo lo que audito
                </>
              }
              lead="Tres aplicaciones propias, en uso real, diseñadas con la seguridad que reviso en las de mis clientes."
            />
            <Link href="/aplicaciones/" className="sx-arrow">
              Ver aplicaciones <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <Revela as="ul" escalonado className="mt-12 grid gap-4 lg:grid-cols-3">
            {apps.map((a) => (
              <li key={a.id}>
                <Link href={a.href} className="sx-panel group flex h-full flex-col p-7 transition-colors hover:border-night-500">
                  <div className="flex items-center gap-3.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={a.logo} alt="" width={44} height={44} className="size-11 rounded-xl" />
                    <div>
                      <p className="text-[1.15rem] font-medium">{a.name}</p>
                      <p className="text-[0.88rem] text-dim">{a.kind}</p>
                    </div>
                  </div>
                  <p className="mt-6 leading-relaxed text-mist">{a.summary}</p>
                  <p className="mt-5 flex-1 border-l-2 pl-4 text-[0.9rem] leading-relaxed" style={{ borderColor: a.accent }}>
                    {a.security}
                  </p>
                  <p className="sx-mono mt-6 flex items-center justify-between text-[0.82rem] text-dim">
                    {a.platform}
                    <ArrowUpRight aria-hidden="true" className="size-4 text-mist transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </p>
                </Link>
              </li>
            ))}
          </Revela>
        </div>
      </section>

      {/* Noticias */}
      {ultimas.length > 0 && (
        <section className="py-20 md:py-28">
          <div className="sx-wrap">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <Head
                label="Noticias"
                title={
                  <>
                    Lo que está pasando en ciberseguridad
                  </>
                }
              />
              <Link href="/noticias/" className="sx-arrow">
                Todas las noticias <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <ul className="mt-12 grid gap-10 md:grid-cols-3">
              {ultimas.map((n) => (
                <li key={n.enlace} className="border-t border-night-500 pt-5">
                  <p className="sx-mono text-[0.8rem] text-dim">
                    {fechaCo(n.fecha)} · {n.origen.nombre}
                  </p>
                  <h3 className="mt-3 text-[1.2rem] font-medium leading-snug">
                    <a href={n.enlace} target="_blank" rel="noopener noreferrer nofollow" className="transition-colors hover:text-violet-300">
                      {n.titulo}
                      <ArrowUpRight aria-hidden="true" className="ml-1 inline size-4 align-baseline text-dim" />
                    </a>
                  </h3>
                  {n.resumen && <p className="mt-3 text-[0.92rem] leading-relaxed text-mist">{n.resumen}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Preguntas */}
      <section className="border-t border-night-600 py-20 md:py-28">
        <div className="sx-wrap grid gap-12 lg:grid-cols-12">
          <Head
            className="lg:col-span-4"
            label="Preguntas frecuentes"
            title={
              <>
                Antes de escribirme
              </>
            }
          />
          <div className="lg:col-span-8">
            <SxFaq items={faq.slice(0, 5)} />
          </div>
        </div>
      </section>

      <ChecklistBand />
      <ContactBand />
    </>
  );
}
