# Fotos e ilustraciones del sitio de seguridad

## Fotos (public/img/seguridad/)

Todas son **CC0** (dominio público: uso comercial sin pedir permiso ni dar crédito),
de StockSnap, encontradas con la API de Openverse. Cada una en WebP a 480 y 960 px
de ancho (`<id>-480.webp`, `<id>-960.webp`). Se sirven desde el propio sitio (la CSP
solo permite `img-src 'self' data:`).

| Archivo | Dónde se usa | Original | Autor |
|---|---|---|---|
| comercios | Portada · «Comercios con WiFi y datáfono» | https://stocksnap.io/photo/restaurant-store-JQECRTOLPK | vedanti |
| tiendas | Portada · «Tiendas en línea» | https://stocksnap.io/photo/ecommerce-shopping-RZWM4T2UAD | Negative Space |
| oficinas | Portada · «Consultorios y oficinas» | https://stocksnap.io/photo/doctor-working-WTWX4BZ4FD | Direct Media |
| startups | Portada · «Startups con app» | https://stocksnap.io/photo/team-meeting-VQXYE2ZEHC | Startup Stock Photos |
| trabajo | Portada · «Cómo trabajo» | https://stocksnap.io/photo/coding-programming-PBTF1NEBCG | Negative Space |

Para cambiar una por una foto propia: exportarla a 960 y 480 px de ancho en WebP con
el mismo nombre y actualizar el texto `alt` (en `segments` de src/content/security.ts).
No usar fotos donde se vea la cara de Nebula.

## Ilustraciones

`src/components/security/illustrations.tsx`: SVG propios en los colores de la marca
(funcionan en tema claro y oscuro) e íconos de lucide-react para servicios y pasos.
