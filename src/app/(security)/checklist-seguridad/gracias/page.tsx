import { ArrowRight } from "lucide-react";
import { securityMeta } from "@/components/security/parts";
import { checklist } from "@/content/security/captacion";
import { waLink } from "@/content/security";

export const metadata = {
  ...securityMeta("Tu checklist de seguridad", "Checklist de seguridad digital de Nebula Auditor.", "/checklist-seguridad/gracias/"),
  robots: { index: false, follow: false },
};

export default function Page() {
  let n = 0;
  return (
    <div className="sx-wrap max-w-[52rem] py-14 md:py-20">
      <p className="sx-label">Listo · Gracias por suscribirte</p>
      <h1 className="mt-4 text-[clamp(2rem,1.4rem+2.4vw,3.2rem)] font-medium leading-[1.05] tracking-[-0.04em]">
        Checklist de seguridad para tu negocio
      </h1>
      <p className="sx-lead mt-5">
        Marca lo que ya tienes. Lo que quede sin marcar es tu lista de pendientes, en orden: empieza por arriba. Para guardarlo, usa{" "}
        <b>Imprimir → Guardar como PDF</b> en tu navegador.
      </p>

      {checklist.map((b) => (
        <section key={b.titulo} className="mt-10">
          <h2 className="text-xl font-medium tracking-[-0.02em]">{b.titulo}</h2>
          <ul className="mt-4 grid gap-3">
            {b.items.map((it) => {
              n += 1;
              const id = `c${n}`;
              return (
                <li key={id} className="sx-panel flex gap-4 p-4">
                  <input id={id} type="checkbox" className="mt-1.5 size-4 shrink-0 accent-violet-600" />
                  <label htmlFor={id} className="grid gap-1">
                    <span className="font-medium">
                      {n}. {it.t}
                    </span>
                    <span className="sx-muted text-sm">{it.d}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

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
