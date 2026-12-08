# Suscripciones (lista de correo con autorización)

Worker de Cloudflare que recibe el formulario de `/checklist-seguridad/` y guarda a
cada suscriptor en D1 **con la prueba de su autorización** (fecha, versión del texto,
IP y navegador), como exige la Ley 1581 de 2012 y el Decreto 1377 de 2013.

| Ruta | Qué hace |
|---|---|
| `POST /api/suscripcion` | Guarda la suscripción y redirige a `/checklist-seguridad/gracias/` (o `/error/`). |
| `GET /api/suscripcion/baja?t=TOKEN` | Baja con un clic. Va en **cada** correo que envíes. |

Corre en el mismo dominio que el sitio (rutas del Worker en la zona de Cloudflare), así que
la CSP `form-action 'self'` no cambia y la página no necesita JavaScript.

## Publicar (una sola vez)

```bash
cd workers/suscripciones
npx wrangler login                                   # abre el navegador
npx wrangler d1 create nebula-suscripciones          # copia el database_id a wrangler.toml
npx wrangler d1 execute nebula-suscripciones --remote --file=schema.sql
npx wrangler deploy
```

Comprueba: llena el formulario en https://vestasecurity.date/checklist-seguridad/ y mira la fila:

```bash
npx wrangler d1 execute nebula-suscripciones --remote --command "SELECT correo, autorizado_en, revocado_en FROM suscriptores"
```

## Sacar la lista para un envío

Solo los que **no** se han dado de baja, con su enlace de baja personal:

```bash
npx wrangler d1 execute nebula-suscripciones --remote --json --command \
 "SELECT nombre, correo, 'https://vestasecurity.date/api/suscripcion/baja?t=' || token_baja AS baja
  FROM suscriptores WHERE revocado_en IS NULL" > lista.json
```

`lista.json` tiene datos personales: no lo subas al repositorio ni lo compartas; bórralo tras el envío.

## Reglas para cada envío

- Solo a la lista de arriba. Nunca a correos sacados de redes sociales, comprados o «encontrados».
- Máximo dos correos al mes (es lo que dice el texto que aceptaron).
- Cada correo lleva el enlace de baja personal y quién lo envía (FORBIDDEN S.A.S., NIT, dirección).
- Usa un servicio de envío masivo (Brevo, MailerLite…) y no tu buzón personal: importa la lista
  con el enlace de baja como campo personalizado. Si el servicio da su propio enlace de baja,
  marca aquí también las bajas que se registren allá.

## Solicitudes de los titulares

- **Baja** (revocar): `UPDATE suscriptores SET revocado_en = datetime('now') WHERE correo = '...'`
  y una fila en `eventos` con `tipo = 'revocacion'`.
- **Supresión**: `DELETE FROM suscriptores WHERE correo = '...'` (y sus `eventos`). Responde en
  máximo 15 días hábiles (política, punto 8).

## Si cambias el texto de autorización

Cambia `autorizacion` en `src/content/security/captacion.ts`, sube `autorizacionVersion` allí
y `TEXTO_VERSION` en `src/index.js` al mismo valor, y publica los dos (sitio y Worker).
