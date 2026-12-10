/**
 * Ilustraciones propias (SVG en línea, sin scripts: no afectan la CSP).
 * Usan los colores de la marca vía clases de Tailwind, así funcionan en claro y oscuro.
 */
import {
  Building2,
  Code,
  FileChartColumn,
  FileText,
  Flame,
  Globe,
  MessageCircle,
  PenLine,
  RefreshCw,
  ScanSearch,
  ShoppingCart,
  Smartphone,
  Stethoscope,
  Wifi,
  Zap,
  type LucideIcon,
} from "lucide-react";

/** Ícono de cada servicio (por id de services en content/security.ts). */
export const serviceIcons: Record<string, LucideIcon> = {
  diagnostico: Stethoscope,
  express: Zap,
  red: Wifi,
  oficina: Building2,
  tienda: ShoppingCart,
  firebase: Flame,
  "pentest-web": Globe,
  android: Smartphone,
  codigo: Code,
};

/**
 * Foto de cada servicio en /servicios/: public/img/seguridad/servicio-<id>-480|960.webp
 * (CC0, ver docs/FOTOS.md). El valor es el texto alternativo.
 */
export const serviceFotos: Record<string, string> = {
  diagnostico: "Dos personas conversando frente a un portátil con una libreta de notas",
  express: "Portátil abierto mostrando gráficas sobre un escritorio",
  red: "Barista atendiendo detrás del mostrador de una cafetería",
  oficina: "Médico atendiendo a un paciente en su consultorio con computador",
  tienda: "Persona empacando una caja para un envío junto a su portátil",
  firebase: "Código de programación en una pantalla oscura",
  "pentest-web": "Manos escribiendo código en un portátil",
  android: "Mano sosteniendo un teléfono celular",
  codigo: "Código fuente en la pantalla de un portátil",
};

/** Íconos de los 6 pasos de «Cómo trabajo», en orden. */
export const stepIcons: LucideIcon[] = [MessageCircle, FileText, PenLine, ScanSearch, FileChartColumn, RefreshCw];

/** Caja de ícono neutra: el color lo lleva el texto, no el ícono. */
export function IconBadge({ icon: Icon, className = "" }: { icon: LucideIcon; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-grid size-10 shrink-0 place-items-center rounded-lg border border-night-600 bg-night-700 text-mist ${className}`}
    >
      <Icon className="size-[18px]" strokeWidth={1.5} />
    </span>
  );
}

/**
 * Escena: una ventana de navegador con un escudo y una lupa que revisa una lista
 * de hallazgos. Decorativa (aria-hidden).
 */
export function AuditIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 300" fill="none" aria-hidden="true" className={className}>
      {/* halo */}
      <ellipse cx="210" cy="160" rx="190" ry="120" className="fill-violet-500/10" />
      <circle cx="350" cy="58" r="6" className="fill-violet-400/50" />
      <circle cx="62" cy="230" r="4" className="fill-violet-400/40" />
      <circle cx="380" cy="210" r="3" className="fill-violet-300/50" />

      {/* ventana */}
      <rect x="60" y="48" width="260" height="190" rx="16" className="fill-night-900 stroke-night-600" strokeWidth="2" />
      <path d="M60 64a16 16 0 0 1 16-16h228a16 16 0 0 1 16 16v14H60z" className="fill-night-800" />
      <circle cx="80" cy="63" r="4" className="fill-violet-300/70" />
      <circle cx="94" cy="63" r="4" className="fill-violet-300/45" />
      <circle cx="108" cy="63" r="4" className="fill-violet-300/25" />
      <rect x="128" y="57" width="150" height="12" rx="6" className="fill-night-950" />

      {/* lista de hallazgos */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(84 ${100 + i * 30})`}>
          <rect width="14" height="14" rx="4" className={i === 1 ? "fill-rose-400/80" : "fill-violet-400/60"} />
          <rect x="24" y="2" width={i === 1 ? 120 : 140 - i * 18} height="10" rx="5" className="fill-night-600" />
        </g>
      ))}

      {/* escudo */}
      <g transform="translate(222 104)">
        <path
          d="M52 0 96 16v34c0 30-19 54-44 64C27 104 8 80 8 50V16z"
          className="fill-violet-500/85 stroke-violet-300"
          strokeWidth="2"
        />
        <path d="m32 56 14 14 28-30" className="stroke-white" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* lupa */}
      <g transform="translate(140 150) rotate(-12)">
        <circle cx="34" cy="34" r="30" className="fill-violet-200/20 stroke-violet-400" strokeWidth="7" />
        <path d="M56 58 84 86" className="stroke-violet-400" strokeWidth="11" strokeLinecap="round" />
      </g>
    </svg>
  );
}
