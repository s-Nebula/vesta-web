/**
 * Contenido de /ciberseguridad-santa-marta/ (página local).
 * Fotos: public/img/seguridad/sm-*.webp, con licencia CC BY / CC BY-SA: los créditos
 * de `fotosSantaMarta` se muestran en la página (obligatorio por la licencia).
 */

export type Foto = { id: string; alt: string; titulo: string; autor: string; licencia: string; licenciaUrl: string; original: string };

export const fotosSantaMarta: Record<"bahia" | "rodadero" | "noche" | "playa", Foto> = {
  bahia: {
    id: "sm-bahia",
    alt: "Atardecer sobre la bahía de Santa Marta, con el Morro recortado contra el sol",
    titulo: "Bahía de Santa Marta 04",
    autor: "Cesar Ivan Noreña Vega",
    licencia: "CC BY-SA 3.0",
    licenciaUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    original: "https://commons.wikimedia.org/w/index.php?curid=35774646",
  },
  rodadero: {
    id: "sm-rodadero",
    alt: "Vista desde lo alto de la playa de El Rodadero, con edificios y el mar",
    titulo: "Vista general de la playa de El Rodadero",
    autor: "Sheisale",
    licencia: "CC BY-SA 4.0",
    licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    original: "https://commons.wikimedia.org/w/index.php?curid=45689815",
  },
  noche: {
    id: "sm-noche",
    alt: "Edificios y comercios iluminados de El Rodadero de noche",
    titulo: "El Rodadero, Santa Marta, Magdalena, Colombia",
    autor: "Juan Carlos A. Cabas Arismendy",
    licencia: "CC BY-SA 4.0",
    licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    original: "https://commons.wikimedia.org/w/index.php?curid=57716347",
  },
  playa: {
    id: "sm-playa",
    alt: "Playa de El Rodadero con bañistas, palmeras y edificios al fondo",
    titulo: "El Rodadero, Santa Marta, Colombia",
    autor: "Julieth Gómez Durán",
    licencia: "CC BY 2.0",
    licenciaUrl: "https://creativecommons.org/licenses/by/2.0/",
    original: "https://commons.wikimedia.org/w/index.php?curid=26374947",
  },
};

/** Cifras de la cabecera (datos dados por Nebula). */
export const cifrasSantaMarta: { valor: string; texto: string }[] = [
  { valor: "50+", texto: "auditorías realizadas en Santa Marta y Barranquilla" },
  { valor: "24 h", texto: "respuesta en servicios urgentes, cuando crees que te hackearon" },
  { valor: "Colombia", texto: "cobertura en todo el país: presencial en Santa Marta, remoto en el resto" },
  { valor: "0", texto: "pruebas sin autorización firmada (Ley 1273 de 2009)" },
];

