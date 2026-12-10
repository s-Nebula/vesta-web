import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark";
import { Nebula } from "@/components/brand/Nebula";

/** Página 404 en los dos idiomas (la exportación estática no conoce el idioma del visitante). */
export default function NotFound() {
  return (
    <main className="sx relative min-h-dvh">
      <Nebula />
      <div className="sx-wrap relative z-10 py-16 md:py-28">
        <Link href="/" aria-label="Nebula Auditor">
          <Wordmark size="lg" />
        </Link>
        <p className="sx-mono mt-16 text-[0.8rem] text-dim">HTTP 404</p>
        <div className="mt-6 grid gap-16 md:grid-cols-2">
          <section lang="es">
            <h1 className="sx-h2">
              Esta página no existe <span className="sx-em-hero">o cambió de lugar</span>
            </h1>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/" className="sx-btn sx-btn-primary">
                Volver al inicio
              </Link>
              <Link href="/aplicaciones/" className="sx-btn sx-btn-ghost">
                Aplicaciones
              </Link>
            </div>
          </section>
          <section lang="en">
            <h2 className="sx-h2">
              This page does not exist <span className="sx-em-hero">or has moved</span>
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/en/" className="sx-btn sx-btn-ghost">
                Vesta in English
              </Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
