/**
 * Fondo de las páginas de Nebula Auditor: un campo de estrellas tenue y el símbolo
 * «Horizonte» grande y casi transparente. El símbolo está animado (clases nx-orbita en
 * globals.css): entra al cargar, gira e inclina el disco al desplazarse y el disco oscila
 * despacio. La nebulosa «de verdad» vive en la portada (NebulosaHex).
 */
import { NebulaSimbolo } from "@/components/brand/NebulaSimbolo";

export function Nebula() {
  return (
    <div aria-hidden="true" className="nebula pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="nebula-stars absolute inset-0" />
      <div className="nebula-stars nebula-stars-2 absolute inset-0" />
      <NebulaSimbolo className="nebula-simbolo absolute" animacion="orbita" />
    </div>
  );
}
