/**
 * Ilustración de cada servicio en /servicios/ (SVG en línea, decorativas).
 * Colores de la marca, sin contornos marcados ni fondo propio: van sobre la tarjeta
 * de ServiceDetail y funcionan en tema claro y oscuro.
 * Lienzo común de 480 × 270 (16:9).
 */
import type { ReactNode } from "react";

const card = "fill-night-800 stroke-night-600";
const line = "fill-night-600";
/** Degradado definido en <defs> de cada ilustración (idéntico en todas). */
const accent = "fill-[url(#sx-lila)]";
const soft = "fill-violet-400/60";
const alert = "fill-rose-400/80";
const ink = "stroke-violet-400";

function Ventana({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx="14" className={card} strokeWidth="1" />
      <path d={`M1 28V15A14 14 0 0 1 15 1H${w - 15}A14 14 0 0 1 ${w - 1} 15V28Z`} className="fill-night-600" />
      <circle cx="18" cy="15" r="3.5" className="fill-violet-300/70" />
      <circle cx="30" cy="15" r="3.5" className="fill-violet-300/45" />
      <circle cx="42" cy="15" r="3.5" className="fill-violet-300/25" />
      {children}
    </g>
  );
}

/** Escudo con visto bueno, de 88 × 114 a escala 1. */
function Escudo({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M44 0 88 16v34c0 30-19 54-44 64C19 104 0 80 0 50V16z" className={accent} />
      <path d="m24 56 14 14 28-30" className="stroke-white" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Lupa({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <circle r="30" className={`fill-violet-200/20 ${ink}`} strokeWidth="7" />
      <path d="m23 23 27 27" className={ink} strokeWidth="11" strokeLinecap="round" />
    </g>
  );
}

function Candado({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M12 30V20a18 18 0 0 1 36 0v10" className={ink} strokeWidth="7" />
      <rect y="28" width="60" height="46" rx="11" className={accent} />
      <circle cx="30" cy="47" r="5.5" className="fill-white" />
      <path d="M30 49v11" className="stroke-white" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

const escenas: Record<string, ReactNode> = {
  // Conversación y los tres riesgos por escrito
  diagnostico: (
    <>
      <path d="M92 58h118a16 16 0 0 1 16 16v44a16 16 0 0 1-16 16h-84l-24 20v-20h-10a16 16 0 0 1-16-16V74a16 16 0 0 1 16-16z" className={card} strokeWidth="1" />
      <rect x="98" y="80" width="104" height="9" rx="4.5" className={line} />
      <rect x="98" y="102" width="68" height="9" rx="4.5" className={line} />
      <path d="M128 164h80a14 14 0 0 1 14 14v24a14 14 0 0 1-14 14h-4v16l-20-16h-56a14 14 0 0 1-14-14v-24a14 14 0 0 1 14-14z" className={accent} />
      {[146, 168, 190].map((cx) => (
        <circle key={cx} cx={cx} cy="190" r="5" className="fill-white" />
      ))}
      <rect x="264" y="46" width="146" height="178" rx="14" className={card} strokeWidth="1" />
      <rect x="284" y="66" width="70" height="10" rx="5" className={soft} />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(284 ${98 + i * 40})`}>
          <circle cx="11" cy="11" r="11" className={i === 0 ? alert : soft} />
          <rect x="34" y="1" width={72 - i * 8} height="8" rx="4" className={line} />
          <rect x="34" y="15" width={48 - i * 6} height="8" rx="4" className={line} />
        </g>
      ))}
    </>
  ),
  // Medidor de estado y rayo
  express: (
    <>
      <Ventana x={86} y={42} w={270} h={184}>
        <path d="M37 126a52 52 0 0 1 104 0" className="stroke-night-600" strokeWidth="13" strokeLinecap="round" />
        <path d="M37 126a52 52 0 0 1 78-45" className={ink} strokeWidth="13" strokeLinecap="round" />
        <path d="m89 126 20-28" className="stroke-violet-300" strokeWidth="6" strokeLinecap="round" />
        <circle cx="89" cy="126" r="8" className="fill-violet-300" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(168 ${56 + i * 28})`}>
            <rect width="13" height="13" rx="4" className={i === 2 ? alert : soft} />
            <rect x="22" y="2" width={[56, 42, 50, 34][i]} height="9" rx="4.5" className={line} />
          </g>
        ))}
      </Ventana>
      <circle cx="356" cy="196" r="44" className={accent} />
      <path d="m361 167-25 34h18l-5 25 26-35h-19z" className="fill-white" />
    </>
  ),
  // Correo señuelo en un anzuelo y los resultados de la prueba
  phishing: (
    <>
      <rect x="86" y="112" width="184" height="118" rx="14" className={card} strokeWidth="1" />
      <path d="m94 122 84 62 84-62" className={ink} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M178 22v80a24 24 0 0 1-48 0v-8" className="stroke-violet-300" strokeWidth="7" strokeLinecap="round" />
      <path d="m118 104 12-16 12 16" className="stroke-violet-300" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="270" cy="114" r="12" className={alert} />
      <rect x="298" y="64" width="116" height="140" rx="14" className={card} strokeWidth="1" />
      <rect x="314" y="82" width="58" height="9" rx="4.5" className={line} />
      <rect x="316" y="118" width="20" height="68" rx="6" className={accent} />
      <rect x="346" y="142" width="20" height="44" rx="6" className={soft} />
      <rect x="376" y="164" width="20" height="22" rx="6" className={alert} />
    </>
  ),
  // Router con la WiFi de clientes separada de la caja y las cámaras
  red: (
    <>
      <path d="M240 158v76" className={ink} strokeWidth="3" strokeDasharray="7 8" strokeLinecap="round" />
      <path d="M182 134H112v22M298 134h70v22" className="stroke-night-500" strokeWidth="3" strokeLinejoin="round" />
      <path d="M214 76a37 37 0 0 1 52 0M198 58a60 60 0 0 1 84 0" className={ink} strokeWidth="7" strokeLinecap="round" />
      <circle cx="240" cy="94" r="6" className="fill-violet-400" />
      <rect x="182" y="110" width="116" height="42" rx="12" className={accent} />
      <circle cx="204" cy="131" r="5" className="fill-white" />
      <circle cx="222" cy="131" r="5" className="fill-white/60" />
      <rect x="244" y="127" width="34" height="8" rx="4" className="fill-white/60" />
      {/* clientes */}
      {[72, 120].map((x) => (
        <g key={x} transform={`translate(${x} 160)`}>
          <rect width="36" height="62" rx="8" className={card} strokeWidth="1" />
          <rect x="7" y="10" width="22" height="34" rx="3" className="fill-violet-400/30" />
          <circle cx="18" cy="53" r="3" className={soft} />
        </g>
      ))}
      {/* datáfono y cámara */}
      <rect x="312" y="160" width="46" height="66" rx="9" className={card} strokeWidth="1" />
      <rect x="320" y="168" width="30" height="16" rx="3" className={soft} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} cx={324 + (i % 3) * 11} cy={197 + Math.floor(i / 3) * 13} r="3.5" className={line} />
      ))}
      <path d="M401 198v24M386 224h30" className="stroke-night-500" strokeWidth="5" strokeLinecap="round" />
      <rect x="374" y="164" width="54" height="36" rx="11" className={card} strokeWidth="1" />
      <circle cx="401" cy="182" r="10" className={soft} />
      <circle cx="401" cy="182" r="4" className="fill-night-800" />
    </>
  ),
  // Equipo de oficina con el correo protegido
  oficina: (
    <>
      <path d="M198 192h52l8 32h-68z" className="fill-night-600" />
      <path d="M168 226h112" className="stroke-night-500" strokeWidth="8" strokeLinecap="round" />
      <rect x="92" y="42" width="264" height="152" rx="14" className={card} strokeWidth="1" />
      <rect x="106" y="56" width="236" height="124" rx="6" className="fill-violet-500/10" />
      <rect x="156" y="76" width="122" height="82" rx="10" className={card} strokeWidth="1" />
      <path d="m160 82 57 44 57-44" className={ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="278" cy="78" r="11" className={alert} />
      <Escudo x={314} y={124} k={0.88} />
    </>
  ),
  // Tienda en el navegador
  tienda: (
    <>
      <Ventana x={86} y={38} w={270} h={192}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M${27 + i * 36} 42h36v22a18 18 0 0 1-36 0z`} className={i % 2 ? "fill-violet-400/25" : "fill-violet-500/85"} />
        ))}
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${27 + i * 74} 98)`}>
            <rect width="68" height="76" rx="9" className="fill-night-700" />
            <rect x="19" y="17" width="30" height="24" rx="4" className={soft} />
            <path d="M27 17v-2a7 7 0 0 1 14 0v2" className={ink} strokeWidth="3" />
            <rect x="12" y="54" width="44" height="8" rx="4" className={i === 1 ? alert : line} />
          </g>
        ))}
      </Ventana>
      <Escudo x={318} y={122} k={0.88} />
    </>
  ),
  // Nube con base de datos y reglas de acceso
  firebase: (
    <>
      <path d="M154 190a50 50 0 0 1-5-100 76 76 0 0 1 145-20 61 61 0 0 1 28 120z" className={card} strokeWidth="1" />
      <path d="M190 104v84c0 11 22 20 50 20s50-9 50-20v-84" className={accent} />
      <ellipse cx="240" cy="104" rx="50" ry="19" className="fill-violet-400" />
      <path d="M190 132c0 11 22 20 50 20s50-9 50-20M190 160c0 11 22 20 50 20s50-9 50-20" className="stroke-white/70" strokeWidth="3" />
      <rect x="62" y="162" width="104" height="66" rx="12" className={card} strokeWidth="1" />
      <rect x="78" y="178" width="12" height="12" rx="4" className={soft} />
      <rect x="98" y="180" width="50" height="8" rx="4" className={line} />
      <rect x="78" y="202" width="12" height="12" rx="4" className={alert} />
      <rect x="98" y="204" width="36" height="8" rx="4" className={line} />
      <rect x="314" y="134" width="100" height="98" rx="18" className={card} strokeWidth="1" />
      <Candado x={334} y={145} />
    </>
  ),
  // Aplicación web y su API bajo la mira
  "pentest-web": (
    <>
      <Ventana x={72} y={40} w={262} h={186}>
        <rect x="20" y="46" width="58" height="120" rx="8" className="fill-night-700" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x="30" y={60 + i * 22} width={i === 1 ? 38 : 30} height="8" rx="4" className={i === 1 ? soft : line} />
        ))}
        <path d="m130 72-26 28 26 28M198 72l26 28-26 28M174 62l-20 76" className={ink} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      </Ventana>
      <circle cx="350" cy="170" r="48" className="fill-night-800 stroke-violet-400" strokeWidth="7" />
      <circle cx="350" cy="170" r="25" className="stroke-violet-400/60" strokeWidth="5" />
      <circle cx="350" cy="170" r="9" className={alert} />
      <path d="M350 108v26M350 206v26M288 170h26M386 170h26" className={ink} strokeWidth="7" strokeLinecap="round" />
    </>
  ),
  // Teléfono con el robot de Android
  android: (
    <>
      <rect x="172" y="24" width="128" height="222" rx="22" className={card} strokeWidth="1" />
      <rect x="183" y="44" width="106" height="182" rx="10" className="fill-violet-500/10" />
      <rect x="220" y="32" width="32" height="5" rx="2.5" className={line} />
      <path d="m212 78-9-15M260 78l9-15" className={ink} strokeWidth="5" strokeLinecap="round" />
      <path d="M196 116a40 40 0 0 1 80 0z" className={accent} />
      <circle cx="220" cy="99" r="4.5" className="fill-white" />
      <circle cx="252" cy="99" r="4.5" className="fill-white" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(199 ${140 + i * 25})`}>
          <rect width="13" height="13" rx="4" className={i === 1 ? alert : soft} />
          <rect x="22" y="2" width={[50, 38, 44][i]} height="9" rx="4.5" className={line} />
        </g>
      ))}
      <rect x="72" y="92" width="76" height="76" rx="16" className={card} strokeWidth="1" />
      <path d="m101 114-15 16 15 16M119 114l15 16-15 16" className={ink} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M148 130h24" className="stroke-night-500" strokeWidth="3" strokeDasharray="5 6" />
      <Lupa x={322} y={164} k={1.1} />
    </>
  ),
  // Editor con la línea vulnerable señalada
  codigo: (
    <>
      <Ventana x={82} y={38} w={300} h={192}>
        <rect x="14" y="88.5" width="272" height="24" rx="6" className="fill-rose-400/20" />
        {[
          [0, 46, 70],
          [18, 62, 44],
          [36, 78, 52],
          [36, 40, 92],
          [18, 54, 30],
          [0, 34, 0],
        ].map(([dx, a, b], i) => (
          <g key={i} transform={`translate(24 ${48 + i * 24})`}>
            <rect width="9" height="7" rx="3.5" className={line} />
            <rect x={26 + dx} width={a} height="9" rx="4.5" className={i === 2 ? alert : soft} />
            {b > 0 && <rect x={34 + dx + a} width={b} height="9" rx="4.5" className={line} />}
          </g>
        ))}
      </Ventana>
      <Lupa x={336} y={150} k={1.25} />
    </>
  ),
};

export function ServiceIllustration({ id, className = "" }: { id: string; className?: string }) {
  if (!escenas[id]) return null;
  return (
    <svg viewBox="0 0 480 270" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="sx-lila" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="var(--color-violet-500)" />
          <stop offset="1" stopColor="var(--color-violet-700)" />
        </linearGradient>
      </defs>
      {escenas[id]}
    </svg>
  );
}
