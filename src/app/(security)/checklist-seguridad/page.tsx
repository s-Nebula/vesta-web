import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { securityMeta } from "@/components/security/parts";
import { autorizacion, autorizacionVersion, checklist } from "@/content/security/captacion";

export const metadata = securityMeta(
  "Checklist gratis: 20 controles de seguridad para tu negocio",
  "Descarga gratis el checklist de Nebula Auditor: 20 controles de seguridad digital para pequeños negocios en Colombia, en lenguaje simple y en orden de prioridad.",
  "/checklist-seguridad/",
);

// El formulario es HTML normal (sin JavaScript): lo recibe el Worker de
// workers/suscripciones en /api/suscripcion, en este mismo dominio.
export default function Page() {
  const total = checklist.reduce((n, b) => n + b.items.length, 0);
  return (
    <div className="sx-wrap py-14 md:py-20">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <p className="sx-label">Gratis · Nebula Auditor</p>
          <h1 className="sx-display mt-4">
            {total} controles de seguridad que tu negocio <span className="sx-em-hero">debería tener</span>
          </h1>
          <p className="sx-lead mt-6 max-w-xl">
            Un checklist en lenguaje simple, pensado para comercios, oficinas y tiendas en línea en Colombia. Lo revisas en 15 minutos y sabes
            qué arreglar primero, sin contratar a nadie.
          </p>
          <ul className="mt-8 grid gap-3">
            {checklist.map((b) => (
              <li key={b.titulo} className="flex items-center gap-3">
                <Check aria-hidden="true" className="size-4 shrink-0 text-violet-400" />
                <span>
                  {b.titulo} <span className="sx-muted">· {b.items.length} controles</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6">
          <form method="post" action="/api/suscripcion" className="sx-glass grid gap-5 p-7 md:p-10">
            <h2 className="text-2xl font-medium tracking-[-0.03em]">Recíbelo ahora</h2>
            <label className="grid gap-1.5">
              <span className="text-sm font-medium">Nombre</span>
              <input className="sx-input" name="nombre" required maxLength={120} autoComplete="name" />
            </label>
            <label className="grid gap-1.5">
              <span className="text-sm font-medium">Correo electrónico</span>
              <input className="sx-input" name="correo" type="email" required maxLength={254} autoComplete="email" />
            </label>
            <label className="grid gap-1.5">
              <span className="text-sm font-medium">
                Empresa <span className="sx-muted font-normal">(opcional)</span>
              </span>
              <input className="sx-input" name="empresa" maxLength={160} autoComplete="organization" />
            </label>
            {/* Trampa para bots: oculto para las personas y los lectores de pantalla. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                No llenar <input name="sitio_web" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <label className="flex items-start gap-3 text-sm leading-relaxed">
              <input className="mt-1 size-4 shrink-0 accent-violet-600" type="checkbox" name="autorizacion" value="si" required />
              <span>
                {autorizacion} Leí la{" "}
                <Link className="sx-link" href="/politica-de-tratamiento-de-datos/">
                  política de tratamiento de datos
                </Link>
                .
              </span>
            </label>
            <button type="submit" className="sx-btn sx-btn-primary justify-self-start">
              Quiero el checklist <ArrowRight aria-hidden="true" className="size-4" />
            </button>
            <p className="sx-muted text-xs">
              Sin spam: máximo dos correos al mes y te das de baja con un clic. Texto de autorización versión {autorizacionVersion}.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
