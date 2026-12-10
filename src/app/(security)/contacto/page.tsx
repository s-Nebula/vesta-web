import { MessageCircle } from "lucide-react";
import { Head, securityMeta } from "@/components/security/parts";
import { ContactForm } from "@/components/security/ContactForm";
import { contact, waLink } from "@/content/security";

export const metadata = securityMeta(
  "Contacto",
  "Escríbeme por el formulario o por WhatsApp: diagnóstico gratuito, propuestas con precio cerrado y atención de incidentes urgentes con respuesta en menos de 24 horas.",
  "/contacto/",
);

export default function Page() {
  return (
    <div className="sx-wrap grid gap-12 py-16 md:py-24 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <Head
          as="h1"
          label="Contacto"
          title={
            <>
              Cuéntame qué <span className="sx-em-hero">quieres proteger</span>
            </>
          }
          lead="El primer paso es un diagnóstico gratuito de 30 minutos. Te respondo yo, no un vendedor."
        />
        <dl className="mt-10 grid gap-5 text-[0.95rem]">
          <div>
            <dt className="sx-label">WhatsApp</dt>
            <dd className="mt-1">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="sx-link inline-flex items-center gap-2">
                <MessageCircle aria-hidden="true" className="size-4" /> {contact.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="sx-label">Correo</dt>
            <dd className="mt-1">
              <a href={`mailto:${contact.email}`} className="sx-link">
                {contact.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="sx-label">Dónde</dt>
            <dd className="mt-1 text-mist">{contact.coverage}</dd>
          </div>
          <div>
            <dt className="sx-label">Urgencias</dt>
            <dd className="mt-1 text-mist">Si crees que te hackearon, marca «Es urgente»: respuesta en menos de 24 horas.</dd>
          </div>
        </dl>
      </div>
      <div className="lg:col-span-7">
        <ContactForm origen="/contacto/" />
      </div>
    </div>
  );
}
