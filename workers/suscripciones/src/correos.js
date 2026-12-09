// Correos de la secuencia del checklist y aviso al dueño.
//
// Secuencia (respeta el «máximo dos veces al mes» del texto de autorización:
// la bienvenida entrega lo que pidió y no cuenta como informativo):
//   paso 0  · al suscribirse · entrega del checklist + «¿cuántos marcaste?»
//   paso 4  · día 4          · correos falsos (SPF/DMARC) → Chequeo Digital Express
//   paso 12 · día 12         · invitación al diagnóstico gratuito
//
// Cada correo lleva quién lo envía, por qué lo recibe y el enlace de baja.

export const SITIO = "https://vestasecurity.date";
const WA = "https://wa.me/573246167956?text=" + encodeURIComponent("Hola, vengo del checklist y quiero agendar el diagnóstico gratuito.");

/** Pasos de la secuencia: días después de la autorización. */
export const PASOS = [0, 4, 12];

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** Primer nombre, para el saludo. */
const primerNombre = (n) => String(n ?? "").trim().split(/\s+/)[0] || "";

function marco({ cuerpo, baja }) {
  return `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;background:#f3f0fc;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#17161f">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f0fc;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #e4e0f1;border-radius:16px">
<tr><td style="padding:28px 32px 8px;font-size:18px;font-weight:700;letter-spacing:-0.02em">NEBULA <span style="font-weight:400;color:#5944c2">Auditor</span></td></tr>
<tr><td style="padding:8px 32px 28px;font-size:16px;line-height:1.6">${cuerpo}</td></tr>
</table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px"><tr><td style="padding:18px 32px;font-size:12px;line-height:1.6;color:#6a687e">
Recibes este correo porque descargaste el checklist de seguridad en vestasecurity.date y autorizaste que te escribiéramos (máximo dos veces al mes).<br>
FORBIDDEN S.A.S. (Nebula Auditor) · NIT 901.653.270-2 · Carrera 28 # 12-50, Santa Marta, Colombia.<br>
<a href="${baja}" style="color:#5944c2">Darme de baja</a> · <a href="${SITIO}/politica-de-tratamiento-de-datos/" style="color:#5944c2">Política de datos</a>
</td></tr></table>
</td></tr></table></body></html>`;
}

const boton = (href, texto) =>
  `<p style="margin:24px 0"><a href="${href}" style="display:inline-block;background:#6d5bc8;color:#ffffff;text-decoration:none;font-weight:600;padding:12px 22px;border-radius:999px">${texto}</a></p>`;

const firma = `<p style="margin-top:24px">Un saludo,<br><b>Nebula</b><br><span style="color:#6a687e">Nebula Auditor · Santa Marta</span></p>`;

