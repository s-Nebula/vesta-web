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
# Bases creadas antes del 2026-12-08 sin la tabla envios:
npx wrangler d1 execute nebula-suscripciones --remote --file=migraciones/0002-envios.sql
```

Comprueba: llena el formulario en https://vestasecurity.date/checklist-seguridad/ y mira la fila:

```bash
npx wrangler d1 execute nebula-suscripciones --remote --command "SELECT correo, autorizado_en, revocado_en FROM suscriptores"
```

## Correos automáticos (Brevo)

El Worker envía, por la API de Brevo (`src/correos.js`):

| Cuándo | Correo |
|---|---|
| Al suscribirse | Bienvenida con el enlace al checklist y «¿cuántos marcaste?» |
| Al suscribirse | Aviso a `AVISO_A` (tu correo) con los datos del suscriptor nuevo |
| Día 4 | Correos falsos (SPF, DKIM, DMARC) → Chequeo Digital Express |
| Día 12 | Invitación al diagnóstico gratuito |

Los días 4 y 12 los manda un cron diario (9:00 a. m. de Colombia) y solo a quien no se dio de
baja. La tabla `envios` evita duplicados. Así se cumple el «máximo dos veces al mes» del texto de
autorización: la bienvenida entrega lo que pidió y no cuenta. Cada correo trae el enlace de baja
y la cabecera `List-Unsubscribe` (baja con un clic desde Gmail o Outlook). Las respuestas llegan a
`RESPONDER_A`.

### Configurar Brevo (una sola vez)

1. Crea la cuenta en https://www.brevo.com (el plan gratis permite 300 correos al día).
2. **Senders, Domains & Dedicated IPs → Domains → Add a domain**: `vestasecurity.date`.
   Elige la autenticación automática con Cloudflare, o copia en Cloudflare DNS los registros
   que indique (código de Brevo, DKIM y DMARC). Espera a que salga «Authenticated».
3. **Senders → Add a sender**: `hola@vestasecurity.date`, nombre «Nebula · Nebula Auditor».
4. **SMTP & API → API Keys → Generate a new API key**, y guárdala en el Worker (no la pegues
   en ningún chat ni archivo):
   ```bash
   npx wrangler secret put BREVO_API_KEY
   ```
5. Prueba: llena el formulario con tu propio correo. Debe llegarte la bienvenida y el aviso.

Si un envío falla, queda en el registro del Worker (`npx wrangler tail`) y se reintenta en el
siguiente cron (pasos 4 y 12). La bienvenida no se reintenta.

### Probar en local sin enviar correos

`.dev.vars` (ignorado por git) con `BREVO_API_KEY=cualquiera` y `BREVO_API=http://127.0.0.1:9999`
apunta el Worker a un servidor falso. `npx wrangler dev --local --test-scheduled` y luego
`curl localhost:8787/__scheduled` ejecuta el cron.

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
- Para boletines aparte de la secuencia, usa las campañas de Brevo y no tu buzón personal: importa la lista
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

## Formulario de contacto (`POST /api/contacto`, desde 2026-12-09)

Lo usan `/contacto/` y `/ciberseguridad-santa-marta/`. Guarda cada solicitud en la tabla
`contactos` (con la versión del texto de autorización, IP y página) y envía un aviso a
`AVISO_A` por Brevo; si respondes ese aviso, la respuesta le llega a quien escribió.
A quien escribe **no** se le envía nada automático ni queda suscrito a la lista.

Frenos: Origin obligatorio, campo trampa `sitio_web`, 5 solicitudes por IP por hora y 100
al día. Pide nombre, mensaje, la casilla de autorización y al menos correo o teléfono.

Para activarlo (una vez, desde tu equipo):

```sh
npx wrangler d1 execute nebula-suscripciones --remote --file=migraciones/0003-contactos.sql
npx wrangler deploy          # agrega las rutas /api/contacto*
```

**Despliega el Worker ANTES de publicar el sitio** con el formulario: sin la ruta, el
formulario llega al servidor web y devuelve la página 404.

Ver las solicitudes:

```sh
npx wrangler d1 execute nebula-suscripciones --remote --command \
  "SELECT en, nombre, correo, telefono, servicio, urgente, avisado FROM contactos ORDER BY id DESC LIMIT 20"
```
