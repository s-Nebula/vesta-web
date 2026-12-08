import Link from "next/link";
import { securityMeta } from "@/components/security/parts";
import { contact } from "@/content/security";

export const metadata = {
  ...securityMeta("No pudimos registrar tus datos", "Error en el formulario del checklist.", "/checklist-seguridad/error/"),
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className="sx-wrap max-w-[40rem] py-20 md:py-28">
      <p className="sx-label">Checklist de seguridad</p>
      <h1 className="mt-4 text-[clamp(2rem,1.4rem+2.4vw,3rem)] font-medium leading-[1.05] tracking-[-0.04em]">
        No pudimos registrar tus datos
      </h1>
      <p className="sx-lead mt-5">
        Revisa que escribiste tu nombre, un correo válido y que marcaste la casilla de autorización: sin ella no podemos enviarte nada.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/checklist-seguridad/" className="sx-btn sx-btn-primary">
          Volver al formulario
        </Link>
        <a href={`mailto:${contact.email}`} className="sx-btn sx-btn-ghost">
          Escribir a {contact.email}
        </a>
      </div>
    </div>
  );
}
