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

### Página de servicios (`servicio-<id>-480|960.webp`)

| Archivo | Servicio | Original | Autor |
|---|---|---|---|
| servicio-diagnostico | diagnostico | https://stocksnap.io/photo/writing-papers-Y01VDYAX63 | Helloquence |
| servicio-express | express | https://stocksnap.io/photo/macbook-laptop-UNB7V2H5L4 | Negative Space |
| servicio-red | red | https://stocksnap.io/photo/people-man-V5ZVS5WP3K | Zachary Staines |
| servicio-oficina | oficina | https://stocksnap.io/photo/doctor-patient-EDI8LWKSBB | Direct Media |
| servicio-tienda | tienda | https://stocksnap.io/photo/box-boxes-WP1KHDXGOY | Bench Accounting |
| servicio-firebase | firebase | https://stocksnap.io/photo/coding-programming-U3W2SHOLWQ | Ilya Pavlov |
| servicio-pentest-web | pentest-web | https://stocksnap.io/photo/coding-business-DZ1EFM9PIK | Marc Chouinard |
| servicio-android | android | https://stocksnap.io/photo/iphone-smartphone-ODN23L0AC9 | Adrianna Calvo |
| servicio-codigo | codigo | https://stocksnap.io/photo/computer-keyboard-A28WZDTYEY | Luca Bravo |

### Página de aplicaciones (`app-<id>-480|960.webp`)

| Archivo | App | Original | Autor |
|---|---|---|---|
| app-vesta | vesta | https://stocksnap.io/photo/kids-father-9WQZIXIHTA | Direct Media |
| app-financial | financial | https://stocksnap.io/photo/man-reading-Q8ZB5OUXFY | LinkedIn Sales Navigator |
| app-nebula-pdf | nebula-pdf | https://stocksnap.io/photo/books-reading-DU0O1PCIMH | Raymond Sam |

Para cambiar una por una foto propia: exportarla a 960 y 480 px de ancho en WebP con
el mismo nombre y actualizar el texto `alt` (portada: `segments` en src/content/security.ts; servicios: `serviceFotos` en src/components/security/illustrations.tsx; aplicaciones: `photoAlt` en src/content/apps.ts).
No usar fotos donde se vea la cara de Nebula.

## Ilustraciones

`src/components/security/illustrations.tsx`: SVG propios en los colores de la marca
(funcionan en tema claro y oscuro) e íconos de lucide-react para servicios y pasos.
