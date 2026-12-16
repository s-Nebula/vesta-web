"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import { Wordmark } from "@/components/brand/Wordmark";
import { NebulaSimbolo } from "@/components/brand/NebulaSimbolo";
import { TemaBoton } from "@/components/layout/TemaBoton";
import { serviceIcons } from "@/components/security/illustrations";
import { contact, formatCop, securityNav, services, waLink } from "@/content/security";
import { apps } from "@/content/apps";

const appPaths = ["/aplicaciones", "/control-parental", "/plataforma", "/funcionalidades", "/mision-y-vision", "/ayuda", "/documentacion", "/descargas", "/eliminar-cuenta"];

/** Qué opciones del menú despliegan un panel al pasar el cursor (estilo Apple). */
const CON_PANEL = new Set(["/servicios/", "/aplicaciones/", "/contacto/"]);

function isActive(pathname: string, target: string) {
  if (target.includes("#")) return false;
  if (target === "/") return pathname === "/";
  if (target === "/aplicaciones/") return appPaths.some((p) => pathname.startsWith(p));
  return pathname.startsWith(target.replace(/\/$/, ""));
}

/**
 * Cabecera común de las páginas en español. Por defecto muestra la marca de la
 * app de control parental («Vesta Security»); la consultoría la usa con
 * brand="nebula" para mostrar «Nebula Auditor».
 */
