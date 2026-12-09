// Recibe el formulario de captación y la baja de la lista.
//
//   POST /api/suscripcion       formulario de /checklist-seguridad/
//   GET  /api/suscripcion/baja?t=TOKEN   enlace de baja que va en cada correo
//   POST /api/suscripcion/baja?t=TOKEN   baja con un clic desde el gestor de correo (RFC 8058)
//   cron diario                 envía los pasos 4 y 12 de la secuencia (ver correos.js)
//   POST /api/contacto          formulario de contacto (/contacto/ y /ciberseguridad-santa-marta/)
//
// Sin JavaScript en el navegador: el formulario es HTML normal y aquí se responde
// con una redirección (303) a la página de gracias o de error del sitio estático.
//
// Los correos salen por la API de Brevo (secreto BREVO_API_KEY). Sin la llave,
// todo lo demás funciona y los correos simplemente no se envían.

import { PASOS, SITIO, aviso, avisoContacto, correo } from "./correos.js";

/** Versión del texto de autorización que muestra el formulario. Si cambias el
 * texto en src/content/security/captacion.ts, cambia también esta versión. */
const TEXTO_VERSION = "2026-12-08-v2";
const CORREO_OK = /^[^\s@<>"']{1,64}@[^\s@<>"']+\.[a-z]{2,}$/i;
/** Frenos contra bots que inscriben correos ajenos: cada inscripción hace que
 * Brevo envíe una bienvenida desde nuestro dominio. */
const MAX_POR_IP_HORA = 3;
const MAX_POR_DIA = 200;

/** Formulario de contacto. Si cambias el texto de la casilla en
 * src/content/security/contacto.ts, cambia también esta versión. */
const CONTACTO_VERSION = "2026-12-09-v1";
const CONTACTO_MAX_IP_HORA = 5;
const CONTACTO_MAX_DIA = 100;
const SERVICIOS_CONTACTO = new Set([
  "diagnostico", "express", "red", "oficina", "tienda", "firebase", "pentest-web", "android", "codigo", "vigia", "urgente", "otro",
]);

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (url.pathname === "/api/suscripcion" && req.method === "POST") return suscribir(req, env, ctx);
    if (url.pathname === "/api/suscripcion/baja" && req.method === "GET") return baja(url, env);
    if (url.pathname === "/api/suscripcion/baja" && req.method === "POST") return baja(url, env, true);
    if (url.pathname === "/api/contacto" && req.method === "POST") return contacto(req, env, ctx);
    return new Response("No encontrado", { status: 404 });
  },
  async scheduled(_evento, env, ctx) {
    ctx.waitUntil(secuencia(env));
  },
};

async function suscribir(req, env, ctx) {
  // Solo formularios enviados desde el propio sitio. Los navegadores siempre
  // mandan Origin en un POST; un script que no lo manda no es un visitante.
  const origen = req.headers.get("Origin");
  if (!origen || !/^https:\/\/(www\.)?vestasecurity\.date$/.test(origen)) return ir("/checklist-seguridad/error/");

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
  if (await demasiadas(env, ip)) return ir("/checklist-seguridad/error/");
  const agente = (req.headers.get("User-Agent") ?? "").slice(0, 300);
  const token = crypto.randomUUID();

  // Si se había dado de baja y vuelve a autorizar, la secuencia empieza de nuevo.
  const previo = await env.DB.prepare(`SELECT revocado_en FROM suscriptores WHERE correo = ?1`).bind(correo).first();
  if (previo?.revocado_en) await env.DB.prepare(`DELETE FROM envios WHERE correo = ?1`).bind(correo).run();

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
  // Bienvenida y aviso al dueño sin hacer esperar la redirección.
  ctx.waitUntil(
    (async () => {
      const fila = await env.DB.prepare(`SELECT nombre, correo, token_baja FROM suscriptores WHERE correo = ?1`).bind(correo).first();
      await enviarPaso(env, fila, 0);
      if (!previo && env.AVISO_A) {
        const a = aviso({ nombre, correo, empresa, ip });
        await brevo(env, { to: env.AVISO_A, asunto: a.asunto, html: a.html, texto: a.texto, etiqueta: "aviso-suscriptor" });
      }
    })().catch((e) => console.error("bienvenida:", e)),
  );
  return ir("/checklist-seguridad/gracias/");
}

