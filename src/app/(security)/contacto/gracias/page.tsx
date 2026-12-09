import Link from "next/link";
import { securityMeta } from "@/components/security/parts";
import { contact, waLink } from "@/content/security";

export const metadata = {
  ...securityMeta("Recibí tu mensaje", "Confirmación del formulario de contacto.", "/contacto/gracias/"),
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className="sx-wrap max-w-[40rem] py-20 md:py-28">
      <p className="sx-label">Contacto</p>
      <h1 className="mt-4 text-[clamp(2rem,1.4rem+2.4vw,3rem)] font-medium leading-[1.05] tracking-[-0.04em]">Recibí tu mensaje</h1>
      <p className="sx-lead mt-5">
        Te respondo en un día hábil por el medio que me dejaste. Si lo marcaste como urgente, en menos de 24 horas.
      </p>
      <p className="mt-4 text-mist">
        ¿Es una emergencia en este momento? No esperes: escríbeme también por WhatsApp para que lo vea de inmediato.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={waLink("Hola, te acabo de escribir por el formulario y es urgente.")}
          target="_blank"
          rel="noopener noreferrer"
          className="sx-btn sx-btn-primary"
        >
          Escribir por WhatsApp
        </a>
        <Link href="/" className="sx-btn sx-btn-ghost">
          Volver al inicio
        </Link>
      </div>
      <p className="mt-12 border-t border-night-600 pt-6 text-[0.95rem] text-mist">
        ¿Ya trabajamos juntos?{" "}
        <a href={contact.resenasGoogle} target="_blank" rel="noopener noreferrer" className="text-violet-300 underline underline-offset-4 hover:text-violet-200">
          Déjame una reseña en Google
        </a>
        : es lo que más ayuda a que otros negocios me encuentren.
      </p>
    </div>
  );
}
