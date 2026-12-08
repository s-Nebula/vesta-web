"use client";

import { useEffect, useMemo, useState } from "react";
import { Download, LoaderCircle } from "lucide-react";
import type { Bloque } from "@/content/security/captacion";
import { analizar, type Servicio } from "@/lib/checklist-analisis";

const CLAVE = "nebula-checklist-v1";

type Props = { checklist: Bloque[]; servicios: Record<string, Servicio>; whatsapp: string; correo: string };

/**
 * Checklist marcable con resumen en vivo y descarga del informe en PDF.
 * Las marcas se guardan solo en este navegador (localStorage); no se envían a ningún servidor.
 */
export function ChecklistInteractivo({ checklist, servicios, whatsapp, correo }: Props) {
  const total = checklist.reduce((n, b) => n + b.items.length, 0);
  const [marcados, setMarcados] = useState<boolean[]>(() => Array(total).fill(false));
  const [negocio, setNegocio] = useState("");
  const [cargado, setCargado] = useState(false);
  const [generando, setGenerando] = useState(false);
  const [error, setError] = useState(false);

  // Recupera lo marcado en una visita anterior (después de hidratar, para no romperla).
  useEffect(() => {
    try {
      const g = JSON.parse(localStorage.getItem(CLAVE) ?? "null");
      if (g && Array.isArray(g.m) && g.m.length === total) setMarcados(g.m.map(Boolean));
      if (g && typeof g.n === "string") setNegocio(g.n.slice(0, 80));
    } catch {}
    setCargado(true);
  }, [total]);
  useEffect(() => {
    if (!cargado) return;
    try {
      localStorage.setItem(CLAVE, JSON.stringify({ m: marcados, n: negocio }));
    } catch {}
  }, [marcados, negocio, cargado]);

  const a = useMemo(() => analizar(checklist, marcados, servicios), [checklist, marcados, servicios]);

  async function descargar() {
    setGenerando(true);
    setError(false);
    try {
      const { generarPdf } = await import("@/lib/checklist-pdf");
      await generarPdf({ checklist, marcados, analisis: a, negocio, whatsapp, correo });
    } catch (e) {
      console.error(e);
      setError(true);
    } finally {
      setGenerando(false);
    }
  }

  const boton = (
    <button type="button" onClick={descargar} disabled={generando} className="sx-btn sx-btn-primary disabled:opacity-70">
      {generando ? <LoaderCircle aria-hidden="true" className="size-4 animate-spin" /> : <Download aria-hidden="true" className="size-4" />}
      {generando ? "Generando…" : "Descargar mi informe en PDF"}
    </button>
  );

  const resumen = (
    <div className="sx-glass grid gap-5 p-6 md:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="sx-label">Tu resultado</p>
          <p className="mt-2 text-[2.4rem] font-medium leading-none tracking-[-0.04em]" aria-live="polite">
            {a.puntaje} <span className="text-lg text-mist">de {a.total}</span>
          </p>
        </div>
        <span className="rounded-full px-3.5 py-1.5 text-sm font-semibold text-white" style={{ background: a.nivel.color }}>
          {a.nivel.nombre}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-night-600" aria-hidden="true">
        <div className="h-full rounded-full transition-all" style={{ width: `${(a.puntaje / a.total) * 100}%`, background: a.nivel.color }} />
      </div>
      <p className="text-[0.95rem] text-mist">{a.nivel.texto}</p>
      <label className="grid gap-1.5">
        <span className="text-sm font-medium">
          Nombre de tu negocio <span className="sx-muted font-normal">(opcional, para el PDF)</span>
        </span>
        <input className="sx-input" value={negocio} maxLength={80} onChange={(e) => setNegocio(e.target.value)} />
      </label>
      <div className="flex flex-wrap items-center gap-3">
        {boton}
        <span className="sx-muted text-xs">Incluye tu análisis, tus 3 prioridades y qué te recomiendo. Tus respuestas no salen de tu equipo.</span>
      </div>
      {error && <p className="text-sm text-[#a2434f]">No se pudo generar el PDF. Intenta de nuevo o usa Imprimir → Guardar como PDF.</p>}
    </div>
  );

  let n = 0;
  return (
    <>
      <div className="mt-8">{resumen}</div>

      {checklist.map((b, bi) => (
        <section key={b.titulo} className="mt-10">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-xl font-medium tracking-[-0.02em]">{b.titulo}</h2>
            <span className="sx-muted text-sm">
              {a.categorias[bi].marcados}/{a.categorias[bi].total}
            </span>
          </div>
          <ul className="mt-4 grid gap-3">
            {b.items.map((it) => {
              const k = n++;
              const id = `c${k + 1}`;
              return (
                <li key={id} className="sx-panel flex gap-4 p-4">
                  <input
                    id={id}
                    type="checkbox"
                    className="mt-1.5 size-4 shrink-0 accent-violet-600"
                    checked={marcados[k]}
                    onChange={(e) => setMarcados((m) => m.map((v, j) => (j === k ? e.target.checked : v)))}
                  />
                  <label htmlFor={id} className="grid gap-1">
                    <span className="font-medium">
                      {k + 1}. {it.t}
                    </span>
                    <span className="sx-muted text-sm">{it.d}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <div className="mt-12 flex flex-wrap items-center gap-4">
        {boton}
        <span className="sx-muted text-sm">
          {a.puntaje} de {a.total} · {a.nivel.nombre}
        </span>
      </div>
    </>
  );
}
