# Contenido pendiente

Lo que el sitio no puede inventar y necesita del equipo de Vesta.

## Hecho en la 1.1

- Enlaces de descarga en `https://vestasecurity.date/downloads/` (servidos por Nginx desde
  `/var/www/vesta-downloads/`). Si se recompila un APK, hay que actualizar `sizeBytes` y `sha256`.
- Fecha de publicación de la 1.1.0: 22/11/2026.
- Capturas reales de la 1.1 (el mapa y el código QR van difuminados).
- Faltan capturas de la interfaz en inglés y del aviso de app bloqueada del Tracker.

## Servicios de seguridad (portada nueva)

- **Horario de atención** del bloque de contacto: «Lunes a viernes, 8:00 a. m. a 6:00 p. m.» es una propuesta
  (`src/components/security/parts.tsx`).
- **Precios** en `src/content/security.ts` (antes de IVA). Revisarlos cada año.
- **Imagen para redes** de servicios: `public/og-servicios.png` (precio «desde» y certificaciones dibujados; si cambian, regenerarla con `scripts/marca/` y subir el `?v=` en `securityMeta`).
- La portada de la app pasó de `/` a `/control-parental/`. Las demás URL de la app no cambiaron.
- **Financial Security** se mudó a `/aplicaciones/financial-security/`. En el servidor, `financial.vestasecurity.date`
  debe redirigir `/`, `/index.html` y `/politica-datos.html` a las páginas nuevas y seguir sirviendo `/downloads/`
  (la app consulta `/downloads/version.json` para actualizarse). Al publicar una versión nueva de Financial,
  actualizar `version` y las huellas en `src/content/apps.ts`.
- **Nebula PDF**: el APK se sirve desde `/var/www/vesta-downloads/Nebula-PDF-<versión>.apk`, firmado. Al publicar otra
  versión, subir el archivo con su número y actualizar `nebulaPdf` en `src/content/apps.ts`. La 1.1.0 estrenó clave de
  firma porque la de la 1.0.1 se perdió: conservarla, o habrá que volver a pedir que desinstalen.

## Confirmar

4. **Textos de «Quiénes somos»** (`src/content/institutional.ts`): requieren aprobación.
5. **Dirección**: la Política de privacidad indica «Cra 28 #12-50, Santa Marta» (Decreto 1377 de 2013).

## Opcional

6. **PDF oficiales** de Términos, Política y Guía (`pdfUrl` en `src/content/legal.ts`).
7. **Ficha de Google Play** si se publica (`playStoreUrl`).

## Confirmado

- Dominios: `https://vestasecurity.date` y `https://www.vestasecurity.date`, en Cloudflare.
- Versión 1.1: vinculación por QR, zonas seguras, botón SOS, modo estudio, límites, peticiones,
  búsqueda segura, versión en inglés.
- Despliegue: GitHub Actions → rama `deploy` → servidor con Nginx (ver `docs/DESPLIEGUE.md`).
