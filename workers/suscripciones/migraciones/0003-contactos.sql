-- Solicitudes del formulario de contacto (/contacto/ y /ciberseguridad-santa-marta/).
-- Se guardan para poder responder y como prueba de la autorización (Ley 1581 de 2012).
-- No entran a la lista de correos: quien escribe aquí no queda suscrito.
CREATE TABLE IF NOT EXISTS contactos (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  en             TEXT NOT NULL,          -- ISO 8601 UTC
  nombre         TEXT NOT NULL,
  correo         TEXT,
  telefono       TEXT,
  empresa        TEXT,
  ciudad         TEXT,
  servicio       TEXT,
  urgente        INTEGER NOT NULL DEFAULT 0,
  mensaje        TEXT NOT NULL,
  texto_version  TEXT NOT NULL,          -- versión del texto de autorización que aceptó
  origen         TEXT,                   -- página desde la que escribió
  ip             TEXT,
  agente         TEXT,
  avisado        INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS contactos_ip_en ON contactos (ip, en);
