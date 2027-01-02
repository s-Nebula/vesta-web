import { ArrowRight } from "lucide-react";
import { ContactBand, Head, Price, ServiceDetail, SxFaq, securityMeta } from "@/components/security/parts";
import { IndiceServicios } from "@/components/security/IndiceServicios";
import { Revela } from "@/components/security/Revela";
import { TablaServicios, type FilaServicio } from "@/components/security/TablaServicios";
import { enterprise, extras, faq, formatCop, legal, payment, plan, segments, services, sinIva, waLink } from "@/content/security";

export const metadata = securityMeta(
  "Servicios y precios",
  "Diagnóstico gratuito, Chequeo Digital Express, Simulacro de Phishing, Red Segura para Comercios, Oficina Protegida, Tienda en Línea Segura, Firebase y pentest de apps. Precios cerrados en COP, con IVA incluido en el total.",
  "/servicios/",
);

const groups: { key: string; corto: string; label: string; title: string; lead: string; ids: string[] }[] = [
  { key: "empezar", corto: "Para empezar", label: "01", title: "Para empezar", lead: "Si no sabes por dónde empezar, empieza aquí. Sirven para cualquier negocio.", ids: ["diagnostico", "express", "phishing"] },
  {
    key: "negocios",
    corto: "Pequeños negocios",
    label: "02",
    title: "Para pequeños negocios",
    lead: "Comercios con local, oficinas que manejan datos de clientes y tiendas que venden por internet.",
    ids: ["red", "oficina", "tienda"],
  },
  {
    key: "startups",
    corto: "Startups",
    label: "03",
    title: "Para startups y equipos de tecnología",
    lead: "Pruebas de penetración con metodología OWASP para apps web, APIs, apps Android y Firebase.",
    ids: ["firebase", "pentest-web", "android", "codigo"],
  },
];