/** Sectores clave: los negocios pequeños de la ciudad. `icono` es un nombre de lucide-react. */
export const sectoresSantaMarta: { icono: string; nombre: string; riesgo: string }[] = [
  {
    icono: "Hotel",
    nombre: "Hoteles, hostales y apartamentos turísticos",
    riesgo: "La WiFi de los huéspedes, el software de reservas y la cuenta de Booking o Airbnb. Una reserva falsa por WhatsApp o un correo suplantado cuesta dinero en plena temporada.",
  },
  {
    icono: "UtensilsCrossed",
    nombre: "Restaurantes, bares y cafés",
    riesgo: "Datáfono, caja y cámaras en la misma red que la WiFi de los clientes. Y la cuenta de Instagram o WhatsApp Business, que es la vitrina del negocio.",
  },
  {
    icono: "Compass",
    nombre: "Operadores turísticos y agencias",
    riesgo: "Tours a Tayrona, Minca o la Sierra que se venden por redes y se pagan por transferencia: suplantar la cuenta del operador es un fraude común.",
  },
  {
    icono: "Store",
    nombre: "Tiendas y comercio del Centro",
    riesgo: "Pagos con datáfono y QR, inventario en el computador de la caja y copias de seguridad que nadie ha probado restaurar.",
  },
  {
    icono: "Stethoscope",
    nombre: "Consultorios médicos y odontológicos",
    riesgo: "Historias clínicas y datos sensibles de pacientes: una filtración es un problema con la Ley 1581 y con la confianza de tus pacientes.",
  },
  {
    icono: "Pill",
    nombre: "Droguerías",
    riesgo: "Software de facturación electrónica, fórmulas y datos de clientes en equipos compartidos por varios turnos.",
  },
  {
    icono: "Building",
    nombre: "Inmobiliarias y administraciones de conjuntos",
    riesgo: "Contratos, cédulas y cuentas bancarias de propietarios y arrendatarios. Los correos con cuentas de pago falsas son el ataque típico.",
  },
  {
    icono: "Briefcase",
    nombre: "Contadores, abogados y oficinas",
    riesgo: "Microsoft 365 o Google Workspace con información de todos tus clientes, a una contraseña robada de distancia.",
  },
  {
    icono: "ShoppingBag",
    nombre: "Tiendas en línea y emprendimientos",
    riesgo: "Cupones, precios y pedidos que se pueden manipular, y apps hechas con Firebase que dejan ver datos de otros usuarios.",
  },
];

/** Qué protegemos. `icono` es un nombre de lucide-react. */
export const protegemos: { icono: string; nombre: string; texto: string }[] = [
  { icono: "Wifi", nombre: "La WiFi y la red del local", texto: "Que la red de clientes y huéspedes no llegue a tu caja, tus equipos ni tus cámaras." },
  { icono: "CreditCard", nombre: "Datáfono, caja y pagos", texto: "Separados del resto, con el software al día y sin contraseñas de fábrica." },
  { icono: "Cctv", nombre: "Cámaras y grabador (DVR)", texto: "Que nadie de afuera pueda ver tus cámaras ni entrar al grabador." },
  { icono: "Mail", nombre: "Correo y dominio", texto: "Que nadie pueda enviar correos con el nombre de tu negocio (SPF, DKIM y DMARC)." },
  { icono: "MessageCircle", nombre: "WhatsApp Business y redes sociales", texto: "Verificación en dos pasos y quién tiene acceso, para que no te roben la cuenta." },
  { icono: "Cloud", nombre: "Microsoft 365 o Google Workspace", texto: "Administradores, reenvíos ocultos y archivos compartidos con todo el mundo." },
  { icono: "Globe", nombre: "Página web y tienda en línea", texto: "WordPress, WooCommerce, Shopify o tu tienda a la medida, probada como lo haría un atacante." },
  { icono: "Database", nombre: "Datos de tus clientes", texto: "Las medidas técnicas que exige la Ley 1581 para proteger los datos personales." },
  { icono: "HardDrive", nombre: "Copias de seguridad", texto: "Que existan, que estén fuera del alcance de un ransomware y que de verdad se puedan restaurar." },
];

