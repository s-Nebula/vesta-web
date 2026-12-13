import { nebulaDefender } from "@/content/apps";

/** Manifiesto que consulta la app de Windows para saber si hay una versión nueva.
 *  La app solo acepta URLs del release de GitHub y comprueba el sha256 al descargar. */
export const dynamic = "force-static";

export function GET() {
  const { version, date, notas, instalador } = nebulaDefender;
  return Response.json({
    version,
    fecha: date,
    notas,
    windows: { url: instalador.url, sha256: instalador.sha256, bytes: instalador.bytes },
  });
}