/** Devuelve { asunto, html, texto } del paso pedido. */
export function correo(paso, { nombre, baja }) {
  const hola = primerNombre(nombre) ? `Hola, ${esc(primerNombre(nombre))}:` : "Hola:";
  const holaTxt = primerNombre(nombre) ? `Hola, ${primerNombre(nombre)}:` : "Hola:";
  const pie = `\n\n--\nRecibes este correo porque descargaste el checklist en vestasecurity.date.\nFORBIDDEN S.A.S. (Nebula Auditor) · NIT 901.653.270-2 · Santa Marta, Colombia.\nDarte de baja: ${baja}`;

  if (paso === 0) {
    const url = `${SITIO}/checklist-seguridad/gracias/`;
    return {
      asunto: "Tu checklist de seguridad (20 controles)",
      html: marco({
        baja,
        cuerpo: `<p>${hola}</p>
<p>Gracias por descargar el checklist. Aquí lo tienes para volver a él cuando quieras:</p>
${boton(url, "Abrir el checklist")}
<p>Tómate 15 minutos y marca lo que ya tienes. <b>Lo que quede sin marcar es tu lista de pendientes</b>, y está en orden: empieza por arriba. Al terminar, descarga tu <b>informe en PDF</b>: trae tu puntaje, tus 3 prioridades y qué te recomiendo.</p>
<p>Y una pregunta: <b>¿cuántos de los 20 marcaste?</b> Respóndeme este correo solo con el número. Leo cada respuesta y te digo, sin costo, por cuál pendiente empezaría yo en tu caso.</p>
${firma}`,
      }),
      texto: `${holaTxt}\n\nGracias por descargar el checklist. Aquí lo tienes: ${url}\n\nMarca lo que ya tienes. Lo que quede sin marcar es tu lista de pendientes, en orden: empieza por arriba. Al terminar, descarga tu informe en PDF con tu puntaje, tus 3 prioridades y qué te recomiendo.\n\nUna pregunta: ¿cuántos de los 20 marcaste? Respóndeme solo con el número y te digo por cuál pendiente empezaría yo en tu caso.\n\nUn saludo,\nNebula — Nebula Auditor${pie}`,
    };
  }

  if (paso === 4) {
    const url = `${SITIO}/servicios/#express`;
    return {
      asunto: "¿Alguien puede enviar correos con el nombre de tu negocio?",
      html: marco({
        baja,
        cuerpo: `<p>${hola}</p>
<p>De los 20 controles del checklist, el que más negocios tienen sin hacer es el número 2: <b>SPF, DKIM y DMARC</b>.</p>
<p>Suena técnico, pero el problema es simple: sin esos tres registros, <b>cualquier persona puede enviar un correo que parece salir de tu dominio</b>. Es el truco detrás del fraude más común con pequeños negocios: un «proveedor» que avisa que cambió de cuenta bancaria, o una factura falsa que le llega a tu cliente con tu nombre.</p>
<p><b>Cómo revisarlo tú mismo en 2 minutos:</b> entra a <a href="https://mxtoolbox.com/dmarc.aspx" style="color:#5944c2">mxtoolbox.com/dmarc.aspx</a> y escribe el dominio de tu correo (lo que va después de la @). Si dice que no hay registro DMARC, o que está en <code>p=none</code>, tu dominio se puede suplantar.</p>
<p>Si quieres que lo revise yo, el <b>Chequeo Digital Express</b> cubre esto y más: tu web, tu correo y lo que un atacante ve de ti desde internet. Te entrego un informe corto con los arreglos en orden de prioridad, en 3 días hábiles.</p>
${boton(url, "Ver el Chequeo Digital Express")}
<p>¿Dudas? Responde este correo.</p>
${firma}`,
      }),
      texto: `${holaTxt}\n\nDe los 20 controles del checklist, el que más negocios tienen sin hacer es el número 2: SPF, DKIM y DMARC.\n\nSin esos tres registros, cualquiera puede enviar un correo que parece salir de tu dominio: el truco detrás de las facturas falsas y los «cambios de cuenta bancaria».\n\nRevísalo en 2 minutos: entra a https://mxtoolbox.com/dmarc.aspx y escribe el dominio de tu correo. Si no hay DMARC o está en p=none, tu dominio se puede suplantar.\n\nSi quieres que lo revise yo, el Chequeo Digital Express cubre esto y más, con un informe en 3 días hábiles: ${url}\n\n¿Dudas? Responde este correo.\n\nUn saludo,\nNebula — Nebula Auditor${pie}`,
    };
  }

  if (paso === 12) {
    return {
      asunto: "30 minutos para revisar tu negocio, sin costo",
      html: marco({
        baja,
        cuerpo: `<p>${hola}</p>
<p>Hace unos días descargaste el checklist. Si te quedaron varios controles sin marcar, o no sabes cuáles aplican a tu negocio, te ofrezco el <b>diagnóstico gratuito</b>:</p>
<ul style="padding-left:20px">
<li>Hablamos 30 minutos, por videollamada o en persona si estás en Santa Marta.</li>
<li>Reviso desde afuera tu web, tu dominio y tu correo, sin pruebas intrusivas.</li>
<li>Te entrego por escrito los tres riesgos más importantes y qué haría primero.</li>
</ul>
<p>Sin compromiso. A veces la recomendación honesta es que no necesitas contratar nada.</p>
${boton(WA, "Agendar por WhatsApp")}
<p>También puedes responder este correo con el día y la hora que te sirven.</p>
${firma}`,
      }),
      texto: `${holaTxt}\n\nHace unos días descargaste el checklist. Si te quedaron controles sin marcar, te ofrezco el diagnóstico gratuito:\n\n- 30 minutos, por videollamada o en persona en Santa Marta.\n- Reviso desde afuera tu web, tu dominio y tu correo.\n- Te entrego por escrito los tres riesgos principales y qué haría primero.\n\nSin compromiso. Agenda por WhatsApp: ${WA}\no responde este correo con el día y la hora.\n\nUn saludo,\nNebula — Nebula Auditor${pie}`,
    };
  }
  throw new Error(`paso desconocido: ${paso}`);
}

