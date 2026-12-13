import Link from "next/link";
import { nebulaDefender } from "@/content/apps";

const base = "/aplicaciones/nebula-defender/";
const links = [
  ["Qué detecta", `${base}#detecta`],
  ["Cómo funciona", `${base}#como-funciona`],
  ["Instalar", `${base}#instalar`],
  ["Si aparece algo", `${base}#si-aparece-algo`],
  ["Términos", `${base}terminos/`],
  ["Privacidad", `${base}privacidad/`],
] as const;

/** Barra de Nebula Defender bajo la cabecera común (grafito con acento menta). */
export function DefenderBar() {
  return (
    <div className="sticky top-[4.25rem] z-40 border-b border-night-600 bg-night-950/90 backdrop-blur">
      <div className="sx-wrap flex h-12 items-center gap-6">
        <Link href={base} className="flex shrink-0 items-center gap-2 text-[0.92rem] font-medium">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/nebula_defender_icon.svg" alt="" width={24} height={24} className="size-6 rounded-md" />
          Nebula Defender
        </Link>
        <nav aria-label="Nebula Defender" className="no-scrollbar flex-1 overflow-x-auto">
          <ul className="flex gap-1 whitespace-nowrap">
            {links.map(([l, h]) => (
              <li key={h}>
                <Link href={h} className="rounded px-2.5 py-1.5 text-[0.84rem] text-mist hover:text-haze">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={nebulaDefender.instalador.url}
          className="hidden shrink-0 rounded-full bg-[#5FD6B4] px-3.5 py-1.5 text-[0.82rem] font-semibold text-[#0e1014] hover:bg-[#7fe2c6] md:inline-flex"
        >
          Descargar
        </a>
      </div>
    </div>
  );
}
