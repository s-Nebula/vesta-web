import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { Head, securityMeta } from "@/components/security/parts";
import { DefenderBar } from "@/components/apps/DefenderBar";
import { JsonLd } from "@/lib/seo";
import { site, company } from "@/content/site";
import { nebulaDefender } from "@/content/apps";

export const metadata = securityMeta(
  "Nebula Defender · Busca código inyectado en la memoria RAM",
  "Escáner de memoria de código abierto para Windows y Linux: encuentra shellcode, implantes cargados en memoria, process hollowing y AMSI desactivado. Solo lee y no envía nada a internet.",
  "/aplicaciones/nebula-defender/",
  false,
  "/og-nebula-defender.png",
);

const MENTA = "#5FD6B4";
/** La misma menta, oscurecida para texto sobre fondo claro (contraste AA). */
const MENTA_TEXTO = "var(--nebula-defender-texto)";

const senales: [string, string, string, string][] = [
  ["Programa cargado a mano en memoria", "Un ejecutable completo (PE o ELF) que no viene de ningún archivo, aunque le hayan borrado la cabecera. Es la carga reflectiva de Cobalt Strike, Meterpreter y compañía.", "crítica", "T1620"],
  ["Process hollowing", "El proceso dice ser svchost.exe, pero su imagen en memoria no es la de ningún archivo: alguien lo vació y metió otro código.", "crítica", "T1055.012"],
  ["Hilos sin módulo", "Un hilo que arrancó en memoria sin archivo detrás. Es la forma más común de ejecutar código inyectado.", "alta", "T1055"],
  ["Memoria ejecutable sin archivo", "Regiones privadas con permiso de ejecución, sobre todo si además se pueden escribir (RWX). Ahí suele vivir el shellcode.", "alta / media", "T1055"],
  ["AMSI y ETW desactivados", "AmsiScanBuffer o EtwEventWrite parcheados en memoria para que el antivirus no vea los scripts ni registre eventos.", "alta", "T1562.001"],
  ["Linux: sin archivos", "Programas que corren desde memfd, binarios borrados mientras corren y bibliotecas inyectadas con LD_PRELOAD.", "alta / media", "T1620"],
];

const pasos: [string, string][] = [
  ["Recorre los procesos", "Toma una foto de todos los procesos, sus módulos y sus hilos. Con permisos de administrador también lee los servicios del sistema."],
  ["Mapea su memoria", "Revisa cada región: si es ejecutable, si se puede escribir y si pertenece a un archivo del disco o no. Lee solo lo necesario."],
  ["Compara con lo esperado", "Contrasta la imagen del proceso con su archivo, el arranque de cada hilo con los módulos cargados y AMSI y ETW con la copia limpia del sistema."],
  ["Quita el ruido", "Navegadores, .NET, Java y PowerShell generan código en memoria de forma legítima; los trampolines del sistema se repiten idénticos. Eso baja de gravedad."],
  ["Te lo explica", "Cada hallazgo dice qué es, por qué importa, su técnica de MITRE ATT&CK y una vista previa de lo que hay en memoria. También en JSON."],
];

const limites = [
  "Es un prototipo (versión 0.x): el .exe todavía no está firmado digitalmente, así que Windows SmartScreen puede avisar al abrirlo.",
  "Los procesos protegidos por Windows (lsass con RunAsPPL, el propio Defender) no se pueden leer desde modo usuario.",
  "Un rootkit de kernel puede esconderse de cualquier herramienta de modo usuario, incluida esta.",
  "En procesos de 32 bits no se revisan el hollowing ni los parches de AMSI y ETW.",
  "Las reglas YARA se aplican solo a las regiones ya sospechosas, para que el escaneo dure segundos.",
];

const siAparece: [string, string][] = [
  ["No apagues el equipo", "La memoria se borra al apagar y con ella la evidencia."],
  ["Guarda la evidencia", "Repite el escaneo con --json y --volcar, y guarda los archivos fuera del equipo."],
  ["Aísla si es crítico", "Desconecta el cable o el WiFi, pero deja el equipo encendido."],
  ["Revisa antes de actuar", "¿Qué proceso es? ¿Quién lo lanzó? ¿Está firmado? Un hallazgo es una señal, no una condena."],
];

/** Colores de gravedad con contraste AA en tema claro y oscuro (globals.css). */
const COLOR_GRAV: Record<string, string> = { "crítica": "var(--nd-critica)", alta: "var(--nd-alta)", "alta / media": "var(--nd-alta)" };

