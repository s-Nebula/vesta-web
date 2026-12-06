import fs from "node:fs";
import path from "node:path";
import { securityMeta } from "@/components/security/parts";

export const metadata = securityMeta(
  "Aviso de privacidad",
  "Aviso de privacidad de FORBIDDEN S.A.S. (Vesta Security): responsable, finalidades, derechos del titular y canal para ejercerlos (Ley 1581 de 2012).",
  "/aviso-de-privacidad/",
);

/** Fragmento del aviso (HTML, sin etiquetas de estructura). */
const body = fs.readFileSync(path.join(process.cwd(), "src/content/security/aviso-privacidad.html"), "utf8");

const etiqueta = /<\/?(html|head|body|main)\b/i.exec(body);
if (etiqueta) {
  throw new Error(`aviso-privacidad.html no debe incluir <${etiqueta[1]}>: es un fragmento, no una página completa.`);
}

export default function Page() {
  return (
    <div className="sx-wrap max-w-[52rem] py-14 md:py-20">
      <p className="sx-label">Vesta Security</p>
      <h1 className="mt-4 text-[clamp(2rem,1.4rem+2.4vw,3.2rem)] font-medium leading-[1.05] tracking-[-0.04em]">
        Aviso de privacidad
      </h1>
      <div className="sx-prose mt-6" dangerouslySetInnerHTML={{ __html: body }} />
    </div>
  );
}
