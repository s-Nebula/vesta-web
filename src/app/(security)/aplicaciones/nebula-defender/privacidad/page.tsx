import fs from "node:fs";
import path from "node:path";
import { securityMeta } from "@/components/security/parts";
import { DefenderBar } from "@/components/apps/DefenderBar";

export const metadata = securityMeta(
  "Política de privacidad · Nebula Defender",
  "Nebula Defender no recoge ni envía datos: analiza la memoria solo en su equipo. Qué pasa con los informes, los volcados y los datos de contacto (Ley 1581 de 2012).",
  "/aplicaciones/nebula-defender/privacidad/",
  false,
  "/og-nebula-defender.png",
);

const body = fs.readFileSync(path.join(process.cwd(), "src/content/nebula-defender/privacidad.html"), "utf8");

// Es un fragmento dentro del <main>: una etiqueta de estructura suelta rompe la hidratación.
const etiqueta = /<\/?(html|head|body|main)\b/i.exec(body);
if (etiqueta) {
  throw new Error(`nebula-defender/privacidad.html no debe incluir <${etiqueta[1]}>: es un fragmento, no una página completa.`);
}

export default function Page() {
  return (
    <>
      <DefenderBar />
      <div className="sx-wrap max-w-[52rem] py-14 md:py-20">
        <p className="sx-label" style={{ color: "var(--nebula-defender-texto)" }}>Nebula Defender</p>
        <h1 className="mt-4 text-[clamp(2rem,1.4rem+2.4vw,3.2rem)] font-medium leading-[1.05] tracking-[-0.04em]">Política de privacidad</h1>
        <div className="sx-prose mt-6" dangerouslySetInnerHTML={{ __html: body }} />
      </div>
    </>
  );
}
