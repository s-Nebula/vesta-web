import Link from "next/link";
import { securityMeta } from "@/components/security/parts";
import { contact, waLink } from "@/content/security";

export const metadata = {
  ...securityMeta("No pudimos enviar tu mensaje", "Error en el formulario de contacto.", "/contacto/error/"),
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className="sx-wrap max-w-[40rem] py-20 md:py-28">
      <p className="sx-label">Contacto</p>
      <h1 className="mt-4 text-[clamp(2rem,1.4rem+2.4vw,3rem)] font-medium leading-[1.05] tracking-[-0.04em]">
        No pudimos enviar tu mensaje
      </h1>
      <p className="sx-lead mt-5">
        Revisa que escribiste tu nombre, el mensaje, un correo válido o un teléfono, y que marcaste la casilla de autorización. Si
        enviaste varios mensajes seguidos, espera un rato antes de intentarlo de nuevo.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/contacto/" className="sx-btn sx-btn-primary">
          Volver al formulario
        </Link>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" className="sx-btn sx-btn-ghost">
          Escribir por WhatsApp
        </a>
        <a href={`mailto:${contact.email}`} className="sx-btn sx-btn-ghost">
          {contact.email}
        </a>
      </div>
    </div>
  );
}
