import { useId } from "react";

/**
 * Símbolo «Horizonte» de Nebula Auditor (agujero negro con disco de acreción).
 * Geometría copiada de Marca/kit/01-simbolo/simbolo-partes.json (no editar a mano:
 * regenerar con Marca/kit/build_partes.py). Va separado en dos piezas para poder
 * animarlo: «cuerpo» (horizonte + halo) y «disco».
 *
 * El color sale de variables CSS (--nx-g1/--nx-g2): violeta profundo en el tema claro
 * y lavanda en el oscuro. Animaciones en globals.css (clases nx-*), todas dentro de
 * prefers-reduced-motion: no-preference.
 *
 * animacion: "entrada" (cabecera: aparece una vez), "orbita" (fondo: respira lento) o ninguna.
 */
const HOYO = "M173.88 98.42Q148.1 102.92 122.6 109.75Q97.1 116.58 72.53 125.58C74.31 102.73 90.21 82.44 113.6 76.17C137 69.9 160.91 79.52 173.88 98.42ZM183.47 134.22C181.69 157.06 165.79 177.35 142.4 183.62C119 189.89 95.09 180.27 82.12 161.37Q107.9 156.88 133.4 150.04Q158.9 143.21 183.47 134.22Z";
const HALO = "M203.36 94.05Q193.93 95.2 184.53 96.66C169.97 71.86 140.16 58.77 111.03 66.57C81.9 74.38 62.64 100.62 62.43 129.38Q53.56 132.81 44.81 136.54C41.63 97.15 66.88 59.89 106.41 49.3C145.93 38.71 186.43 58.35 203.36 94.05ZM201.47 127.28C202.69 160.76 180.76 191.86 147.02 200.89C113.29 209.93 78.75 193.97 63.07 164.37Q67.27 163.78 71.47 163.13C86.03 187.93 115.84 201.02 144.97 193.22C174.1 185.41 193.36 159.17 193.57 130.41Q197.53 128.88 201.47 127.28Z";
const DISCO = "M236 100.96C202.93 117.24 167.79 130.55 130.83 140.45C93.87 150.35 56.78 156.4 20 158.83C53.07 142.55 88.21 129.25 125.17 119.34C162.13 109.44 199.22 103.39 236 100.96Z";
export const NX_CENTRO = "128.0px 129.9px";

type Props = {
  className?: string;
  titulo?: string;
  animacion?: "entrada" | "orbita" | "ninguna";
};

export function NebulaSimbolo({ className = "", titulo, animacion = "ninguna" }: Props) {
  const id = useId().replace(/:/g, "");
  const relleno = `url(#nx-g-${id})`;
  return (
    <svg
      viewBox="0 0 256 256"
      className={`nx nx-${animacion} ${className}`}
      role={titulo ? "img" : undefined}
      aria-label={titulo}
      aria-hidden={titulo ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient id={`nx-g-${id}`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: "var(--nx-g1)" }} />
          <stop offset="1" style={{ stopColor: "var(--nx-g2)" }} />
        </linearGradient>
      </defs>
      <g className="nx-cuerpo" fill={relleno} style={{ transformOrigin: NX_CENTRO }}>
        <path className="nx-hoyo" d={HOYO} />
        <path className="nx-halo" d={HALO} />
      </g>
      <g className="nx-disco" fill={relleno} style={{ transformOrigin: NX_CENTRO }}>
        <path d={DISCO} />
      </g>
    </svg>
  );
}
