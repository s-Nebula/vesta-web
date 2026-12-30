/**
 * Ilustraciones propias (SVG en línea, sin scripts: no afectan la CSP).
 * Usan los colores de la marca vía clases de Tailwind, así funcionan en claro y oscuro.
 */
import {
  Building2,
  Code,
  FileChartColumn,
  FileText,
  Fish,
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
  phishing: Fish,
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

/**
 * Ilustración dibujada para cada tipo de negocio de la portada (reemplaza las
 * fotos de stock). SVG en línea, con los tokens de marca vía clases Tailwind,
 * así contrasta bien en claro y en oscuro.
 */
const segmentoSvgs: Record<string, React.ReactNode> = {
  comercios: (
    <>
      <rect x="78" y="60" width="134" height="74" rx="6" className="fill-night-800 stroke-night-500" strokeWidth="2" />
      <path d="M70 60 L80 38 H210 L220 60 Z" className="fill-night-700 stroke-night-500" strokeWidth="2" />
      <path
        d="M78 60 q8 11 16 0 q8 11 16 0 q8 11 16 0 q8 11 16 0 q8 11 16 0 q8 11 16 0 q8 11 16 0 q8 11 16 0 q8 11 16 0"
        className="stroke-violet-400"
        strokeWidth="2.5"
      />
      <rect x="92" y="40" width="20" height="18" className="fill-violet-500/50" />
      <rect x="132" y="40" width="20" height="18" className="fill-violet-400/45" />
      <rect x="172" y="40" width="20" height="18" className="fill-violet-500/50" />
      <rect x="96" y="86" width="40" height="48" rx="3" className="fill-night-700 stroke-night-500" strokeWidth="2" />
      <circle cx="128" cy="112" r="2.5" className="fill-violet-500" />
      <rect x="150" y="86" width="50" height="34" rx="3" className="fill-night-700 stroke-night-500" strokeWidth="2" />
      <path d="M150 103 H200 M175 86 V120" className="stroke-night-500" strokeWidth="1.5" />
      <path d="M238 92 a22 22 0 0 1 36 0" className="stroke-violet-400" strokeWidth="3" strokeLinecap="round" />
      <path d="M246 100 a12 12 0 0 1 20 0" className="stroke-violet-400" strokeWidth="3" strokeLinecap="round" />
      <circle cx="256" cy="110" r="3" className="fill-violet-500" />
    </>
  ),
  tiendas: (
    <>
      <rect x="70" y="26" width="200" height="104" rx="10" className="fill-night-800 stroke-night-500" strokeWidth="2" />
      <path d="M70 50 H270" className="stroke-night-500" strokeWidth="2" />
      <circle cx="86" cy="38" r="3.5" className="fill-rose-400" />
      <circle cx="98" cy="38" r="3.5" className="fill-amber-400" />
      <circle cx="110" cy="38" r="3.5" className="fill-emerald-400" />
      <rect x="134" y="33" width="120" height="10" rx="5" className="fill-night-700" />
      <rect x="88" y="66" width="60" height="46" rx="6" className="fill-night-700 stroke-night-500" strokeWidth="2" />
      <rect x="158" y="66" width="60" height="46" rx="6" className="fill-night-700 stroke-night-500" strokeWidth="2" />
      <path d="M100 82 h34 M100 94 h22" className="stroke-violet-400" strokeWidth="3" strokeLinecap="round" />
      <path d="M170 82 h34 M170 94 h22" className="stroke-violet-500" strokeWidth="3" strokeLinecap="round" />
      <circle cx="232" cy="100" r="22" className="fill-violet-600" />
      <path d="M222 92 h3 l3 13 h10 l3 -8 h-15" className="stroke-white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="228" cy="108" r="1.6" className="fill-white" />
      <circle cx="236" cy="108" r="1.6" className="fill-white" />
    </>
  ),
  oficinas: (
    <>
      <rect x="78" y="30" width="96" height="104" rx="6" className="fill-night-800 stroke-night-500" strokeWidth="2" />
      <g className="fill-night-700 stroke-night-500" strokeWidth="2">
        <rect x="90" y="44" width="18" height="16" rx="2" />
        <rect x="118" y="44" width="18" height="16" rx="2" />
        <rect x="146" y="44" width="18" height="16" rx="2" />
        <rect x="90" y="70" width="18" height="16" rx="2" />
        <rect x="118" y="70" width="18" height="16" rx="2" />
        <rect x="146" y="70" width="18" height="16" rx="2" />
        <rect x="90" y="96" width="18" height="16" rx="2" />
        <rect x="118" y="96" width="18" height="16" rx="2" />
        <rect x="146" y="96" width="18" height="16" rx="2" />
      </g>
      <rect x="192" y="58" width="78" height="64" rx="8" className="fill-night-700 stroke-night-500" strokeWidth="2" />
      <path d="M208 80 h46 M208 94 h46 M208 108 h28" className="stroke-night-500" strokeWidth="3" strokeLinecap="round" />
      <circle cx="231" cy="52" r="16" className="fill-violet-600" />
      <path d="M231 45 v14 M224 52 h14" className="stroke-white" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  startups: (
    <>
      <rect x="134" y="20" width="74" height="112" rx="14" className="fill-night-800 stroke-night-500" strokeWidth="2" />
      <rect x="144" y="34" width="54" height="84" rx="6" className="fill-night-700 stroke-night-500" strokeWidth="2" />
      <rect x="160" y="26" width="22" height="3.5" rx="1.75" className="fill-night-500" />
      <path d="M152 96 L166 80 L178 88 L196 64" className="stroke-violet-400" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="152" cy="96" r="3" className="fill-violet-500" />
      <circle cx="196" cy="64" r="3" className="fill-violet-500" />
      <circle cx="171" cy="108" r="13" className="fill-violet-600" />
      <path d="M165 108 l4 4 l7 -8" className="stroke-white" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M236 52 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 Z" className="fill-violet-400/70" />
    </>
  ),
};

export function SegmentoIlustracion({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 340 150" fill="none" aria-hidden="true" className={className}>
      {segmentoSvgs[id] ?? null}
    </svg>
  );
}

/** Ilustración de «Cómo trabajo»: auditar código de forma segura (portátil + escudo + lupa). */
export function TrabajoIlustracion({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 240" fill="none" aria-hidden="true" className={className}>
      <path d="M40 176 H280 L296 202 H24 Z" className="fill-night-700 stroke-night-500" strokeWidth="2" strokeLinejoin="round" />
      <rect x="132" y="176" width="56" height="6" rx="3" className="fill-night-500" />
      <rect x="58" y="44" width="204" height="132" rx="10" className="fill-night-800 stroke-night-500" strokeWidth="2" />
      <rect x="70" y="56" width="180" height="108" rx="6" className="fill-night-900 stroke-night-500" strokeWidth="1.5" />
      <g strokeLinecap="round" strokeWidth="4">
        <path d="M84 78 h20" className="stroke-violet-400" />
        <path d="M110 78 h60" className="stroke-night-500" />
        <path d="M84 94 h40" className="stroke-night-500" />
        <path d="M130 94 h46" className="stroke-violet-500" />
        <path d="M96 110 h34" className="stroke-night-500" />
        <path d="M136 110 h54" className="stroke-night-500" />
        <path d="M84 126 h30" className="stroke-violet-400" />
        <path d="M120 126 h40" className="stroke-night-500" />
        <path d="M96 142 h58" className="stroke-night-500" />
      </g>
      <g transform="translate(206 24)">
        <path d="M30 0 56 9 V28 C56 45 45 59 30 64 C15 59 4 45 4 28 V9 Z" className="fill-violet-600 stroke-violet-300" strokeWidth="2" />
        <path d="M18 31 l8 8 l16 -18" className="stroke-white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
      <g transform="translate(150 116)">
        <circle cx="26" cy="26" r="24" className="fill-violet-500/15 stroke-violet-400" strokeWidth="5" />
        <path d="M44 44 L66 66" className="stroke-violet-400" strokeWidth="8" strokeLinecap="round" />
      </g>
    </svg>
  );
}
