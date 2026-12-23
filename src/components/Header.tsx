"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { contact, nav } from "@/lib/content";
import { Logo } from "./Logo";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Bloquea el scroll del body con el menú móvil abierto
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          solid ? "border-b border-white/10 bg-ink-950/90 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-20">
          <a href="#inicio" aria-label="2S Consulting, ir al inicio" onClick={() => setOpen(false)}>
            <Logo tone="light" />
          </a>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {nav.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    {...("external" in item ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="text-sm font-medium text-white/75 transition hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <a
              href={contact.phoneHref}
              className="flex items-center gap-2 text-sm font-medium text-white/75 transition hover:text-white"
            >
              <Phone className="size-4 text-mint-400" aria-hidden="true" />
              {contact.phone.replace("+34 ", "")}
            </a>
            <a
              href="#contacto"
              className="group inline-flex items-center gap-2 rounded-full bg-mint-400 px-5 py-2.5 text-sm font-semibold text-ink-950 transition hover:bg-mint-300"
            >
              Cuéntanos tu reto
              <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="grid size-11 place-items-center rounded-full text-white lg:hidden"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </header>

      {/* Menú móvil: fuera del <header>, porque su backdrop-filter convertiría al header en el contenedor de los elementos fixed */}
      <div
        id="menu-movil"
        inert={!open}
        className={`fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto overscroll-contain border-t border-white/10 bg-ink-950 px-5 pt-6 pb-10 transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav aria-label="Móvil">
          <ul className="divide-y divide-white/10">
            {nav.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  {...("external" in item ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex items-center justify-between py-4 text-2xl font-semibold text-white"
                >
                  {item.label}
                  <ArrowRight className="size-5 text-mint-400" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-8 grid gap-3">
          <a
            href="#contacto"
            onClick={() => setOpen(false)}
            className="rounded-full bg-mint-400 py-4 text-center font-semibold text-ink-950"
          >
            Cuéntanos tu reto
          </a>
          <a
            href={contact.phoneHref}
            className="flex items-center justify-center gap-2 rounded-full border border-white/20 py-4 font-semibold text-white"
          >
            <Phone className="size-4 text-mint-400" aria-hidden="true" />
            Llamar al {contact.phone.replace("+34 ", "")}
          </a>
        </div>
      </div>
    </>
  );
}
