import fs from "node:fs";
import path from "node:path";
import { securityMeta } from "@/components/security/parts";
import { DefenderBar } from "@/components/apps/DefenderBar";

export const metadata = securityMeta(
  "Términos de uso · Nebula Defender",
  "Condiciones de uso de Nebula Defender: software libre GPL-3.0, uso solo en equipos propios o autorizados (Ley 1273 de 2009), volcados de memoria, límites del análisis y responsabilidad.",
  "/aplicaciones/nebula-defender/terminos/",
  false,
  "/og-nebula-defender.png",
);

const body = fs.readFileSync(path.join(process.cwd(), "src/content/nebula-defender/terminos.html"), "utf8");

// Es un fragmento dentro del <main>: una etiqueta de estructura suelta rompe la hidratación.
const etiqueta = /<\/?(html|head|body|main)\b/i.exec(body);
if (etiqueta) {
  throw new Error(`nebula-defender/terminos.html no debe incluir <${etiqueta[1]}>: es un fragmento, no una página completa.`);
}

export default function Page() {
  return (
    <>
      <DefenderBar />
      <div className="sx-wrap max-w-[52rem] py-14 md:py-20">
        <p className="sx-label" style={{ color: "var(--nebula-defender-texto)" }}>Nebula Defender</p>
        <h1 className="mt-4 text-[clamp(2rem,1.4rem+2.4vw,3.2rem)] font-medium leading-[1.05] tracking-[-0.04em]">Términos de uso</h1>
        <div className="sx-prose mt-6" dangerouslySetInnerHTML={{ __html: body }} />
      </div>
    </>
  );
}
