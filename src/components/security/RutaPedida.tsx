"use client";

import { useEffect, useState } from "react";

/** Muestra la dirección que pidió el visitante (la 404 es un archivo estático y no la conoce). */
export function RutaPedida() {
  const [ruta, setRuta] = useState("");
  useEffect(() => {
    // Sin ?parámetros: pueden llevar datos personales. React la escribe como texto, nunca como HTML.
    let r = window.location.pathname;
    try {
      r = decodeURIComponent(r);
    } catch {
      /* dirección mal codificada: se muestra tal cual */
    }
    setRuta(r.length > 60 ? `${r.slice(0, 57)}…` : r);
  }, []);
  return <span className="break-all text-haze">{ruta || "/…"}</span>;
}
