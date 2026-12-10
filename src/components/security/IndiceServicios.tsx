"use client";

import { useEffect, useState } from "react";

/**
 * Índice lateral fijo de la página de servicios: marca la ficha que se está leyendo.
 * El enlace activo lleva un filete de acento a la izquierda.
 */
export function IndiceServicios({ secciones }: { secciones: { titulo: string; items: { id: string; nombre: string }[] }[] }) {
  const ids = secciones.flatMap((s) => s.items.map((i) => i.id));
  const [actual, setActual] = useState(ids[0]);

  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vista = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vista[0]) setActual(vista[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <nav aria-label="Ir a un servicio" className="sticky top-28 text-[0.9rem]">
      {secciones.map((s) => (
        <div key={s.titulo} className="mb-6 last:mb-0">
          <p className="sx-label">{s.titulo}</p>
          <ul className="mt-2 border-l border-night-600">
            {s.items.map((i) => {
              const activo = i.id === actual;
              return (
                <li key={i.id}>
                  <a
                    href={`#${i.id}`}
                    aria-current={activo ? "location" : undefined}
                    className={`indice-enlace relative -ml-px block border-l py-1.5 pl-4 transition-colors ${
                      activo ? "border-violet-600 text-haze dark:border-violet-300" : "border-transparent text-mist hover:text-haze"
                    }`}
                  >
                    {i.nombre}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
