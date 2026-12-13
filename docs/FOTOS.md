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
| app-nebula-defender | nebula-defender | Captura propia: salida real de `nebula-defender escanear` contra el simulador (no es foto de stock) | FORBIDDEN S.A.S. |
| nebula-defender-ventana-prueba | nebula-defender (portada) | Captura propia de la ventana de Nebula Defender 0.2.0 tras «Probar que funciona», en Windows 11 | FORBIDDEN S.A.S. |

### Página de Santa Marta (`sm-<id>-640|1280|1920.webp`)

Estas **no son CC0**: son CC BY o CC BY-SA de Wikimedia Commons y exigen dar crédito.
Los créditos se muestran al final de /ciberseguridad-santa-marta/ (datos en
`fotosSantaMarta` de src/content/security/santa-marta.ts). Si se usan en otra página,
hay que poner allí también el crédito.

| Archivo | Original | Autor | Licencia |
|---|---|---|---|
| sm-bahia | https://commons.wikimedia.org/w/index.php?curid=35774646 | Cesar Ivan Noreña Vega | CC BY-SA 3.0 |
| sm-rodadero | https://commons.wikimedia.org/w/index.php?curid=45689815 | Sheisale | CC BY-SA 4.0 |
| sm-noche | https://commons.wikimedia.org/w/index.php?curid=57716347 | Juan Carlos A. Cabas Arismendy | CC BY-SA 4.0 |
| sm-playa | https://commons.wikimedia.org/w/index.php?curid=26374947 | Julieth Gómez Durán | CC BY 2.0 |

Para cambiar una por una foto propia: exportarla a 960 y 480 px de ancho en WebP con
el mismo nombre y actualizar el texto `alt` (portada: `segments` en src/content/security.ts; servicios: `serviceFotos` en src/components/security/illustrations.tsx; aplicaciones: `photoAlt` en src/content/apps.ts).
No usar fotos donde se vea la cara de Nebula.

## Ilustraciones

`src/components/security/illustrations.tsx`: SVG propios en los colores de la marca
(funcionan en tema claro y oscuro) e íconos de lucide-react para servicios y pasos.
