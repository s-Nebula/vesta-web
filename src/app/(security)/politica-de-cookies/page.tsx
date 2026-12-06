import fs from "node:fs";
import path from "node:path";
import { securityMeta } from "@/components/security/parts";

export const metadata = securityMeta(
  "Política de cookies",
  "Qué guarda vestasecurity.date en su navegador: solo su preferencia de tema y una cookie técnica de seguridad. No usamos analítica, publicidad ni seguimiento.",
  "/politica-de-cookies/",
);

/** Fragmento de la política de cookies (HTML, sin etiquetas de estructura). */
const body = fs.readFileSync(path.join(process.cwd(), "src/content/security/politica-cookies.html"), "utf8");

const etiqueta = /<\/?(html|head|body|main)\b/i.exec(body);
if (etiqueta) {
  throw new Error(`politica-cookies.html no debe incluir <${etiqueta[1]}>: es un fragmento, no una página completa.`);
}

export default function Page() {
  return (
    <div className="sx-wrap max-w-[52rem] py-14 md:py-20">
      <p className="sx-label">Nebula Auditor</p>
      <h1 className="mt-4 text-[clamp(2rem,1.4rem+2.4vw,3.2rem)] font-medium leading-[1.05] tracking-[-0.04em]">
        Política de cookies
      </h1>
      <div className="sx-prose mt-6" dangerouslySetInnerHTML={{ __html: body }} />
    </div>
  );
}
