-- Suscriptores con su autorización. Nunca se borra la fila al darse de baja:
-- se marca revocado_en, porque la prueba de la autorización y de la revocación
-- también hay que poder mostrarla. Si el titular pide SUPRESIÓN, se borra la fila.
CREATE TABLE IF NOT EXISTS suscriptores (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  correo         TEXT NOT NULL UNIQUE COLLATE NOCASE,
  nombre         TEXT NOT NULL,
  empresa        TEXT,
  -- Prueba de la autorización
  autorizado_en  TEXT NOT NULL,          -- ISO 8601 UTC
  texto_version  TEXT NOT NULL,          -- versión del texto de autorización que aceptó
  ip             TEXT,
  agente         TEXT,
  origen         TEXT NOT NULL,          -- página donde se dio la autorización
  -- Baja
  token_baja     TEXT NOT NULL UNIQUE,
  revocado_en    TEXT
);

-- Historial: cada autorización y cada revocación queda registrada.
CREATE TABLE IF NOT EXISTS eventos (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  correo     TEXT NOT NULL COLLATE NOCASE,
  tipo       TEXT NOT NULL CHECK (tipo IN ('autorizacion', 'revocacion')),
  en         TEXT NOT NULL,
  detalle    TEXT
);

-- Correos de la secuencia ya enviados (uno por paso y persona).
CREATE TABLE IF NOT EXISTS envios (
  correo      TEXT NOT NULL COLLATE NOCASE,
  paso        INTEGER NOT NULL,
  enviado_en  TEXT NOT NULL,
  mensaje_id  TEXT,
  PRIMARY KEY (correo, paso)
);

-- Formulario de contacto (ver migraciones/0003-contactos.sql).
CREATE TABLE IF NOT EXISTS contactos (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  en             TEXT NOT NULL,
  nombre         TEXT NOT NULL,
  correo         TEXT,
  telefono       TEXT,
  empresa        TEXT,
  ciudad         TEXT,
  servicio       TEXT,
  urgente        INTEGER NOT NULL DEFAULT 0,
  mensaje        TEXT NOT NULL,
  texto_version  TEXT NOT NULL,
  origen         TEXT,
  ip             TEXT,
  agente         TEXT,
  avisado        INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS contactos_ip_en ON contactos (ip, en);
