import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building,
  Cctv,
  Cloud,
  Compass,
  CreditCard,
  Database,
  Globe,
  HardDrive,
  Hotel,
  Mail,
  MessageCircle,
  Pill,
  ShoppingBag,
  Siren,
  Stethoscope,
  Store,
  UtensilsCrossed,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { Head, ServiceCard, SxFaq, securityMeta } from "@/components/security/parts";
import { CertRibbon } from "@/components/security/CertRibbon";
import { ContactForm } from "@/components/security/ContactForm";
import { IconBadge } from "@/components/security/illustrations";
import { JsonLd } from "@/lib/seo";
import { site, company } from "@/content/site";
import { contact, services, waLink } from "@/content/security";
import {
  cifrasSantaMarta,
  faqSantaMarta,
  fotosSantaMarta,
  normas,
  protegemos,
  sectoresSantaMarta,
  type Foto,
} from "@/content/security/santa-marta";

const RUTA = "/ciberseguridad-santa-marta/";

export const metadata = securityMeta(
  "Ciberseguridad en Santa Marta para pequeños negocios",
  "Auditorías de ciberseguridad en Santa Marta: WiFi y datáfono de comercios, hoteles y hostales, consultorios, Microsoft 365 y tiendas en línea. Presencial en Santa Marta, remoto en toda Colombia y respuesta en 24 h a urgencias.",
  RUTA,
);

const iconos: Record<string, LucideIcon> = {
  Hotel,
  UtensilsCrossed,
  Compass,
  Store,
  Stethoscope,
  Pill,
  Building,
  Briefcase,
  ShoppingBag,
  Wifi,
  CreditCard,
  Cctv,
  Mail,
  MessageCircle,
  Cloud,
  Globe,
  Database,
  HardDrive,
};

