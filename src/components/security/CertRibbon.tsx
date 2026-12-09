import { certifications } from "@/content/security";

/**
 * Cinta que gira con las certificaciones (solo CSS: se detiene con
 * prefers-reduced-motion). Cada insignia es un SVG propio con la sigla y el
 * emisor; si algún día se usan las insignias oficiales (Credly), reemplazar
 * <Insignia> por un <img> de public/img/certificaciones/.
 */
function Insignia({ name, issuer, full }: { name: string; issuer: string; full: string }) {
  return (
    <span className="inline-flex items-center gap-3 rounded-2xl border border-night-500 bg-night-900 py-2 pl-2 pr-5 shadow-sm">
      <svg viewBox="0 0 56 64" aria-hidden="true" className="h-12 w-11 shrink-0">
        <path d="M28 2 53 16v32L28 62 3 48V16z" className="fill-violet-500/15 stroke-violet-400" strokeWidth="2.5" />
        <path d="M28 10 46 20v24L28 54 10 44V20z" className="fill-violet-600" />
        <text x="28" y="35.5" textAnchor="middle" className="fill-white" style={{ font: "700 10px var(--font-grotesk), sans-serif", letterSpacing: "0.02em" }}>
          {name}
        </text>
      </svg>
      <span className="grid leading-tight">
        <span className="text-[1.02rem] font-semibold tracking-tight text-haze">{name}</span>
        <span className="text-[0.78rem] text-mist">
          {full} · {issuer}
        </span>
      </span>
    </span>
  );
}

export function CertRibbon() {
  // Se repite para que la cinta quede llena aunque sean pocas certificaciones.
  const lista = [...certifications, ...certifications];
  const fila = (oculta: boolean) =>
    lista.map((c, i) => (
      <span key={`${oculta}-${i}`} aria-hidden={oculta || i >= certifications.length || undefined} className="flex shrink-0">
        <Insignia {...c} />
      </span>
    ));
  return (
    <div className="relative overflow-hidden py-6" role="region" aria-label="Certificaciones">
      <div className="sx-certs -mx-8">
        <div className="sx-certs-track">
          {fila(false)}
          {fila(true)}
        </div>
      </div>
    </div>
  );
}
