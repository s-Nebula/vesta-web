import { certifications } from "@/content/security";

/**
 * Fila quieta con las certificaciones. Cada insignia es un SVG propio con la
 * sigla y el emisor; si algún día se usan las insignias oficiales (Credly), reemplazar
 * <Insignia> por un <img> de public/img/certificaciones/.
 */
function Insignia({ name, issuer, full }: { name: string; issuer: string; full: string }) {
  return (
    <span className="inline-flex items-center gap-3 rounded-xl border border-night-600 bg-night-800 py-2 pl-2 pr-5">
      <svg viewBox="0 0 56 64" aria-hidden="true" className="h-12 w-11 shrink-0">
        <path d="M28 2 53 16v32L28 62 3 48V16z" className="fill-night-700 stroke-night-500" strokeWidth="2.5" />
        <path d="M28 10 46 20v24L28 54 10 44V20z" className="fill-violet-600" />
        <text x="28" y="35.5" textAnchor="middle" className="fill-white" style={{ font: "600 10px var(--font-grotesk), sans-serif", letterSpacing: "0.02em" }}>
          {name}
        </text>
      </svg>
      <span className="grid leading-tight">
        <span className="text-[1.02rem] font-medium text-haze">{name}</span>
        <span className="text-[0.78rem] text-mist">
          {full} · {issuer}
        </span>
      </span>
    </span>
  );
}

export function CertRibbon() {
  return (
    <ul className="sx-wrap flex flex-wrap gap-3 py-6" aria-label="Certificaciones">
      {certifications.map((c) => (
        <li key={c.name}>
          <Insignia {...c} />
        </li>
      ))}
    </ul>
  );
}
