import fs from "node:fs";
import path from "node:path";
import { securityMeta } from "@/components/security/parts";

export const metadata = securityMeta(
  "Política de tratamiento de datos",
  "Cómo trata FORBIDDEN S.A.S. (Vesta Security) los datos personales: responsable, finalidades, derechos del titular, datos durante las auditorías, seguridad y conservación (Ley 1581 de 2012).",
  "/politica-de-tratamiento-de-datos/",
);

/** Fragmento de la política (HTML, sin etiquetas de estructura). */
const body = fs.readFileSync(path.join(process.cwd(), "src/content/security/politica-datos.html"), "utf8");

// Debe ser un fragmento que va dentro del <main>. Una etiqueta de estructura suelta
// rompe la hidratación de React; mejor que falle la compilación.
const etiqueta = /<\/?(html|head|body|main)\b/i.exec(body);
if (etiqueta) {
  throw new Error(`politica-datos.html no debe incluir <${etiqueta[1]}>: es un fragmento, no una página completa.`);
}

export default function Page() {
  return (
    <div className="sx-wrap max-w-[52rem] py-14 md:py-20">
      <p className="sx-label">Vesta Security</p>
      <h1 className="mt-4 text-[clamp(2rem,1.4rem+2.4vw,3.2rem)] font-medium leading-[1.05] tracking-[-0.04em]">
        Política de tratamiento de datos personales
      </h1>
      <div className="sx-prose mt-6" dangerouslySetInnerHTML={{ __html: body }} />
    </div>
  );
}
