import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Nebula } from "@/components/brand/Nebula";
import { NebulaSimbolo } from "@/components/brand/NebulaSimbolo";
import { SecurityHeader } from "@/components/layout/SecurityHeader";
import { SecurityFooter } from "@/components/layout/SecurityFooter";
import { RutaPedida } from "@/components/security/RutaPedida";
import { securityMeta } from "@/components/security/parts";

const { alternates: _sinCanonica, ...meta } = securityMeta(
  "Página no encontrada",
  "Esta dirección no existe o cambió de lugar. Vuelve al inicio o revisa los servicios de Nebula Auditor.",
  "/",
);
export const metadata = meta;

const destinos: [string, string, string][] = [
  ["/servicios/", "Servicios y precios", "Qué reviso, cuánto cuesta y cuánto se demora."],
  ["/aplicaciones/", "Aplicaciones", "Vesta, Financial Security, Nebula PDF y Nebula Defender."],
  ["/checklist-seguridad/", "Test de seguridad gratis", "20 preguntas para saber cómo está tu negocio."],
  ["/contacto/", "Contacto", "Escríbeme si un enlace te trajo hasta aquí."],
];

/** Página 404. Una sola para todo el sitio: la exportación estática no conoce el idioma del visitante. */
export default function NotFound() {
  return (
    <div lang="es" className="sx relative min-h-dvh">
      <Nebula />
      <SecurityHeader brand="nebula" />
      <main id="contenido" className="relative z-10">
        <div className="sx-wrap py-14 text-center md:py-20">
          <p
            aria-hidden="true"
            className="flex select-none items-center justify-center font-[family-name:var(--font-grotesk)] text-[clamp(7rem,26vw,15rem)] font-bold leading-none tracking-[-0.05em] text-haze"
          >
            4
            <NebulaSimbolo className="ml-[-0.02em] mr-[-0.07em] size-[1.12em]" animacion="entrada" />4
          </p>
          <h1 className="sx-display mx-auto mt-8 max-w-3xl">
            Esta página cruzó <span className="sx-em-hero">el horizonte</span>
          </h1>
          <p className="sx-lead mx-auto mt-5 max-w-xl">
            La dirección no existe o cambió de lugar. Lo demás sigue en su sitio.
          </p>
          <p className="sx-mono mx-auto mt-6 max-w-xl text-[0.85rem] text-dim">
            Error 404 · <RutaPedida />
          </p>
          <div className="mt-8">
            <Link href="/" className="sx-btn sx-btn-primary">
              Volver al inicio
            </Link>
          </div>

          <nav aria-label="Páginas sugeridas" className="mx-auto mt-16 max-w-4xl text-left">
            <ul className="grid border-t border-night-600 sm:grid-cols-2 sm:gap-x-10">
              {destinos.map(([href, titulo, texto]) => (
                <li key={href} className="border-b border-night-600">
                  <Link href={href} className="group flex items-center justify-between gap-4 py-5">
                    <span>
                      <span className="block font-medium text-haze group-hover:text-violet-300">{titulo}</span>
                      <span className="mt-1 block text-[0.92rem] text-mist">{texto}</span>
                    </span>
                    <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-dim group-hover:text-violet-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <p lang="en" className="mt-10 text-[0.92rem] text-mist">
            This page does not exist or has moved.{" "}
            <Link href="/en/" className="font-medium text-violet-300 underline underline-offset-4">
              Go to Vesta in English
            </Link>
          </p>
        </div>
      </main>
      <div className="relative z-10">
        <SecurityFooter brand="nebula" />
      </div>
    </div>
  );
}