/** Foto con srcset (640/1280/1920). */
function Imagen({ f, sizes, className = "", eager = false }: { f: Foto; sizes: string; className?: string; eager?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/img/seguridad/${f.id}-1280.webp`}
      srcSet={`/img/seguridad/${f.id}-640.webp 640w, /img/seguridad/${f.id}-1280.webp 1280w, /img/seguridad/${f.id}-1920.webp 1920w`}
      sizes={sizes}
      alt={f.alt}
      width={1280}
      height={853}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={className}
    />
  );
}

const schema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Nebula Auditor",
  legalName: company.legalName,
  url: `${site.url}${RUTA}`,
  telephone: company.phone,
  email: company.email,
  description: "Auditorías de ciberseguridad y pruebas de penetración para pequeños negocios en Santa Marta y toda Colombia.",
  address: { "@type": "PostalAddress", addressLocality: "Santa Marta", addressRegion: "Magdalena", addressCountry: "CO" },
  areaServed: [
    { "@type": "City", name: "Santa Marta" },
    { "@type": "City", name: "Barranquilla" },
    { "@type": "Country", name: "Colombia" },
  ],
};

export default function Page() {
  const destacados = services.filter((s) => s.featured);
  const { bahia, rodadero, noche, playa } = fotosSantaMarta;
  return (
    <>
      <JsonLd data={schema} />

      {/* Cabecera con foto de la bahía */}
      <section className="relative isolate overflow-hidden border-b border-night-600">
        <Imagen f={bahia} sizes="100vw" eager className="absolute inset-0 -z-10 size-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#120f24]/90 via-[#120f24]/70 to-[#120f24]/20" />
        <div className="sx-wrap py-20 text-white md:py-28">
          <p className="sx-mono text-[0.8rem] uppercase tracking-[0.18em] text-violet-100">Santa Marta · Magdalena</p>
          <h1 className="mt-5 max-w-3xl text-[clamp(2.3rem,1.5rem+3.6vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.045em]">
            Ciberseguridad en Santa Marta <span className="font-serif italic text-violet-100">para tu negocio.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-[1.1rem] leading-relaxed text-white/85">
            Reviso la WiFi de tu local, tu datáfono, tu correo, tu página web y tu tienda en línea como lo haría un atacante, con autorización y
            sin detener tu operación. Estoy en Santa Marta: voy hasta tu negocio.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={waLink("Hola, tengo un negocio en Santa Marta y quiero el diagnóstico gratuito de seguridad.")} target="_blank" rel="noopener noreferrer" className="sx-btn sx-btn-primary">
              Diagnóstico gratis por WhatsApp <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <a href="#formulario" className="sx-btn border border-white/40 text-white hover:border-white">
              Escribir por el formulario
            </a>
          </div>
        </div>
      </section>

      {/* Cifras */}
      <section className="py-14 md:py-16">
        <div className="sx-wrap">
          <dl className="grid gap-px overflow-hidden rounded-2xl border border-night-600 bg-night-600 sm:grid-cols-2 lg:grid-cols-4">
            {cifrasSantaMarta.map((c) => (
              <div key={c.valor} className="bg-night-900 p-6 md:p-7">
                <dt className="text-[clamp(1.9rem,1.4rem+1.4vw,2.6rem)] font-medium tracking-[-0.04em] text-violet-300">{c.valor}</dt>
                <dd className="mt-2 text-[0.92rem] leading-snug text-mist">{c.texto}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Certificaciones */}
      <section aria-labelledby="certs-titulo" className="pb-10">
        <div className="sx-wrap">
          <p id="certs-titulo" className="sx-label">
            Certificaciones internacionales en pruebas de penetración
          </p>
        </div>
        <CertRibbon />
      </section>

      {/* Santa Marta */}
      <section className="py-16 md:py-24">
        <div className="sx-wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Head
              label="La ciudad"
              title={
                <>
                  Santa Marta vive del turismo <span className="sx-em">y de sus pequeños negocios.</span>
                </>
              }
            />
            <div className="mt-6 space-y-4 leading-relaxed text-mist">
              <p>
                Santa Marta, capital del Magdalena, es la ciudad más antigua de Colombia: fue fundada en 1525. Hoy su economía se mueve con el
                turismo (El Rodadero, Taganga, el Centro Histórico, el Parque Tayrona, Minca y la Sierra Nevada), con su puerto y con miles de
                comercios, restaurantes, hoteles y consultorios.
              </p>
              <p>
                Casi todos esos negocios ya venden, reservan y cobran por internet: reservas por WhatsApp y Booking, pagos con datáfono, QR y
                transferencias, WiFi para clientes y huéspedes, y la contabilidad en la nube. Eso los hace blanco fácil de ataques automáticos,
                que no distinguen entre una cadena grande y un hostal.
              </p>
              <p>
                Y aquí el peor momento para un ataque tiene fecha: la temporada alta de diciembre y enero, Semana Santa y mitad de año. Por eso
                conviene revisar antes, no después.
              </p>
            </div>
          </div>
          <figure className="lg:col-span-6">
            <Imagen f={rodadero} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] w-full rounded-2xl border border-night-600 object-cover" />
            <figcaption className="sx-mono mt-2 text-[0.75rem] text-dim">El Rodadero, Santa Marta.</figcaption>
          </figure>
        </div>
      </section>

      {/* Sectores */}
      <section className="border-y border-night-600 bg-night-950/60 py-16 md:py-24">
        <div className="sx-wrap">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <Head
              className="lg:col-span-7"
              label="Sectores clave"
              title={
                <>
                  Los pequeños negocios <span className="sx-em">son mi prioridad.</span>
                </>
              }
              lead="Son los que más ataques reciben y los que menos acceso tienen a una auditoría seria. Estos son los que más atiendo en Santa Marta:"
            />
            <figure className="hidden lg:col-span-5 lg:block">
              <Imagen f={noche} sizes="40vw" className="aspect-[16/9] w-full rounded-2xl border border-night-600 object-cover" />
              <figcaption className="sx-mono mt-2 text-[0.75rem] text-dim">Comercios de El Rodadero de noche.</figcaption>
            </figure>
          </div>
          <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {sectoresSantaMarta.map((s) => (
              <li key={s.nombre} className="sx-panel flex flex-col gap-4 p-6 md:p-7">
                <IconBadge icon={iconos[s.icono]} />
                <h3 className="sx-h3">{s.nombre}</h3>
                <p className="text-[0.93rem] leading-relaxed text-mist">{s.riesgo}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Qué protegemos */}
      <section className="py-16 md:py-24">
        <div className="sx-wrap">
          <Head
            label="Qué protegemos"
            title={
              <>
                Todo lo que un atacante <span className="sx-em">buscaría en tu negocio.</span>
              </>
            }
            lead="No vendo software ni equipos: reviso lo que ya tienes, te digo qué está mal y cómo arreglarlo, y vuelvo a probar cuando lo corrijas."
          />
          <ul className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {protegemos.map((p) => (
              <li key={p.nombre} className="flex gap-4">
                <IconBadge icon={iconos[p.icono]} />
                <div>
                  <h3 className="text-[1.1rem] font-semibold tracking-[-0.015em]">{p.nombre}</h3>
                  <p className="mt-1 text-[0.93rem] leading-relaxed text-mist">{p.texto}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Urgencias */}
      <section className="pb-16 md:pb-24">
        <div className="sx-wrap">
          <div className="sx-glass grid gap-8 p-8 md:grid-cols-12 md:p-12">
            <div className="md:col-span-8">
              <p className="sx-label inline-flex items-center gap-2">
                <Siren aria-hidden="true" className="size-4" /> Servicio urgente
              </p>
              <h2 className="sx-h2 mt-4">
                ¿Te hackearon? <span className="sx-em">Respuesta en menos de 24 horas.</span>
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-mist">
                Cuenta de WhatsApp o Instagram robada, correos enviados en tu nombre, archivos cifrados, una transferencia que no hiciste. Mientras
                me escribes: no borres nada, cambia tus contraseñas desde otro dispositivo y activa la verificación en dos pasos.
              </p>
            </div>
            <div className="flex flex-col justify-center gap-3 md:col-span-4">
              <a href={waLink("URGENTE: creo que me hackearon. Tengo un negocio en Santa Marta.")} target="_blank" rel="noopener noreferrer" className="sx-btn sx-btn-primary justify-center">
                Escribir por WhatsApp
              </a>
              <a href="#formulario" className="sx-btn sx-btn-ghost justify-center">
                Usar el formulario
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section className="border-y border-night-600 bg-night-950/60 py-16 md:py-24">
        <div className="sx-wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Head
              label="Servicios"
              title={
                <>
                  Precio cerrado, <span className="sx-em">en pesos y con IVA.</span>
                </>
              }
              lead="Los que más piden los negocios de Santa Marta. Fuera de la ciudad se hacen en remoto o se suman los gastos de viaje, acordados antes."
            />
            <Link href="/servicios/" className="sx-arrow">
              Todos los servicios <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {destacados.map((s, i) => (
              <ServiceCard key={s.id} s={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Normas */}
      <section className="py-16 md:py-24">
        <div className="sx-wrap">
          <Head
            label="Cumplimiento"
            title={
              <>
                ¿Te lo piden para <span className="sx-em">cumplir una norma?</span>
              </>
            }
            lead="Un cliente grande, un banco, un pliego o un auditor te pide «evidencia de seguridad». Te entrego las pruebas técnicas, los hallazgos y la verificación de que los corregiste."
          />
          {(["Colombia", "Internacional"] as const).map((g) => (
            <div key={g} className="mt-12">
              <h3 className="sx-mono text-[0.8rem] uppercase tracking-[0.16em] text-dim">{g === "Colombia" ? "Normas colombianas" : "Normas y marcos internacionales"}</h3>
              <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {normas
                  .filter((n) => n.grupo === g)
                  .map((n) => (
                    <li key={n.nombre} className="sx-panel flex flex-col p-6">
                      <h4 className="text-[1.05rem] font-semibold tracking-tight text-violet-200">{n.nombre}</h4>
                      <p className="mt-2 flex-1 text-[0.93rem] leading-relaxed text-mist">{n.que}</p>
                      <p className="mt-4 border-t border-night-600 pt-3 text-[0.9rem]">
                        <span className="sx-mono text-[0.75rem] uppercase tracking-wider text-violet-300">Cómo ayudo · </span>
                        {n.ayudo}
                      </p>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
          <p className="mt-8 max-w-3xl text-[0.9rem] text-mist">
            No emito certificaciones ISO ni reemplazo la asesoría jurídica: hago la parte técnica (pruebas, informe y verificación) que tu
            auditor, tu abogado o tu cliente necesitan ver.
          </p>
        </div>
      </section>

      {/* Formulario */}
      <section id="formulario" className="scroll-mt-20 border-t border-night-600 py-16 md:py-24">
        <div className="sx-wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Head
              label="Contacto"
              title={
                <>
                  Empieza con un <span className="sx-em">diagnóstico gratuito.</span>
                </>
              }
              lead="30 minutos para conocer tu negocio y revisar lo que se ve desde internet. Te digo los tres riesgos más importantes, aunque no me contrates."
            />
            <figure className="mt-10 hidden lg:block">
              <Imagen f={playa} sizes="40vw" className="aspect-[4/3] w-full rounded-2xl border border-night-600 object-cover" />
              <figcaption className="sx-mono mt-2 text-[0.75rem] text-dim">Playa de El Rodadero.</figcaption>
            </figure>
          </div>
          <div className="lg:col-span-7">
            <ContactForm origen={RUTA} ciudad="Santa Marta" titulo="Cuéntame de tu negocio" />
          </div>
        </div>
      </section>

      {/* Preguntas */}
      <section className="border-t border-night-600 py-16 md:py-24">
        <div className="sx-wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Head label="Preguntas frecuentes" title="Lo que más me preguntan en Santa Marta." />
            <a href={contact.resenasGoogle} target="_blank" rel="noopener noreferrer" className="sx-arrow mt-8">
              ¿Ya trabajamos juntos? Déjame una reseña en Google <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </div>
          <div className="lg:col-span-8">
            <SxFaq items={faqSantaMarta} />
          </div>
        </div>
      </section>

      {/* Créditos de las fotos (exigidos por la licencia) */}
      <section className="pb-10">
        <div className="sx-wrap">
          <p className="text-[0.78rem] leading-relaxed text-dim">
            Fotos de Wikimedia Commons:{" "}
            {Object.values(fotosSantaMarta).map((f, i) => (
              <span key={f.id}>
                {i > 0 && " · "}
                <a href={f.original} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-mist">
                  «{f.titulo}»
                </a>{" "}
                de {f.autor},{" "}
                <a href={f.licenciaUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-mist">
                  {f.licencia}
                </a>
              </span>
            ))}
            . Redimensionadas y convertidas a WebP; las versiones de este sitio se comparten con la misma licencia.
          </p>
        </div>
      </section>
    </>
  );
}