/** «¿Te lo piden para cumplir una norma?» */
export const normas: { nombre: string; que: string; ayudo: string; grupo: "Colombia" | "Internacional" }[] = [
  {
    grupo: "Colombia",
    nombre: "Ley 1581 de 2012 y Decreto 1377 de 2013",
    que: "Protección de datos personales (habeas data). Exige medidas de seguridad para los datos de tus clientes, empleados y pacientes.",
    ayudo: "Reviso y te dejo por escrito las medidas técnicas: accesos, cifrado, copias y registros.",
  },
  {
    grupo: "Colombia",
    nombre: "Ley 1266 de 2008",
    que: "Habeas data financiero: datos de crédito y cobranza (cooperativas, prestamistas, almacenes que venden a crédito).",
    ayudo: "Pruebo que esos datos solo los vea quien debe y que queden registros de acceso.",
  },
  {
    grupo: "Colombia",
    nombre: "Ley 1273 de 2009",
    que: "Delitos informáticos. Por eso ninguna prueba empieza sin una carta de autorización firmada por ti.",
    ayudo: "Trabajo siempre con autorización escrita, alcance definido y ventana acordada.",
  },
  {
    grupo: "Colombia",
    nombre: "Circular Externa 007 de 2018 (Superfinanciera)",
    que: "Requisitos de ciberseguridad para entidades vigiladas y, por contrato, para sus proveedores.",
    ayudo: "Pentest e informe con evidencia para presentar a la entidad que te lo pide.",
  },
  {
    grupo: "Colombia",
    nombre: "CONPES 3995 de 2020",
    que: "Política Nacional de Confianza y Seguridad Digital: el marco que siguen entidades públicas y sus contratistas.",
    ayudo: "Te ayudo con la parte técnica cuando un pliego o contrato público la pide.",
  },
  {
    grupo: "Internacional",
    nombre: "ISO/IEC 27001",
    que: "Sistema de gestión de seguridad de la información. Muchos clientes grandes la piden a sus proveedores.",
    ayudo: "Pruebas técnicas y evidencia para los controles del Anexo A (no emito la certificación ISO).",
  },
  {
    grupo: "Internacional",
    nombre: "PCI DSS",
    que: "Norma de la industria de tarjetas para quien recibe, procesa o guarda pagos con tarjeta.",
    ayudo: "Reviso la red del datáfono y la tienda en línea, y hago el pentest que pide la norma.",
  },
  {
    grupo: "Internacional",
    nombre: "NIST Cybersecurity Framework",
    que: "Marco de buenas prácticas (identificar, proteger, detectar, responder, recuperar).",
    ayudo: "Te digo en qué punto estás y qué hacer primero, en palabras simples.",
  },
  {
    grupo: "Internacional",
    nombre: "SOC 2",
    que: "Informe que piden las empresas de Estados Unidos a sus proveedores de software y servicios en la nube.",
    ayudo: "Pentest de tu app y tu nube como evidencia para el auditor de SOC 2.",
  },
  {
    grupo: "Internacional",
    nombre: "RGPD (Europa)",
    que: "Protección de datos de la Unión Europea. Aplica si vendes o reservas a clientes europeos, algo común en el turismo.",
    ayudo: "Reviso que los datos de tus huéspedes europeos estén protegidos como exige el reglamento.",
  },
  {
    grupo: "Internacional",
    nombre: "OWASP (ASVS y MASVS) y CIS Controls",
    que: "Las listas de verificación de referencia para aplicaciones web, móviles y redes de oficina.",
    ayudo: "Son la base de mis pruebas: cada hallazgo del informe se relaciona con ellas.",
  },
];

/** Preguntas frecuentes locales. */
export const faqSantaMarta: { q: string; a: string[] }[] = [
  {
    q: "¿Vas hasta mi negocio en Santa Marta?",
    a: [
      "Sí. Los servicios de red (WiFi, datáfono, cámaras) se hacen en tu local: El Rodadero, el Centro, Taganga, Bello Horizonte, Gaira o donde estés. Lo demás se puede hacer en remoto.",
    ],
  },
  {
    q: "¿Atiendes fuera de Santa Marta?",
    a: [
      "Sí, en toda Colombia. Las pruebas de páginas web, tiendas en línea, apps, Microsoft 365 o Google Workspace se hacen en remoto. Para trabajos en sitio fuera de Santa Marta se suman los gastos de viaje, acordados antes.",
    ],
  },
  {
    q: "Creo que me hackearon, ¿qué hago?",
    a: [
      "Escríbeme por WhatsApp o marca «Es urgente» en el formulario: respondo en menos de 24 horas. Mientras tanto, no borres nada, cambia las contraseñas desde otro dispositivo y activa la verificación en dos pasos.",
    ],
  },
  {
    q: "¿Cuánto cuesta?",
    a: [
      "El diagnóstico de 30 minutos es gratis. Los servicios tienen precio cerrado en pesos, con IVA, publicado en la página de servicios. Si tu caso es más grande, te envío una propuesta antes de empezar.",
    ],
  },
];
