"use client";

import { useEffect, useRef } from "react";

/**
 * Entrada discreta al llegar con el scroll: sube 8 px y aparece, una sola vez.
 * Lo que ya está en pantalla al cargar no se oculta, y sin JavaScript todo se ve.
 * Con `escalonado`, los hijos directos entran uno tras otro (máx. 6 pasos).
 */
export function Revela({
  children,
  className = "",
  escalonado = false,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  escalonado?: boolean;
  as?: "div" | "ul" | "ol";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    el.dataset.revela = "espera";
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.dataset.revela = "visto";
        io.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref as React.Ref<never>} className={`${escalonado ? "rv-esc" : "rv"} ${className}`}>
      {children}
    </Tag>
  );
}