/**
 * Formulario de contacto: guarda la solicitud y avisa a AVISO_A por correo.
 * A quien escribe no se le envía nada automático (evita que un bot use el
 * formulario para mandar correos a terceros desde nuestro dominio).
 */
async function contacto(req, env, ctx) {
  const origen = req.headers.get("Origin");
  if (!origen || !/^https:\/\/(www\.)?vestasecurity\.date$/.test(origen)) return ir("/contacto/error/");

  let f;
  try {
    f = await req.formData();
  } catch {
    return ir("/contacto/error/");
  }
  const campo = (k, max) => String(f.get(k) ?? "").trim().slice(0, max);

  // Trampa para bots.
  if (campo("sitio_web", 200)) return ir("/contacto/gracias/");

  const nombre = campo("nombre", 120);
  const correo = campo("correo", 254).toLowerCase() || null;
  const telefono = campo("telefono", 40).replace(/[^\d+ ()-]/g, "") || null;
  const empresa = campo("empresa", 160) || null;
  const ciudad = campo("ciudad", 80) || null;
  const servicioPedido = campo("servicio", 40);
  const servicio = SERVICIOS_CONTACTO.has(servicioPedido) ? servicioPedido : null;
  const urgente = f.get("urgente") === "si" || servicio === "urgente";
  const mensaje = campo("mensaje", 4000);
  const autoriza = f.get("autorizacion") === "si";
  const pagina = campo("origen", 120).replace(/[^\w/-]/g, "") || null;

  // Hace falta al menos una forma de responder, el mensaje y la autorización.
  const correoOk = correo && CORREO_OK.test(correo);
  const telefonoOk = telefono && telefono.replace(/\D/g, "").length >= 7;
  if (!nombre || !mensaje || !autoriza || (!correoOk && !telefonoOk) || (correo && !correoOk)) return ir("/contacto/error/");

  const ip = req.headers.get("CF-Connecting-IP");
  if (await demasiadosContactos(env, ip)) return ir("/contacto/error/");
  const agente = (req.headers.get("User-Agent") ?? "").slice(0, 300);
  const en = new Date().toISOString();

  const fila = await env.DB.prepare(
    `INSERT INTO contactos (en, nombre, correo, telefono, empresa, ciudad, servicio, urgente, mensaje, texto_version, origen, ip, agente)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13) RETURNING id`,
  )
    .bind(en, nombre, correo, telefono, empresa, ciudad, servicio, urgente ? 1 : 0, mensaje, CONTACTO_VERSION, pagina, ip, agente)
    .first();

  if (env.AVISO_A) {
    ctx.waitUntil(
      (async () => {
        const a = avisoContacto({ nombre, correo, telefono, empresa, ciudad, servicio, urgente, mensaje, origen: pagina, ip, en });
        const id = await brevo(env, {
          to: env.AVISO_A,
          asunto: a.asunto,
          html: a.html,
          texto: a.texto,
          etiqueta: "aviso-contacto",
          responderA: correoOk ? correo : undefined,
        });
        if (id) await env.DB.prepare(`UPDATE contactos SET avisado = 1 WHERE id = ?1`).bind(fila.id).run();
      })().catch((e) => console.error("aviso contacto:", e)),
    );
  }
  return ir("/contacto/gracias/");
}

async function demasiadosContactos(env, ip) {
  const hace = (ms) => new Date(Date.now() - ms).toISOString();
  const dia = await env.DB.prepare(`SELECT count(*) AS n FROM contactos WHERE en > ?1`).bind(hace(86_400_000)).first();
  if (dia.n >= CONTACTO_MAX_DIA) {
    console.error(`tope diario de ${CONTACTO_MAX_DIA} contactos alcanzado`);
    return true;
  }
  if (!ip) return false;
  const hora = await env.DB.prepare(`SELECT count(*) AS n FROM contactos WHERE ip = ?2 AND en > ?1`).bind(hace(3_600_000), ip).first();
  return hora.n >= CONTACTO_MAX_IP_HORA;
}

