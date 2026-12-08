import { ArrowRight } from "lucide-react";
import { securityMeta } from "@/components/security/parts";
import { ChecklistInteractivo } from "@/components/security/ChecklistInteractivo";
import { checklist } from "@/content/security/captacion";
import { contact, services, waLink } from "@/content/security";
import type { Servicio } from "@/lib/checklist-analisis";

export const metadata = {
  ...securityMeta("Tu checklist de seguridad", "Checklist de seguridad digital de Nebula Auditor.", "/checklist-seguridad/gracias/"),
  robots: { index: false, follow: false },
};

// Solo los datos que usa la recomendación, para no mandar todo el catálogo al navegador.
const servicios: Record<string, Servicio> = Object.fromEntries(
  services.filter((s) => ["express", "red", "oficina", "tienda"].includes(s.id)).map((s) => [s.id, { id: s.id, name: s.name, price: s.price, summary: s.summary }]),
);

export default function Page() {
  return (
    <div className="sx-wrap max-w-[52rem] py-14 md:py-20">
      <p className="sx-label">Listo · Gracias por suscribirte</p>
      <h1 className="mt-4 text-[clamp(2rem,1.4rem+2.4vw,3.2rem)] font-medium leading-[1.05] tracking-[-0.04em]">
        Checklist de seguridad para tu negocio
      </h1>
      <p className="sx-lead mt-5">
        Marca lo que ya tienes. Tu resultado se calcula mientras marcas y, al final, descargas un informe en PDF con tu análisis, tus prioridades
        y qué haría yo en tu lugar.
      </p>

      <ChecklistInteractivo
        checklist={checklist}
        servicios={servicios}
        whatsapp={waLink("Hola, hice el checklist de seguridad y quiero agendar el diagnóstico gratuito.")}
        correo={contact.email}
      />

      <div className="sx-glass mt-14 p-7 md:p-10">
        <h2 className="text-2xl font-medium tracking-[-0.03em]">¿Te quedaron varios sin marcar?</h2>
        <p className="sx-lead mt-3">
          Agenda el diagnóstico gratuito: en 30 minutos reviso tu web, tu dominio y tu correo desde afuera y te digo qué arreglar primero.
        </p>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" className="sx-btn sx-btn-primary mt-6">
          Agendar por WhatsApp <ArrowRight aria-hidden="true" className="size-4" />
        </a>
      </div>
    </div>
  );
}
