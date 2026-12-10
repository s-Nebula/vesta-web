"use client";

import { useState } from "react";

export type FilaServicio = { id: string; grupo: string; nombre: string; para: string; duracion: string; precio: string; total: string };

/**
 * Resumen de servicios con filtro por tipo de cliente. Al cambiar de filtro las filas
 * entran de nuevo con un fundido corto (la clave del tbody cambia y repite la animación).
 */
export function TablaServicios({ filas, grupos }: { filas: FilaServicio[]; grupos: { id: string; nombre: string }[] }) {
  const [filtro, setFiltro] = useState("todos");
  const visibles = filtro === "todos" ? filas : filas.filter((f) => f.grupo === filtro);
  const opciones = [{ id: "todos", nombre: "Todos" }, ...grupos];

  return (
    <div className="mt-10">
      <div role="group" aria-label="Filtrar servicios" className="inline-flex flex-wrap gap-1 rounded-xl border border-night-600 bg-night-800 p-1">
        {opciones.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={filtro === o.id}
            onClick={() => setFiltro(o.id)}
            className={`rounded-lg px-3 py-1.5 text-[0.88rem] font-medium transition-colors ${
              filtro === o.id ? "bg-night-700 text-haze shadow-[inset_0_0_0_1px_var(--color-night-500)]" : "text-mist hover:text-haze"
            }`}
          >
            {o.nombre}
          </button>
        ))}
      </div>
      <div className="sx-panel mt-4 overflow-x-auto">
        <table className="w-full min-w-[44rem] border-collapse text-left text-[0.92rem]">
          <thead>
            <tr className="sx-mono border-b border-night-600 text-[0.8rem] text-dim">
              <th scope="col" className="px-5 py-3.5 font-normal">Servicio</th>
              <th scope="col" className="py-3.5 pr-4 font-normal">Para</th>
              <th scope="col" className="py-3.5 pr-4 font-normal">Duración</th>
              <th scope="col" className="py-3.5 pr-4 text-right font-normal">Precio + IVA</th>
              <th scope="col" className="py-3.5 pr-5 text-right font-normal">Total</th>
            </tr>
          </thead>
          <tbody key={filtro} className="tabla-entra">
            {visibles.map((f) => (
              <tr key={f.id} className="border-b border-night-600 transition-colors last:border-0 hover:bg-night-900">
                <th scope="row" className="px-5 py-3.5 font-medium">
                  <a href={`#${f.id}`} className="transition-colors hover:text-violet-300">
                    {f.nombre}
                  </a>
                </th>
                <td className="py-3.5 pr-4 text-mist">{f.para}</td>
                <td className="py-3.5 pr-4 text-mist">{f.duracion}</td>
                <td className="py-3.5 pr-4 text-right font-medium tabular-nums">{f.precio}</td>
                <td className="py-3.5 pr-5 text-right tabular-nums text-dim">{f.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