export function SecurityHeader({ brand = "vesta" }: { brand?: "vesta" | "nebula" }) {
  const nebula = brand === "nebula";
  const marca = nebula ? "Nebula Auditor" : "Vesta Security";
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  // Mega-menú de escritorio: href de la opción cuyo panel está abierto.
  const [menu, setMenu] = useState<string | null>(null);
  const [ultimo, setUltimo] = useState<string>("/servicios/");

  useEffect(() => {
    setOpen(false);
    setMenu(null);
  }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMenu(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const abrir = (href: string) => {
    setMenu(href);
    setUltimo(href);
  };

  const linkClass = (active: boolean) =>
    `rounded-lg px-3 py-2 text-[0.92rem] font-medium transition-colors ${active ? "bg-night-700 text-haze" : "text-mist hover:text-haze"}`;

  const destacados = services.filter((s) => s.featured);

  return (
    <header data-site-header className="sx sticky top-0 z-50 border-b border-night-600 bg-night-900" onMouseLeave={() => setMenu(null)}>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-white"
      >
        Saltar al contenido
      </a>
      <div className="sx-wrap flex h-[4.75rem] items-center justify-between gap-6">
        <Link href="/" aria-label={`${marca}, inicio`} className="nx-marca shrink-0" onMouseEnter={() => setMenu(null)}>
          {nebula ? (
            <span className="flex items-center gap-2.5">
              <NebulaSimbolo className="-my-1 h-16 w-16" animacion="entrada" />
              <Wordmark mark="NEBULA" tail="Auditor" />
            </span>
          ) : (
            <Wordmark />
          )}
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {securityNav.map((item) => {
              const panel = CON_PANEL.has(item.href);
              const activo = isActive(pathname, item.href);
              return (
                <li key={item.href} onMouseEnter={() => (panel ? abrir(item.href) : setMenu(null))}>
                  <Link
                    href={item.href}
                    aria-current={activo ? "page" : undefined}
                    aria-expanded={panel ? menu === item.href : undefined}
                    onFocus={() => (panel ? abrir(item.href) : setMenu(null))}
                    className={`${linkClass(activo)} ${panel ? "inline-flex items-center gap-1" : ""}`}
                  >
                    {item.label}
                    {panel && (
                      <ChevronDown aria-hidden="true" className={`size-4 text-dim transition-transform duration-300 ${menu === item.href ? "rotate-180" : ""}`} />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3" onMouseEnter={() => setMenu(null)}>
          <TemaBoton />
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="sx-btn sx-btn-primary hidden !min-h-9 !py-2 !text-[0.88rem] sm:inline-flex">
            Diagnóstico gratis
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-haze lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
            <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
          </button>
        </div>
      </div>

      {/* Mega-menú: se despliega al pasar el cursor por Servicios, Aplicaciones o Contacto. */}
      <div
        className={`nx-mega absolute inset-x-0 top-full hidden border-b border-night-600 bg-night-900/90 shadow-[0_28px_56px_-28px_rgb(0_0_0/0.3)] backdrop-blur-xl lg:block ${
          menu ? "nx-mega-abierto" : "pointer-events-none"
        }`}
        aria-hidden={!menu}
      >
        <div className="sx-wrap py-9">
          {ultimo === "/servicios/" && (
            <div>
              <div className="grid grid-cols-2 gap-2">
                {destacados.map((s) => {
                  const Icon = serviceIcons[s.id];
                  return (
                    <Link key={s.id} href={`/servicios/#${s.id}`} className="flex items-center gap-4 rounded-2xl p-4 transition-colors hover:bg-night-800">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-night-600 text-violet-300">
                        {Icon && <Icon aria-hidden="true" className="size-5" strokeWidth={1.6} />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline justify-between gap-3">
                          <span className="font-medium text-haze">{s.name}</span>
                          <span className="shrink-0 font-medium tabular-nums text-haze">{s.price === 0 ? "Gratis" : formatCop(s.price)}</span>
                        </span>
                        <span className="mt-0.5 block text-[0.86rem] text-dim">{s.duration}</span>
                      </span>
                    </Link>
                  );
                })}
              </div>
              <Link href="/servicios/" className="sx-arrow mt-3 inline-flex px-4">
                Ver los 9 servicios y precios <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          )}

          {ultimo === "/aplicaciones/" && (
            <div>
              <div className="grid grid-cols-2 gap-2">
                {apps.map((a) => (
                  <Link key={a.id} href={a.href} className="flex gap-3.5 rounded-2xl p-4 transition-colors hover:bg-night-800">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={a.logo} alt="" width={40} height={40} className="size-10 shrink-0 rounded-xl" />
                    <span className="min-w-0">
                      <span className="block font-medium text-haze">
                        {a.name} <span className="font-normal text-mist">· {a.kind}</span>
                      </span>
                      <span className="mt-0.5 block text-[0.86rem] leading-snug text-mist">{a.security}</span>
                    </span>
                  </Link>
                ))}
              </div>
              <Link href="/aplicaciones/" className="sx-arrow mt-3 inline-flex px-4">
                Ver todas las aplicaciones <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          )}

          {ultimo === "/contacto/" && (
            <div className="grid grid-cols-[1.1fr_1fr] items-center gap-10">
              <div>
                <p className="text-[1.3rem] font-medium tracking-[-0.02em] text-haze">Hablas directamente conmigo</p>
                <p className="mt-2 max-w-md text-[0.95rem] leading-relaxed text-mist">
                  Cuéntame qué negocio tienes y te respondo con los riesgos que veo y el precio cerrado. El diagnóstico de 30 minutos es gratis.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={waLink()} target="_blank" rel="noopener noreferrer" className="sx-btn sx-btn-primary !min-h-10 !py-2">
                    <MessageCircle aria-hidden="true" className="size-4" /> Escribir por WhatsApp
                  </a>
                  <Link href="/contacto/" className="sx-btn sx-btn-ghost !min-h-10 !py-2">
                    Por el formulario
                  </Link>
                </div>
              </div>
              <dl className="grid gap-4 border-l border-night-600 pl-10">
                <div>
                  <dt className="sx-label !text-[0.76rem]">WhatsApp</dt>
                  <dd className="mt-1 text-haze">{contact.phone}</dd>
                </div>
                <div>
                  <dt className="sx-label !text-[0.76rem]">Cobertura</dt>
                  <dd className="mt-1 text-[0.95rem] text-mist">{contact.coverage}</dd>
                </div>
                <div>
                  <dt className="sx-label !text-[0.76rem]">Horario</dt>
                  <dd className="mt-1 text-[0.95rem] text-mist">Lunes a viernes, 8:00 a. m. a 6:00 p. m.</dd>
                </div>
              </dl>
            </div>
          )}
        </div>
      </div>

      <div id="menu-movil" hidden={!open} className="fixed inset-x-0 bottom-0 top-[4.75rem] overflow-y-auto border-t border-night-600 bg-night-900 lg:hidden">
        <nav aria-label="Menú móvil" className="sx-wrap flex min-h-full flex-col py-6">
          <ul className="flex-1">
            {securityNav.map((item) => (
              <li key={item.href} className="border-b border-night-600">
                <Link href={item.href} className="block py-4 text-[1.6rem] font-medium tracking-tight text-haze" onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
                {item.href === "/aplicaciones/" && (
                  <ul className="-mt-1 pb-4">
                    {apps.map((a) => (
                      <li key={a.id}>
                        <Link href={a.href} className="flex items-center gap-3 py-2 text-mist" onClick={() => setOpen(false)}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={a.logo} alt="" width={24} height={24} className="size-6 rounded-md" />
                          {a.name} · {a.kind}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="sx-btn sx-btn-primary mt-8 w-full">
            Diagnóstico gratis por WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
