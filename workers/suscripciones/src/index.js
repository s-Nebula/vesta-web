// Recibe el formulario de captación y la baja de la lista.
//
//   POST /api/suscripcion       formulario de /checklist-seguridad/
//   GET  /api/suscripcion/baja?t=TOKEN   enlace de baja que va en cada correo
//
// Sin JavaScript en el navegador: el formulario es HTML normal y aquí se responde
// con una redirección (303) a la página de gracias o de error del sitio estático.

/** Versión del texto de autorización que muestra el formulario. Si cambias el
 * texto en src/content/security/captacion.ts, cambia también esta versión. */
const TEXTO_VERSION = "2026-12-08-v1";
const SITIO = "https://vestasecurity.date";
const CORREO_OK = /^[^\s@<>"']{1,64}@[^\s@<>"']+\.[a-z]{2,}$/i;

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === "/api/suscripcion" && req.method === "POST") return suscribir(req, env);
    if (url.pathname === "/api/suscripcion/baja" && req.method === "GET") return baja(url, env);
    return new Response("No encontrado", { status: 404 });
  },
};

async function suscribir(req, env) {
  // Solo formularios enviados desde el propio sitio.
  const origen = req.headers.get("Origin");
  if (origen && !/^https:\/\/(www\.)?vestasecurity\.date$/.test(origen)) return ir("/checklist-seguridad/error/");

  let f;
  try {
    f = await req.formData();
  } catch {
    return ir("/checklist-seguridad/error/");
  }
  const campo = (k, max) => String(f.get(k) ?? "").trim().slice(0, max);

  // Trampa para bots: campo oculto que una persona deja vacío.
  if (campo("sitio_web", 200)) return ir("/checklist-seguridad/gracias/");

  const nombre = campo("nombre", 120);
  const correo = campo("correo", 254).toLowerCase();
  const empresa = campo("empresa", 160) || null;
  const autoriza = f.get("autorizacion") === "si";

  // Sin la casilla marcada no hay autorización: no se guarda nada.
  if (!nombre || !CORREO_OK.test(correo) || !autoriza) return ir("/checklist-seguridad/error/");

  const ahora = new Date().toISOString();
  const ip = req.headers.get("CF-Connecting-IP");
  const agente = (req.headers.get("User-Agent") ?? "").slice(0, 300);
  const token = crypto.randomUUID();

  // Si ya existía (o se había dado de baja), queda la autorización nueva.
  await env.DB.batch([
    env.DB.prepare(
      `INSERT INTO suscriptores (correo, nombre, empresa, autorizado_en, texto_version, ip, agente, origen, token_baja)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, '/checklist-seguridad/', ?8)
       ON CONFLICT(correo) DO UPDATE SET nombre = ?2, empresa = ?3, autorizado_en = ?4, texto_version = ?5,
         ip = ?6, agente = ?7, revocado_en = NULL`,
    ).bind(correo, nombre, empresa, ahora, TEXTO_VERSION, ip, agente, token),
    env.DB.prepare(`INSERT INTO eventos (correo, tipo, en, detalle) VALUES (?1, 'autorizacion', ?2, ?3)`).bind(
      correo,
      ahora,
      `texto ${TEXTO_VERSION}; ip ${ip ?? "-"}`,
    ),
  ]);
  return ir("/checklist-seguridad/gracias/");
}

async function baja(url, env) {
  const t = url.searchParams.get("t") ?? "";
  if (!/^[0-9a-f-]{36}$/.test(t)) return pagina("Enlace no válido", "El enlace de baja no es válido. Escríbenos a nebulagnu@proton.me y te retiramos de la lista.", 400);
  const fila = await env.DB.prepare(`SELECT correo, revocado_en FROM suscriptores WHERE token_baja = ?1`).bind(t).first();
  if (!fila) return pagina("Enlace no válido", "No encontramos esa suscripción. Si sigues recibiendo correos, escríbenos a nebulagnu@proton.me.", 404);
  if (!fila.revocado_en) {
    const ahora = new Date().toISOString();
    await env.DB.batch([
      env.DB.prepare(`UPDATE suscriptores SET revocado_en = ?1 WHERE token_baja = ?2`).bind(ahora, t),
      env.DB.prepare(`INSERT INTO eventos (correo, tipo, en, detalle) VALUES (?1, 'revocacion', ?2, 'enlace de baja')`).bind(fila.correo, ahora),
    ]);
  }
  return pagina(
    "Listo, te diste de baja",
    "No te enviaremos más correos informativos de Nebula Auditor. Si además quieres que borremos tus datos, escríbenos a nebulagnu@proton.me.",
  );
}

const ir = (ruta) => Response.redirect(SITIO + ruta, 303);

function pagina(titulo, texto, status = 200) {
  const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>${titulo} · Nebula Auditor</title>
<style>body{font:17px/1.6 system-ui,sans-serif;background:#f3f0fc;color:#17161f;display:grid;place-items:center;min-height:100vh;margin:0;padding:1.5rem}
main{max-width:32rem;background:#fff;border:1px solid #e4e0f1;border-radius:1.25rem;padding:2.5rem}h1{font-size:1.6rem;margin:0 0 .8rem}a{color:#5944c2}</style>
</head><body><main><h1>${titulo}</h1><p>${texto}</p><p><a href="${SITIO}/">Volver a Nebula Auditor</a></p></main></body></html>`;
  return new Response(html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
      "Cache-Control": "no-store",
    },
  });
}
