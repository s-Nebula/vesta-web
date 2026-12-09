/**
 * Formulario de contacto (/contacto/ y /ciberseguridad-santa-marta/).
 *
 * IMPORTANTE: si cambias `contactoAutorizacion`, sube `contactoVersion` aquí Y la
 * constante CONTACTO_VERSION de workers/suscripciones/src/index.js: cada solicitud
 * queda guardada con la versión que aceptó (Ley 1581 de 2012, art. 9).
 */
export const contactoVersion = "2026-12-09-v1";

/** Texto junto a la casilla (SIN marcar por defecto). Solo cubre responder: no suscribe a correos. */
export const contactoAutorizacion =
  "Autorizo a FORBIDDEN S.A.S. (Nebula Auditor), NIT 901.653.270-2, a usar estos datos solo para responder mi solicitud " +
  "y enviarme la propuesta que pido. No me suscribe a ninguna lista. Puedo conocer, actualizar, rectificar y suprimir mis datos " +
  "escribiendo a nebulagnu@proton.me.";

/** Opciones del campo «¿Qué necesitas?». Los valores deben existir en SERVICIOS_CONTACTO del Worker. */
export const contactoServicios: { value: string; label: string }[] = [
  { value: "diagnostico", label: "Diagnóstico gratuito (no sé por dónde empezar)" },
  { value: "urgente", label: "Urgente: creo que me hackearon" },
  { value: "express", label: "Chequeo Digital Express" },
  { value: "red", label: "Red Segura para Comercios (WiFi, datáfono, cámaras)" },
  { value: "oficina", label: "Oficina Protegida (equipos, Microsoft 365 o Google Workspace)" },
  { value: "tienda", label: "Tienda en Línea Segura" },
  { value: "firebase", label: "Auditoría de Firebase" },
  { value: "pentest-web", label: "Pentest de app web o API" },
  { value: "android", label: "Pentest de app Android" },
  { value: "codigo", label: "Revisión de código seguro" },
  { value: "vigia", label: "Plan Vigía (monitoreo mensual)" },
  { value: "otro", label: "Otra cosa" },
];
