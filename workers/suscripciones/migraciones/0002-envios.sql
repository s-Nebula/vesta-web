-- 2026-12-08: secuencia de correos. Aplicar a la base ya creada:
--   npx wrangler d1 execute nebula-suscripciones --remote --file=migraciones/0002-envios.sql
CREATE TABLE IF NOT EXISTS envios (
  correo      TEXT NOT NULL COLLATE NOCASE,
  paso        INTEGER NOT NULL,
  enviado_en  TEXT NOT NULL,
  mensaje_id  TEXT,
  PRIMARY KEY (correo, paso)
);