/** Aviso al dueño de que llegó un suscriptor nuevo. */
export function aviso({ nombre, correo: email, empresa, ip }) {
  const filas = [
    ["Nombre", nombre],
    ["Correo", email],
    ["Empresa", empresa || "—"],
    ["IP", ip || "—"],
  ];
  return {
    asunto: `Nuevo suscriptor: ${nombre}${empresa ? ` (${empresa})` : ""}`,
    html: `<p>Llegó un suscriptor nuevo desde /checklist-seguridad/. Ya se le envió la bienvenida.</p>
<table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif;font-size:14px">${filas
      .map(([k, v]) => `<tr><td style="color:#6a687e">${k}</td><td><b>${esc(v)}</b></td></tr>`)
      .join("")}</table>
<p style="font-size:13px;color:#6a687e">Su autorización cubre solo correos (máximo 2 al mes). No le escribas por WhatsApp ni lo llames a menos que te lo pida.</p>`,
    texto: `Suscriptor nuevo desde /checklist-seguridad/:\n${filas.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nSu autorización cubre solo correos (máximo 2 al mes).`,
  };
}

const NOMBRES_SERVICIO = {
  diagnostico: "Diagnóstico gratuito",
  express: "Chequeo Digital Express",
  red: "Red Segura para Comercios",
  oficina: "Oficina Protegida (incluye Microsoft 365 / Google Workspace)",
  tienda: "Tienda en Línea Segura",
  firebase: "Auditoría de Firebase",
  "pentest-web": "Pentest de app web o API",
  android: "Pentest de app Android",
  codigo: "Revisión de código seguro",
  vigia: "Plan Vigía",
  urgente: "URGENTE: incidente en curso",
  otro: "Otro / no sé",
};

/** Aviso al dueño de una solicitud del formulario de contacto. */
export function avisoContacto({ nombre, correo: email, telefono, empresa, ciudad, servicio, urgente, mensaje, origen, ip, en }) {
  const filas = [
    ["Nombre", nombre],
    ["Correo", email || "—"],
    ["Teléfono / WhatsApp", telefono || "—"],
    ["Empresa", empresa || "—"],
    ["Ciudad", ciudad || "—"],
    ["Servicio", NOMBRES_SERVICIO[servicio] ?? "—"],
    ["Página", origen || "—"],
    ["Recibido", en],
    ["IP", ip || "—"],
  ];
  const marca = urgente ? "🚨 URGENTE · " : "";
  return {
    asunto: `${marca}Contacto: ${nombre}${empresa ? ` (${empresa})` : ""}`,
    html: `<p>${urgente ? "<b style=\"color:#b42318\">Marcó la solicitud como URGENTE: el sitio promete respuesta en menos de 24 horas.</b><br>" : ""}Llegó una solicitud desde el formulario de contacto.${email ? " Si respondes a este correo, le llega a la persona." : ""}</p>
<table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif;font-size:14px">${filas
      .map(([k, v]) => `<tr><td style="color:#6a687e">${k}</td><td><b>${esc(v)}</b></td></tr>`)
      .join("")}</table>
<p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap;border-left:3px solid #5944c2;padding-left:12px">${esc(mensaje)}</p>
<p style="font-size:13px;color:#6a687e">Autorizó el uso de sus datos solo para responder esta solicitud: no lo agregues a la lista de correos.</p>`,
    texto: `${urgente ? "URGENTE (respuesta prometida en menos de 24 h)\n\n" : ""}Solicitud del formulario de contacto:\n${filas.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMensaje:\n${mensaje}\n\nAutorizó el uso de sus datos solo para responder esta solicitud.`,
  };
}
