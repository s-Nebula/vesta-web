import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContactBand, Head, securityMeta } from "@/components/security/parts";
import { actualizado, fechaCo, listaFuentes, noticias } from "@/lib/noticias";

export const metadata = securityMeta(
  "Noticias de ciberseguridad",
  "Alertas y noticias de ciberseguridad de fuentes reconocidas (INCIBE, Segu-Info, BleepingComputer y otras), actualizadas cada día.",
  "/noticias/",
);

export default function Page() {
  const items = noticias();
  return (
    <>
      <section className="border-b border-night-600">
        <div className="sx-wrap pb-14 pt-16 md:pt-20">
          <Head
            as="h1"
            label="Noticias"
            title={
              <>
                Lo que está pasando <span className="sx-em">en ciberseguridad.</span>
              </>
            }
            lead={
              <>
                Alertas y noticias recientes de fuentes reconocidas, actualizadas cada día. Cada titular lleva a la
                publicación original. Si una te preocupa para tu negocio,{" "}
                <Link href="/#contacto" className="underline underline-offset-4 hover:text-violet-200">
                  escríbeme
                </Link>
                .
              </>
            }
          />
          <p className="sx-mono mt-6 text-[0.82rem] text-dim">
            Actualizado: <time dateTime={actualizado}>{fechaCo(actualizado, true)}</time>
          </p>
        </div>
      </section>
      <section className="py-14 md:py-20">
        <div className="sx-wrap">
          {items.length === 0 ? (
            <p className="text-mist">No hay noticias recientes en este momento.</p>
          ) : (
            <ul>
              {items.map((n) => (
                <li key={n.enlace} className="grid gap-3 border-t border-night-600 py-8 md:grid-cols-12">
                  <div className="md:col-span-3">
                    <p className="sx-mono text-[0.82rem] text-dim">
                      <time dateTime={n.fecha}>{fechaCo(n.fecha)}</time>
                    </p>
                    <p className="mt-3 flex flex-wrap gap-2">
                      <span className="sx-chip">{n.origen.nombre}</span>
                      {n.origen.idioma === "en" && (
                        <span className="sx-chip" title="La publicación original está en inglés">
                          En inglés
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="md:col-span-9">
                    <h2 className="text-[1.3rem] font-medium leading-snug tracking-[-0.02em] md:text-[1.5rem]">
                      <a href={n.enlace} target="_blank" rel="noopener noreferrer nofollow" className="hover:text-violet-200">
                        {n.titulo}
                        <ArrowUpRight aria-hidden="true" className="ml-1 inline size-4 align-baseline text-dim" />
                        <span className="sr-only"> (abre {n.origen.nombre} en otra pestaña)</span>
                      </a>
                    </h2>
                    {n.resumen && <p className="mt-2 max-w-3xl leading-relaxed text-mist">{n.resumen}</p>}
                  </div>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-12 max-w-3xl border-t border-night-600 pt-8 text-[0.92rem] leading-relaxed text-dim">
            Los titulares y extractos pertenecen a sus autores y se muestran con enlace a la fuente:{" "}
            {listaFuentes.map((f, i) => (
              <span key={f.id}>
                {i > 0 && ", "}
                <a href={f.web} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-mist">
                  {f.nombre}
                </a>
              </span>
            ))}
            . Vesta Security no está afiliada a estas fuentes. Para análisis propios, mira el{" "}
            <Link href="/blog/" className="underline underline-offset-4 hover:text-mist">
              blog
            </Link>
            .
          </p>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
