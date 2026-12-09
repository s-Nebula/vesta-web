#!/usr/bin/env bash
# Comprueba que la carpeta compilada contiene el sitio y nada del código fuente.
# Uso: deploy/verify-build.sh out
set -euo pipefail
DIR="${1:-out}"
fail() { echo "ERROR: $*" >&2; exit 1; }

[ -d "$DIR" ] || fail "no existe $DIR"

for page in index.html 404.html robots.txt sitemap.xml .well-known/security.txt \
  servicios/index.html noticias/index.html ciberseguridad-santa-marta/index.html contacto/index.html contacto/gracias/index.html contacto/error/index.html control-parental/index.html \
  checklist-seguridad/index.html checklist-seguridad/gracias/index.html checklist-seguridad/error/index.html \
  aplicaciones/index.html aplicaciones/financial-security/index.html \
  aplicaciones/financial-security/politica-de-datos/index.html aplicaciones/nebula-pdf/index.html \
  plataforma/index.html funcionalidades/index.html mision-y-vision/index.html \
  descargas/index.html ayuda/index.html documentacion/index.html \
  documentacion/terminos-y-condiciones/index.html \
  documentacion/politica-de-privacidad/index.html \
  documentacion/guia-de-usuario/index.html; do
  [ -s "$DIR/$page" ] || fail "falta $page"
done

for forbidden in package.json package-lock.json tsconfig.json next.config.ts src .env .git node_modules legal-source; do
  [ ! -e "$DIR/$forbidden" ] || fail "el sitio compilado contiene $forbidden"
done

if grep -rIl --exclude-dir=_next -E '(BEGIN [A-Z ]*PRIVATE KEY|ghp_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16})' "$DIR" >/dev/null; then
  fail "posible credencial en el sitio compilado"
fi

# Cada página debe llevar su CSP y cada script en línea ejecutable, su huella
# (ver scripts/csp.mjs). Si falta, publicar dejaría la página sin protección o rota.
node --input-type=module -e '
import { readFileSync } from "node:fs";
import { execSync } from "node:child_process";
import { huellas } from "./scripts/csp.mjs";
const dir = process.argv[1];
const paginas = execSync(`find "${dir}" -name "*.html"`).toString().trim().split("\n");
for (const p of paginas) {
  const doc = readFileSync(p, "utf8");
  const m = /<meta http-equiv="Content-Security-Policy" content="([^"]*)"/.exec(doc);
  if (!m) { console.error(`ERROR: ${p} no tiene CSP`); process.exit(1); }
  for (const h of huellas(doc)) {
    if (!m[1].includes(h)) { console.error(`ERROR: ${p}: script en línea sin huella en la CSP`); process.exit(1); }
  }
}
console.log(`CSP: ${paginas.length} páginas verificadas`);
' "$DIR" || fail "CSP incompleta"

echo "OK: $(find "$DIR" -type f | wc -l) archivos, $(du -sh "$DIR" | cut -f1)"
