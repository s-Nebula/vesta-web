"use client";

import { useEffect, useRef } from "react";

/**
 * Frase editorial que se «enciende» palabra por palabra con el scroll
 * (dirección tipo Apple). Cada palabra pasa de tenue y borrosa a nítida
 * según el avance de la sección por la pantalla. Funciona en claro y oscuro
 * porque solo anima opacidad y desenfoque, no el color. Sin movimiento
 * (prefers-reduced-motion) o sin JavaScript, la frase se lee completa.
 */
export function FraseRevela({
  texto = "No espero a que te roben. Entro primero, con tu permiso, y te muestro por dónde.",
  acento = ["primero,"],
}: {
  texto?: string;
  acento?: string[];
}) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const n = spans.length;
    const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
    let raf = 0;

    const pintar = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = clamp((window.innerHeight * 0.82 - r.top) / (el.offsetHeight * 0.78), 0, 1);
      for (let i = 0; i < n; i++) {
        const inicio = (i / n) * 0.75;
        const fin = inicio + 0.18;
        const wp = clamp((p - inicio) / (fin - inicio), 0, 1);
        spans[i].style.opacity = (0.16 + 0.84 * wp).toFixed(3);
        spans[i].style.filter = `blur(${((1 - wp) * 5).toFixed(2)}px)`;
      }
    };
    const alScroll = () => {
      if (!raf) raf = requestAnimationFrame(pintar);
    };

    pintar();
    window.addEventListener("scroll", alScroll, { passive: true });
    window.addEventListener("resize", alScroll);
    return () => {
      window.removeEventListener("scroll", alScroll);
      window.removeEventListener("resize", alScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const acc = new Set(acento);
  const palabras = texto.split(" ");

  return (
    <section className="py-24 md:py-36">
      <div className="sx-wrap">
        <p ref={ref} className="sx-frase mx-auto max-w-4xl text-center text-balance">
          {palabras.map((w, i) => (
            <span key={i} data-w className={`mr-[0.28em] inline-block ${acc.has(w) ? "text-violet-300" : ""}`}>
              {w}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