/** Límite por IP (por hora) y total (por día), contando las autorizaciones registradas. */
async function demasiadas(env, ip) {
  const hace = (ms) => new Date(Date.now() - ms).toISOString();
  const dia = await env.DB.prepare(`SELECT count(*) AS n FROM eventos WHERE tipo = 'autorizacion' AND en > ?1`)
    .bind(hace(86_400_000))
    .first();
  if (dia.n >= MAX_POR_DIA) {
    console.error(`tope diario de ${MAX_POR_DIA} inscripciones alcanzado`);
    return true;
  }
  if (!ip) return false;
  const hora = await env.DB.prepare(`SELECT count(*) AS n FROM suscriptores WHERE ip = ?2 AND autorizado_en > ?1`)
    .bind(hace(3_600_000), ip)
    .first();
  return hora.n >= MAX_POR_IP_HORA;
}

const enlaceBaja = (token) => `${SITIO}/api/suscripcion/baja?t=${token}`;

/** Envía un paso de la secuencia si no se ha enviado ya. */
async function enviarPaso(env, fila, paso) {
  const ya = await env.DB.prepare(`SELECT 1 FROM envios WHERE correo = ?1 AND paso = ?2`).bind(fila.correo, paso).first();
  if (ya) return false;
  const baja = enlaceBaja(fila.token_baja);
  const c = correo(paso, { nombre: fila.nombre, baja });
  const id = await brevo(env, { to: fila.correo, nombre: fila.nombre, asunto: c.asunto, html: c.html, texto: c.texto, baja, etiqueta: `checklist-paso-${paso}` });
  if (!id) return false;
  await env.DB.prepare(`INSERT OR IGNORE INTO envios (correo, paso, enviado_en, mensaje_id) VALUES (?1, ?2, ?3, ?4)`)
    .bind(fila.correo, paso, new Date().toISOString(), id)
    .run();
  return true;
}

/** Tarea diaria: pasos 4 y 12 a quien le toque y no se haya dado de baja. */
async function secuencia(env) {
  for (const paso of PASOS.filter((p) => p > 0)) {
    // Ventana de 7 días: si el cron falló unos días, se pone al día; nunca escribe a suscriptores muy viejos.
    const { results } = await env.DB.prepare(
      `SELECT s.nombre, s.correo, s.token_baja FROM suscriptores s
       WHERE s.revocado_en IS NULL
         AND julianday('now') - julianday(s.autorizado_en) BETWEEN ?1 AND ?1 + 7
         AND EXISTS (SELECT 1 FROM envios e WHERE e.correo = s.correo AND e.paso = 0)
         AND NOT EXISTS (SELECT 1 FROM envios e WHERE e.correo = s.correo AND e.paso = ?1)
       LIMIT 100`,
    )
      .bind(paso)
      .all();
    let n = 0;
    for (const fila of results) if (await enviarPaso(env, fila, paso).catch((e) => console.error(`paso ${paso}:`, e))) n++;
    console.log(`secuencia paso ${paso}: ${n} de ${results.length}`);
  }
}

/** Envía un correo por la API de Brevo. Devuelve el id del mensaje, o null. */
async function brevo(env, { to, nombre, asunto, html, texto, baja, etiqueta, responderA }) {
  if (!env.BREVO_API_KEY) {
    console.log(`sin BREVO_API_KEY: no se envía «${asunto}»`);
    return null;
  }
  const cuerpo = {
    sender: { name: "Nebula · Nebula Auditor", email: env.REMITENTE },
    to: [nombre ? { email: to, name: nombre } : { email: to }],
    replyTo: { email: responderA ?? env.RESPONDER_A },
    subject: asunto,
    htmlContent: html,
    textContent: texto,
    tags: [etiqueta],
  };
  if (baja) cuerpo.headers = { "List-Unsubscribe": `<${baja}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" };
  const r = await fetch(`${env.BREVO_API ?? "https://api.brevo.com"}/v3/smtp/email`, {
    method: "POST",
    headers: { "api-key": env.BREVO_API_KEY, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify(cuerpo),
  });
  if (!r.ok) {
    console.error(`Brevo ${r.status}: ${(await r.text()).slice(0, 300)}`);
    return null;
  }
  return (await r.json()).messageId ?? "ok";
}

async function baja(url, env, unClic = false) {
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
  if (unClic) return new Response("ok");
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
