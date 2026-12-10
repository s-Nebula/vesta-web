"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Los pasos de «Cómo trabajo» sobre una línea vertical que se llena con el scroll.
 * El paso por el que va la lectura se marca con el acento; los anteriores quedan
 * hechos. Solo se anima `transform` (la línea) y colores.
 */
export function PasosLinea({ pasos, iconos }: { pasos: { title: string; text: string }[]; iconos: React.ReactNode[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const relleno = useRef<HTMLSpanElement>(null);
  const [actual, setActual] = useState(-1);

  useEffect(() => {
    const ol = ref.current;
    if (!ol) return;
    let raf = 0;
    const medir = () => {
      raf = 0;
      const r = ol.getBoundingClientRect();
      const foco = window.innerHeight * 0.6;
      const p = Math.min(1, Math.max(0, (foco - r.top) / r.height));
      if (relleno.current) relleno.current.style.transform = `scaleY(${p})`;
      const items = Array.from(ol.children) as HTMLElement[];
      let a = -1;
      items.forEach((li, i) => {
        if (li.getBoundingClientRect().top + 20 < foco) a = i;
      });
      setActual(a);
    };
    const pedir = () => {
      if (!raf) raf = requestAnimationFrame(medir);
    };
    medir();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
    };
  }, []);

  return (
    <div className="relative">
      <span aria-hidden="true" className="pasos-riel" />
      <span aria-hidden="true" ref={relleno} className="pasos-relleno" />
      <ol ref={ref} className="relative">
      {pasos.map((st, i) => {
        const estado = i < actual ? "hecho" : i === actual ? "actual" : "pendiente";
        return (
          <li key={st.title} data-estado={estado} className="pasos-item relative grid grid-cols-[2.5rem_1fr] gap-5 pb-10 last:pb-0">
            <span aria-hidden="true" className="pasos-marca">
              {iconos[i]}
            </span>
            <div className="pt-1.5">
              <p className="sx-mono text-[0.78rem] text-dim">Paso {String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 text-[1.15rem] font-medium">{st.title}</h3>
              <p className="mt-1.5 max-w-xl text-mist">{st.text}</p>
            </div>
          </li>
        );
      })}
      </ol>
    </div>
  );
}
