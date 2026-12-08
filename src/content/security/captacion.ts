/**
 * Página de captación /checklist-seguridad/: texto de autorización y checklist.
 *
 * IMPORTANTE: si cambias `autorizacion`, sube `autorizacionVersion` aquí Y la
 * constante TEXTO_VERSION de workers/suscripciones/src/index.js. Cada suscriptor
 * queda guardado con la versión que aceptó: es la prueba de la autorización
 * (Ley 1581 de 2012, art. 9; Decreto 1377 de 2013, art. 7).
 */

export const autorizacionVersion = "2026-12-08-v2";

/** Texto junto a la casilla (la casilla va SIN marcar por defecto). */
export const autorizacion =
  "Autorizo a FORBIDDEN S.A.S. (Nebula Auditor), NIT 901.653.270-2, a tratar mi nombre, correo y empresa para enviarme el checklist " +
  "y, máximo dos veces al mes, información sobre seguridad digital, novedades y ofertas de sus servicios, y a medir si abro esos correos y en qué " +
  "enlaces doy clic. Sé que puedo conocer, " +
  "actualizar, rectificar y suprimir mis datos, y retirar esta autorización cuando quiera con el enlace de baja de cada correo o " +
  "escribiendo a nebulagnu@proton.me.";

export type Bloque = { titulo: string; items: { t: string; d: string }[] };

/** El checklist que se entrega en /checklist-seguridad/gracias/. */
export const checklist: Bloque[] = [
  {
    titulo: "Correo del negocio",
    items: [
      { t: "Verificación en dos pasos en todas las cuentas de correo", d: "Es la medida que más ataques frena. Actívala primero en el correo del dueño y de quien maneja pagos." },
      { t: "SPF, DKIM y DMARC configurados en tu dominio", d: "Sin ellos, cualquiera puede mandar correos que parecen tuyos a tus clientes y proveedores." },
      { t: "Nadie comparte la misma cuenta", d: "Una cuenta por persona. Si alguien se va, se cierra su cuenta y ya." },
      { t: "Revisas si tus correos aparecen en filtraciones", d: "Busca los correos del negocio en haveibeenpwned.com y cambia la contraseña de los que aparezcan." },
    ],
  },
  {
    titulo: "Contraseñas y accesos",
    items: [
      { t: "Un gestor de contraseñas para el equipo", d: "Bitwarden, 1Password o el que prefieras. Nadie anota claves en papel ni en un Excel." },
      { t: "Ninguna contraseña repetida entre servicios", d: "Si se filtra una, no deben caer las demás." },
      { t: "La banca en línea con token o app, nunca solo con clave", d: "Y con alertas de cada movimiento al celular del dueño." },
      { t: "Sabes quién tiene acceso a qué", d: "Una lista simple: cada sistema, quién entra y con qué permiso. Se revisa cada tres meses." },
    ],
  },
  {
    titulo: "Equipos y red",
    items: [
      { t: "Windows y los programas se actualizan solos", d: "La mayoría de los ataques usan fallas que ya tienen arreglo publicado." },
      { t: "Antivirus activo en todos los equipos", d: "Microsoft Defender basta si está encendido y actualizado." },
      { t: "La clave del wifi no es la que trae el router", d: "Y la red de clientes está separada de la red donde están la caja y los computadores." },
      { t: "Cambiaste la clave de administración del router", d: "La de fábrica está publicada en internet para cada modelo." },
    ],
  },
  {
    titulo: "Página web",
    items: [
      { t: "Tu web abre con HTTPS y el candado sin advertencias", d: "Y el certificado se renueva solo." },
      { t: "WordPress, plantillas y plugins al día", d: "Borra los plugins que no usas: cada uno es una puerta más." },
      { t: "El panel de administración no usa «admin» como usuario", d: "Y tiene verificación en dos pasos." },
      { t: "Hay copia de seguridad de la web fuera del hosting", d: "Si el hosting cae o te hackean, puedes volver a montarla." },
    ],
  },
  {
    titulo: "Copias de seguridad y personas",
    items: [
      { t: "Copia automática de la información importante", d: "Regla 3-2-1: tres copias, en dos medios distintos, una fuera del negocio." },
      { t: "Probaste restaurar una copia este año", d: "Una copia que nunca se ha probado no sirve como copia." },
      { t: "El equipo sabe reconocer un correo o mensaje falso", d: "Facturas falsas, «cambio de cuenta bancaria del proveedor», premios: se confirma por otro medio antes de pagar." },
      { t: "Sabes qué hacer si te hackean", d: "A quién llamar, qué desconectar y dónde está la copia. Escrito en una hoja, no solo en la cabeza." },
    ],
  },
];
