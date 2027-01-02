/**
 * Aplicaciones de FORBIDDEN S.A.S. Cada una conserva su color de acento y su
 * logo; el marco (cabecera y pie) es el de la empresa.
 */
export type AppInfo = {
  id: "vesta" | "financial" | "nebula-pdf" | "nebula-defender";
  name: string;
  kind: string;
  href: string;
  summary: string;
  security: string;
  platform: string;
  /** Color de acento de la app (sobre fondo oscuro). */
  accent: string;
  logo: string;
  /** Texto alternativo de la foto public/img/seguridad/app-<id>-480|960.webp (CC0, ver docs/FOTOS.md). */
  photoAlt: string;
};

export const apps: AppInfo[] = [
  {
    id: "vesta",
    name: "Vesta",
    kind: "Control parental",
    href: "/control-parental/",
    summary: "Dos apps para Android, una para el tutor y otra para el menor: ubicación y zonas seguras, botón SOS, modo estudio, límites y filtros web.",
    security: "Autorizaciones por finalidad, reglas de Firestore reforzadas y código abierto bajo AGPL-3.0.",
    platform: "Android 7.0+",
    accent: "#DD9AA2",
    logo: "/brand/vesta_simbolo.svg",
    photoAlt: "Un papá en el sofá con sus dos hijos, que miran el celular",
  },
  {
    id: "financial",
    name: "Financial Security",
    kind: "Créditos y cobranza",
    href: "/aplicaciones/financial-security/",
    summary: "El cobrador registra los pagos en el celular, aunque no tenga señal; el dueño ve recaudo, mora y ganancia desde el computador.",
    security: "Cada negocio aislado a nivel de fila en la base de datos, cobradores que no pueden borrar pagos y copia cifrada cada noche.",
    platform: "Android 7+ · Windows 10/11",
    accent: "#E9B949",
    logo: "/brand/financial_logo.svg",
    photoAlt: "Persona revisando cuentas en una tableta sobre la mesa",
  },
  {
    id: "nebula-pdf",
    name: "Nebula PDF",
    kind: "Traductor de PDF",
    href: "/aplicaciones/nebula-pdf/",
    summary: "Traduce libros y manuales en PDF sin perder el diseño, con la portada original y en ocho idiomas. Pensado para libros de ciberseguridad.",
    security: "Deja en inglés más de 200 términos técnicos, comandos y payloads, y traduce en el teléfono: el PDF nunca sale del dispositivo.",
    platform: "Android 8.0+",
    accent: "#A99BEB",
    logo: "/brand/nebula_pdf_icon.svg",
    photoAlt: "Libro abierto con notas junto a un portátil y una taza de café",
  },
  {
    id: "nebula-defender",
    name: "Nebula Defender",
    kind: "Escáner de memoria",
    href: "/aplicaciones/nebula-defender/",
    summary: "Busca en la memoria RAM lo que el antivirus no ve porque nunca tocó el disco: shellcode, implantes, process hollowing y AMSI desactivado.",
    security: "Solo lee: no instala drivers, no cierra procesos y no envía nada a internet. Código abierto bajo GPL-3.0.",
    platform: "Windows 10/11 · Linux",
    accent: "#5FD6B4",
    logo: "/brand/nebula_defender_icon.svg",
    photoAlt: "Terminal de Windows con un escaneo de Nebula Defender que encontró un programa cargado en memoria",
  },
];

export const appById = (id: AppInfo["id"]) => apps.find((a) => a.id === id)!;

/** Financial Security: datos de su antigua web (financial.vestasecurity.date). */
export const financial = {
  version: "1.2.18",
  downloadsBase: "https://financial.vestasecurity.date/downloads",
  android: {
    file: "Financial-Security.apk",
    sha256: "29ab1f7590ccc0c5be8bc644de99c7e0686c6fe85aefc090b940509b74bbfbba",
    req: "Android 7 o superior",
  },
  windows: {
    file: "Financial-Security-Setup.exe",
    sha256: "c28e9e7030e7b969d6589c27f13948a5c64c077b20e44b6436178526a6a0bf34",
    req: "Windows 10 u 11 de 64 bits",
  },
  priceMonth: 97_000,
  priceYear: 970_000,
};

/** Nebula PDF: el APK se sirve desde /downloads/ de este sitio. */
export const nebulaPdf = {
  version: "1.1.0",
  date: "2027-01-02",
  apk: "/downloads/Nebula-PDF-1.1.0.apk",
  sizeMb: 119,
  sha256: "686012ea8cc9a75a03115b171e9e32b4fb1552d33fd795c5298711a899a50223",
  /** Huella SHA-256 del certificado de firma (FORBIDDEN S.A.S.). Cambió en la 1.1.0: la clave de la 1.0.1 se perdió. */
  certSha256: "EE:6B:2C:EC:9B:33:C3:1B:28:42:48:89:EE:79:70:FF:1E:33:1A:4D:1F:DC:C1:90:6A:CB:93:AB:B9:B0:43:64",
  beta: false,
  repo: "https://github.com/s-Nebula/nebula-pdf",
};

/** Nebula Defender: el .exe se descarga del release de GitHub; también se instala con pip. */
export const nebulaDefender = {
  version: "0.2.1",
  date: "2026-12-30",
  beta: true,
  repo: "https://github.com/s-Nebula/nebula-defender",
  /** Instalador de Windows. La app lee estos datos (vía /aplicaciones/nebula-defender/actualizacion.json)
   *  para avisar y descargar versiones nuevas: al publicar una versión, cambia versión, url, bytes y sha256 juntos. */
  instalador: {
    url: "https://github.com/s-Nebula/nebula-defender/releases/download/v0.2.1/Nebula-Defender-0.2.1-Instalador.exe",
    bytes: 12853910,
    sha256: "2a09c50f27fb68f2bd23ce399d837530360fd9da58f05ff08dc08682d1751ae7",
  },
  /** Lo nuevo de esta versión, en frases cortas: se muestra en el aviso de actualización de la app. */
  notas: [
    "Menos falsas alarmas: la memoria ejecutable normal de Windows ya no se marca como ataque.",
    "Solo avisa de algo grave cuando hay señales que de verdad lo confirman.",
    "La ventana abre más rápido y estable, sin cuelgues al iniciar.",
  ],
  pip: 'pip install "nebula-defender[yara] @ git+https://github.com/s-Nebula/nebula-defender"',
};