/** Salida real del escaneo contra el simulador inofensivo, en Windows 11. */
function Terminal() {
  const d = "text-dim";
  return (
    <figure className="w-full">
      <div className="overflow-hidden rounded-xl border border-night-600 bg-[#0d0f13] shadow-2xl shadow-black/50">
        <div className="flex items-center gap-2 border-b border-night-600 px-4 py-2.5 text-[0.78rem] text-dim">
          <span aria-hidden="true" className="flex gap-1.5">
            <i className="size-2.5 rounded-full bg-night-600" />
            <i className="size-2.5 rounded-full bg-night-600" />
            <i className="size-2.5 rounded-full bg-night-600" />
          </span>
          <span className="ml-2">Administrador: Windows PowerShell</span>
        </div>
        <pre className="sx-mono overflow-x-auto p-5 text-[0.78rem] leading-[1.6] text-[#c9cdd6]">
          <span className={d}>PS C:\&gt;</span> nebula-defender escanear{"\n\n"}
          Nebula Defender 0.1.0 · 179 procesos revisados{"\n"}
          Hallazgos: <b style={{ color: "#ff6b6b" }}>crítica 1</b> · <span style={{ color: "#f08a5d" }}>alta 2</span>
          {"\n\n"}
          <b style={{ color: "#ff6b6b" }}>[CRÍTICA]</b> Programa (PE) cargado a mano en memoria{"\n"}
          {"  "}<span className={d}>proceso  </span> python.exe (PID 7728){"\n"}
          {"  "}<span className={d}>dirección</span> 0x1b684680000 · rwx{"\n"}
          {"  "}<span className={d}>ATT&amp;CK   </span> T1620{"\n"}
          {"  "}<span className={d}>evidencia</span> 4d 5a 00 00 … <span style={{ color: MENTA }}>NEBULA-DEFENDER-PRUEBA</span>
          {"\n\n"}
          <span style={{ color: "#f08a5d" }}>[ALTA]</span> Hilo que arranca en memoria sin archivo{"\n"}
          {"  "}<span className={d}>dirección</span> 0x1b685620000 · r-x{"\n"}
          {"  "}<span className={d}>ATT&amp;CK   </span> T1055
        </pre>
      </div>
      <figcaption className="mt-3 text-center text-[0.86rem] text-dim">
        Escaneo real contra el simulador inofensivo que trae la herramienta, en Windows 11.
      </figcaption>
    </figure>
  );
}

