# Noticias de ciberseguridad (/noticias/)

La página `/noticias/` muestra titulares recientes de otras fuentes: título, fuente,
fecha, un extracto corto (máx. 220 caracteres) y el enlace al original. Nunca se
copia el artículo completo.

## Cómo se actualiza

1. `scripts/noticias.mjs` lee los RSS/Atom de la lista `FUENTES`, se queda con lo
   publicado en los últimos 45 días (máx. 8 por fuente, 40 en total) y escribe
   `src/content/noticias.json`.
2. El flujo **Compilar y publicar** (`.github/workflows/deploy.yml`) ejecuta ese
   script antes de compilar en cada push a `main` y **una vez al día** (`schedule`,
   11:15 UTC = 6:15 a. m. en Colombia). El sitio compilado se publica en la rama
   `deploy` y el servidor lo toma en ≤ 5 min (vesta-deploy.timer).
3. Si una fuente falla se omite; si fallan todas, se usa el `noticias.json` del
   repositorio (la página nunca queda vacía por un fallo de red).

El `noticias.json` del repositorio es solo el respaldo: el diario no se guarda en
`main`. Para refrescarlo a mano: `node scripts/noticias.mjs` y commit.

## Agregar o quitar fuentes

Editar `FUENTES` en `scripts/noticias.mjs` (id, nombre, idioma `es`/`en`, url del
feed y web). Probar con `node scripts/noticias.mjs`: imprime cuántas noticias tomó
de cada fuente.

## Ojo

- GitHub **desactiva los flujos programados** de un repositorio público tras 60 días
  sin actividad (avisa por correo antes). Si pasa, se reactiva en Actions →
  *Compilar y publicar* → *Enable workflow*.
- Los enlaces solo se aceptan en https (http se sube a https) y se les quitan los
  `utm_*`. El texto de los feeds se muestra como texto plano (sin HTML).
