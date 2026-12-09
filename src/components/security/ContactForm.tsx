import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { contactoAutorizacion, contactoServicios, contactoVersion } from "@/content/security/contacto";

/**
 * Formulario de contacto. HTML normal, sin JavaScript: lo recibe el Worker
 * (POST /api/contacto, workers/suscripciones), que redirige a /contacto/gracias/
 * o /contacto/error/. La CSP no cambia (form-action 'self').
 */
export function ContactForm({ origen, ciudad = "", titulo = "Escríbeme" }: { origen: string; ciudad?: string; titulo?: string }) {
  return (
    <form method="post" action="/api/contacto" className="sx-glass relative grid gap-5 p-7 md:p-10">
      <h2 className="text-2xl font-medium tracking-[-0.03em]">{titulo}</h2>
      <p className="sx-muted -mt-2 text-sm">Normalmente respondo en un día hábil. Si es urgente, márcalo: respuesta en menos de 24 horas.</p>
      <input type="hidden" name="origen" value={origen} />
      <label className="grid gap-1.5">
        <span className="text-sm font-medium">Nombre</span>
        <input className="sx-input" name="nombre" required maxLength={120} autoComplete="name" />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-1.5">
          <span className="text-sm font-medium">Correo electrónico</span>
          <input className="sx-input" name="correo" type="email" maxLength={254} autoComplete="email" />
        </label>
        <label className="grid gap-1.5">
          <span className="text-sm font-medium">WhatsApp o teléfono</span>
          <input className="sx-input" name="telefono" type="tel" maxLength={40} autoComplete="tel" inputMode="tel" />
        </label>
      </div>
      <p className="sx-muted -mt-3 text-xs">Déjame al menos uno de los dos para poder responderte.</p>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-1.5">
          <span className="text-sm font-medium">
            Negocio o empresa <span className="sx-muted font-normal">(opcional)</span>
          </span>
          <input className="sx-input" name="empresa" maxLength={160} autoComplete="organization" />
        </label>
        <label className="grid gap-1.5">
          <span className="text-sm font-medium">
            Ciudad <span className="sx-muted font-normal">(opcional)</span>
          </span>
          <input className="sx-input" name="ciudad" maxLength={80} defaultValue={ciudad} autoComplete="address-level2" />
        </label>
      </div>
      <label className="grid gap-1.5">
        <span className="text-sm font-medium">¿Qué necesitas?</span>
        <select className="sx-input" name="servicio" defaultValue="diagnostico">
          {contactoServicios.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-1.5">
        <span className="text-sm font-medium">Cuéntame qué quieres proteger</span>
        <textarea className="sx-input min-h-32" name="mensaje" required maxLength={4000} rows={5} />
      </label>
      <label className="flex items-start gap-3 text-sm">
        <input className="mt-1 size-4 shrink-0 accent-violet-600" type="checkbox" name="urgente" value="si" />
        <span>
          <b>Es urgente</b> (por ejemplo, un ataque en curso o una cuenta robada): respuesta en menos de 24 horas.
        </span>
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
          {contactoAutorizacion} Leí la{" "}
          <Link className="sx-link" href="/politica-de-tratamiento-de-datos/">
            política de tratamiento de datos
          </Link>
          .
        </span>
      </label>
      <button type="submit" className="sx-btn sx-btn-primary justify-self-start">
        Enviar solicitud <ArrowRight aria-hidden="true" className="size-4" />
      </button>
      <p className="sx-muted text-xs">Texto de autorización versión {contactoVersion}.</p>
    </form>
  );
}