function Comando({ children, nota }: { children: string; nota?: string }) {
  return (
    <div className="border-t border-night-600 py-3.5 first:border-t-0">
      <code className="sx-mono block whitespace-pre-wrap break-all text-[0.86rem] text-haze">
        <span className="select-none text-dim">$ </span>
        {children}
      </code>
      {nota && <p className="mt-1 text-[0.86rem] text-mist">{nota}</p>}
    </div>
  );
}

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Nebula Defender",
          operatingSystem: "Windows 10, Windows 11, Linux",
          applicationCategory: "SecurityApplication",
          softwareVersion: nebulaDefender.version,
          license: "https://www.gnu.org/licenses/gpl-3.0.html",
          codeRepository: nebulaDefender.repo,
          offers: { "@type": "Offer", price: 0, priceCurrency: "COP" },
          publisher: { "@type": "Organization", name: company.legalName, url: site.url },
        }}
      />
      <DefenderBar />

      {/* Portada */}
      <section className="relative overflow-hidden border-b border-night-600">
        <div className="sx-wrap relative grid items-center gap-14 pb-16 pt-16 md:pb-24 md:pt-20 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="flex flex-wrap items-center gap-2">
              <span className="sx-chip" style={{ borderColor: `${MENTA}66`, color: MENTA_TEXTO }}>
                Aplicaciones · Escáner de memoria
              </span>
              {nebulaDefender.beta && <span className="sx-chip">Prototipo {nebulaDefender.version}</span>}
            </p>
            <h1 className="sx-display mt-7">
              Lo que el antivirus no ve <span className="sx-em-hero" style={{ color: MENTA_TEXTO }}>está en la memoria</span>
            </h1>
            <p className="sx-lead mt-7 max-w-xl">
              Los ataques modernos no dejan archivos: inyectan su código directo en la RAM de un proceso legítimo. Nebula Defender
              revisa la memoria de cada proceso y te dice qué hay allí que no debería estar.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#instalar" className="sx-btn text-[#0e1014]" style={{ background: MENTA }}>
                <Download aria-hidden="true" className="size-4" /> Descargar para Windows
              </a>
              <a href={nebulaDefender.repo} target="_blank" rel="noopener noreferrer" className="sx-btn sx-btn-ghost">
                Código en GitHub <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>
            <p className="sx-mono mt-7 text-[0.82rem] text-dim">Windows 10/11 · Linux · Gratis · GPL-3.0</p>
          </div>
          <div className="lg:col-span-6">
            <Terminal />
          </div>
        </div>
      </section>

      {/* Qué detecta */}
      <section id="detecta" className="scroll-mt-32 py-20 md:py-24">
        <div className="sx-wrap">
          <Head
            label="Qué detecta"
            title="Las huellas del código inyectado"
            lead="Cada señal está ligada a una técnica de MITRE ATT&CK, el catálogo que usan los equipos de respuesta a incidentes."
          />
          <dl className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {senales.map(([t, d, g, m]) => (
              <div key={t} className="sx-panel flex flex-col p-6">
                <dt className="sx-h3 !text-[1.15rem]">{t}</dt>
                <dd className="mt-2 flex-1 text-[0.93rem] leading-relaxed text-mist">{d}</dd>
                <dd className="sx-mono mt-5 flex items-center justify-between text-[0.8rem]">
                  <span style={{ color: COLOR_GRAV[g] }}>{g}</span>
                  <span className="text-dim">{m}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-[0.9rem] text-dim">
            Además, si instalas YARA, busca dentro de las regiones sospechosas las cadenas de Meterpreter, Cobalt Strike, Mimikatz, Sliver y
            el arranque típico de un shellcode.
          </p>
        </div>
      </section>

      {/* Cómo funciona */}
      <section id="como-funciona" className="scroll-mt-32 border-y border-night-600 bg-night-950/60 py-20 md:py-24">
        <div className="sx-wrap grid gap-14 lg:grid-cols-12">
          <Head
            className="lg:col-span-5"
            label="Por dentro"
            title="Solo lee. Nada sale del equipo."
            lead="Funciona en modo usuario con las APIs de Windows y el /proc de Linux. No instala drivers, no cierra procesos, no modifica la memoria y no se conecta a internet."
          />
          <ol className="lg:col-span-7">
            {pasos.map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[3.2rem_1fr] gap-4 border-t border-night-600 py-6 last:border-b">
                <span className="sx-mono pt-1 text-sm" style={{ color: MENTA_TEXTO }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[1.1rem] font-semibold tracking-[-0.015em]">{t}</h3>
                  <p className="mt-1 text-mist">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Qué es y qué no */}
      <section className="py-20 md:py-24">
        <div className="sx-wrap grid gap-5 md:grid-cols-2">
          <div className="sx-panel p-8" style={{ borderColor: `${MENTA}55` }}>
            <p className="sx-label" style={{ color: MENTA_TEXTO }}>
              Qué es
            </p>
            <p className="mt-4 text-[1.05rem] leading-relaxed">
              Una segunda opinión. Lo ejecutas cuando quieres saber si hay algo raro en la memoria de un equipo ahora mismo: después de un
              correo sospechoso, cuando el equipo hace cosas extrañas o antes de entregarlo.
            </p>
          </div>
          <div className="sx-panel p-8">
            <p className="sx-label !text-mist">Qué no es</p>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-mist">
              Un antivirus. No vigila en tiempo real, no bloquea ni borra nada y no reemplaza a Microsoft Defender ni a tu EDR. Déjalos
              activos: Nebula Defender los complementa.
            </p>
          </div>
        </div>
      </section>

      {/* Instalar */}
      <section id="instalar" className="scroll-mt-32 pb-20 md:pb-24">
        <div className="sx-wrap grid gap-5 lg:grid-cols-12">
          <div className="sx-panel p-8 md:p-10 lg:col-span-7" style={{ borderColor: `${MENTA}55` }}>
            <p className="sx-label" style={{ color: MENTA_TEXTO }}>
              Instalar
            </p>
            <h2 className="sx-h2 mt-4">Nebula Defender {nebulaDefender.version}</h2>
            <p className="mt-3 text-mist">
              Windows 10 u 11 de 64 bits · zip de {nebulaDefender.exe.sizeMb.toLocaleString("es-CO")} MB · Gratis · Publicada el 13 de diciembre de
              2026
            </p>
            <a href={nebulaDefender.exe.url} className="sx-btn mt-7 text-[#0e1014]" style={{ background: MENTA }}>
              <Download aria-hidden="true" className="size-4" /> Descargar para Windows
            </a>
            <p className="sx-mono mt-6 text-[0.8rem] text-dim">SHA-256</p>
            <p className="sx-mono mt-1 break-all text-[0.85rem] text-mist">{nebulaDefender.exe.sha256}</p>
            <p className="mt-6 text-mist">
              Descomprime la carpeta y abre PowerShell <b className="text-haze">como administrador</b> dentro de ella: sin esos permisos solo se
              revisan tus propios procesos. Es una herramienta de terminal; con doble clic se abre y se cierra.
            </p>
            <div className="mt-6 rounded-lg border border-night-600 bg-night-950/70 px-5 py-2">
              <Comando nota="Revisa todos los procesos y muestra lo de gravedad media o mayor.">.\nebula-defender.exe escanear</Comando>
              <Comando nota="Guarda el informe y copia a disco las regiones críticas para analizarlas.">
                .\nebula-defender.exe escanear --json informe.json --volcar volcados
              </Comando>
              <Comando nota="Lanza un proceso de prueba inofensivo para comprobar que detecta.">.\nebula-defender.exe simular</Comando>
            </div>
            <p className="mt-6 text-mist">
              En Linux, o si prefieres Python 3.10 o superior en Windows, instálalo con pip y usa <code className="sx-mono">sudo</code> en Linux:
            </p>
            <div className="mt-4 rounded-lg border border-night-600 bg-night-950/70 px-5 py-2">
              <Comando nota="Instala la herramienta con las reglas YARA.">{nebulaDefender.pip}</Comando>
            </div>
            <p className="mt-6 border-l pl-4 text-[0.95rem] text-mist" style={{ borderColor: MENTA }}>
              El simulador hace, dentro de su propio proceso, lo mismo que deja un implante en memoria, pero su «código» solo duerme. Es el
              equivalente en memoria del archivo de prueba EICAR.
            </p>
          </div>
          <div className="sx-panel p-8 md:p-10 lg:col-span-5">
            <p className="sx-label !text-mist">Limitaciones conocidas</p>
            <ul className="mt-5 space-y-3 text-[0.92rem] leading-relaxed text-mist">
              {limites.map((l) => (
                <li key={l} className="flex gap-3">
                  <span aria-hidden="true" className="sx-mono text-xs" style={{ color: MENTA_TEXTO }}>
                    !
                  </span>
                  {l}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Si aparece algo */}
      <section id="si-aparece-algo" className="scroll-mt-32 border-t border-night-600 py-20 md:py-24">
        <div className="sx-wrap">
          <Head label="Si aparece algo" title="Qué hacer con un hallazgo crítico" />
          <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {siAparece.map(([t, d], i) => (
              <li key={t} className="sx-panel p-6">
                <span className="sx-mono text-sm" style={{ color: MENTA_TEXTO }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-[1.08rem] font-semibold tracking-[-0.015em]">{t}</h3>
                <p className="mt-1 text-[0.93rem] text-mist">{d}</p>
              </li>
            ))}
          </ol>
          <div className="sx-panel mt-8 flex flex-wrap items-center justify-between gap-6 p-8">
            <div className="max-w-2xl">
              <h3 className="text-[1.25rem] font-medium tracking-[-0.02em]">¿Encontraste algo y no sabes qué es?</h3>
              <p className="mt-2 text-mist">
                Escríbeme si tienes dudas sobre un hallazgo o si quieres una auditoría de seguridad de tus equipos. No me envíes volcados de
                memoria por correo: pueden contener contraseñas.
              </p>
            </div>
            <Link href="/contacto/" className="sx-btn sx-btn-ghost">
              Escríbeme <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Legal */}
      <section className="border-t border-night-600 py-12">
        <div className="sx-wrap flex flex-wrap items-center justify-between gap-4 text-[0.9rem] text-mist">
          <p className="max-w-2xl">
            Software libre bajo GPL-3.0, sin garantía. Úsalo solo en equipos propios o con autorización. Nebula Defender no está afiliado a
            Microsoft.
          </p>
          <p className="flex gap-5">
            <Link href="/aplicaciones/nebula-defender/terminos/" className="underline underline-offset-4 hover:text-haze">
              Términos de uso
            </Link>
            <Link href="/aplicaciones/nebula-defender/privacidad/" className="underline underline-offset-4 hover:text-haze">
              Privacidad
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