export default function Page() {
  const byId = (id: string) => services.find((s) => s.id === id)!;
  const minExtra = Math.min(...extras.map((e) => e.price));
  const grupoDe = (id: string) => groups.find((g) => g.ids.includes(id))?.key ?? "otros";
  const filas: FilaServicio[] = [
    ...services.map((s) => ({
      id: s.id,
      grupo: grupoDe(s.id),
      nombre: s.name,
      para: s.segment === "todos" ? "Cualquier negocio" : segments.find((g) => g.id === s.segment)!.name,
      duracion: s.duration,
      precio: s.price ? formatCop(sinIva(s.price)) : "Gratis",
      total: s.price ? formatCop(s.price) : "—",
    })),
    { id: "plan", grupo: "otros", nombre: plan.name, para: "Clientes", duracion: "Mensual", precio: `${formatCop(sinIva(plan.price))} / mes`, total: formatCop(plan.price) },
    {
      id: "adicionales",
      grupo: "otros",
      nombre: "Adicionales",
      para: "Charla, nueva prueba, atestación",
      duracion: "Según el adicional",
      precio: `Desde ${formatCop(sinIva(minExtra))}`,
      total: `Desde ${formatCop(minExtra)}`,
    },
  ];
  const indice = [
    ...groups.map((g) => ({ titulo: g.corto, items: g.ids.map((id) => ({ id, nombre: byId(id).name })) })),
    { titulo: "Además", items: [{ id: "plan", nombre: plan.name }, { id: "adicionales", nombre: "Adicionales" }] },
  ];

  return (
    <>
      <section className="border-b border-night-600">
        <div className="sx-wrap pb-16 pt-16 md:pt-20">
          <Head
            as="h1"
            label="Servicios y precios"
            title={
              <>
                Precio cerrado <span className="sx-em-hero">antes de empezar</span>
              </>
            }
            lead="Precios en pesos colombianos antes de IVA (19 %); debajo verás el total con IVA incluido (los adicionales muestran directamente el total). Incluyen el informe, una reunión para explicarte los resultados y, en las pruebas de penetración, una nueva prueba cuando corrijas."
          />
        </div>
      </section>

      {/* Resumen */}
      <section className="py-16 md:py-20">
        <div className="sx-wrap">
          <Head label="Resumen" title="Todos los servicios de un vistazo" />
          <TablaServicios filas={filas} grupos={groups.map((g) => ({ id: g.key, nombre: g.corto }))} />
          <p className="mt-4 text-[0.85rem] text-dim">Si tu caso es más grande que el alcance de un paquete, te envío una propuesta con precio cerrado antes de empezar.</p>
        </div>
      </section>

      <div className="sx-wrap grid gap-10 lg:grid-cols-12">
        <aside className="hidden pt-16 md:pt-20 lg:col-span-3 lg:block">
          <IndiceServicios secciones={indice} />
        </aside>
        <div className="lg:col-span-9">
          {groups.map((g) => (
            <section key={g.title} className="border-t border-night-600 py-16 md:py-20">
              <Revela>
                <Head label={g.label} title={g.title} lead={g.lead} />
              </Revela>
              <div className="mt-10 grid gap-6">
                {g.ids.map((id) => (
                  <ServiceDetail key={id} s={byId(id)} />
                ))}
              </div>
            </section>
          ))}

          {/* Plan mensual */}
          <section id="plan" className="scroll-mt-28 border-t border-night-600 py-16 md:py-20">
          <div className="sx-glass grid gap-10 p-8 md:p-10 xl:grid-cols-12">
            <div className="xl:col-span-5">
              <p className="sx-label">Acompañamiento mensual</p>
              <h2 className="sx-h2 mt-4">{plan.name}</h2>
              <div className="mt-6">
                <Price value={plan.price} per="mes" />
              </div>
              <a href={waLink(`Hola, me interesa el ${plan.name} de Nebula Auditor.`)} target="_blank" rel="noopener noreferrer" className="sx-btn sx-btn-ghost mt-7">
                Preguntar por el plan <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </div>
            <div className="xl:col-span-7">
              <p className="sx-lead">{plan.summary}</p>
              <ul className="mt-7 space-y-3">
                {plan.includes.map((i) => (
                  <li key={i} className="flex gap-3">
                    <span aria-hidden="true" className="sx-mono mt-0.5 text-xs text-dim">
                      +
                    </span>
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-7 border-l border-night-500 pl-5 text-[0.9rem] text-mist">{plan.terms}</p>
            </div>
          </div>
          </section>

          {/* Adicionales y empresas */}
          <section id="adicionales" className="scroll-mt-28 grid gap-14 border-t border-night-600 py-16 md:py-20 xl:grid-cols-2">
          <div>
            <Head title="Adicionales" lead="Se pueden contratar solos o junto con cualquier servicio." />
            <ul className="mt-8">
              {extras.map((e) => (
                <li key={e.name} className="flex justify-between gap-6 border-t border-night-600 py-5">
                  <div>
                    <p className="font-medium">{e.name}</p>
                    <p className="mt-1 text-[0.9rem] text-mist">{e.detail}</p>
                  </div>
                  <p className="shrink-0 text-right font-medium tabular-nums">
                    {formatCop(e.price)}
                    <span className="block text-xs font-normal text-dim">total</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Head
              title={
                <>
                  Cuando tu empresa crezca
                </>
              }
              lead="Servicios para empresas medianas, con propuesta a la medida."
            />
            <ul className="mt-8">
              {enterprise.map((e) => (
                <li key={e.name} className="flex justify-between gap-6 border-t border-night-600 py-5">
                  <div>
                    <p className="font-medium">{e.name}</p>
                    <p className="mt-1 text-[0.9rem] text-mist">{e.detail}</p>
                  </div>
                  <span className="sx-chip h-fit shrink-0">Cotización</span>
                </li>
              ))}
            </ul>
          </div>
          </section>
        </div>
      </div>

      {/* Pago y reglas */}
      <section className="border-t border-night-600 bg-night-950/60 py-16 md:py-20">
        <div className="sx-wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Head title="Forma de pago" />
            <ul className="mt-8 space-y-3">
              {payment.map((p) => (
                <li key={p} className="flex gap-3 text-mist">
                  <span aria-hidden="true" className="sx-mono mt-0.5 text-xs text-dim">
                    +
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <Head
              title={
                <>
                  Reglas que nunca cambian
                </>
              }
            />
            <dl className="mt-8">
              {legal.map(([k, v]) => (
                <div key={k} className="border-t border-night-600 py-5">
                  <dt className="font-medium">{k}</dt>
                  <dd className="mt-1 text-[0.95rem] leading-relaxed text-mist">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-t border-night-600 py-16 md:py-20">
        <div className="sx-wrap grid gap-12 lg:grid-cols-12">
          <Head className="lg:col-span-4" label="Preguntas frecuentes" title="Dudas comunes" />
          <div className="lg:col-span-8">
            <SxFaq items={faq} />
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
