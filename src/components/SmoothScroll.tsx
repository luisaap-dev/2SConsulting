"use client";

import { useEffect } from "react";

/** Evento que emite la navegación interna (lo escucha, p. ej., Paths para abrir su pestaña). */
export const SECTION_EVENT = "section:navigate";

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function scrollToSection(id: string) {
  const target = id === "inicio" ? document.body : document.getElementById(id);
  if (!target) return false;

  window.dispatchEvent(new CustomEvent(SECTION_EVENT, { detail: id }));

  // Si el menú móvil estaba abierto, libera el scroll bloqueado antes de desplazar
  document.body.style.overflow = "";

  requestAnimationFrame(() => {
    const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
    if (id === "inicio") window.scrollTo({ top: 0, behavior });
    else target.scrollIntoView({ behavior, block: "start" });

    // Accesibilidad: el foco acompaña al desplazamiento (teclado y lectores de pantalla)
    // Las anclas auxiliares (aria-hidden) ceden el foco a su sección
    const focusable =
      id === "inicio"
        ? document.getElementById("contenido")
        : target.getAttribute("aria-hidden") === "true"
          ? target.closest("section")
          : target;
    if (focusable) {
      if (!focusable.hasAttribute("tabindex")) focusable.setAttribute("tabindex", "-1");
      focusable.focus({ preventScroll: true });
    }
  });
  return true;
}

/**
 * Navegación de una sola página sin "#" en la URL.
 * Los enlaces mantienen href="#seccion" (funcionan sin JavaScript y son rastreables),
 * pero con JavaScript se intercepta el clic, se desplaza con suavidad y la URL queda limpia.
 */
export function SmoothScroll() {
  useEffect(() => {
    // Si se entra con un ancla (p. ej. /#contacto), se respeta y se limpia la URL
    if (window.location.hash) {
      const id = decodeURIComponent(window.location.hash.slice(1));
      history.replaceState(null, "", window.location.pathname + window.location.search);
      setTimeout(() => scrollToSection(id), 50);
    }

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute("href")!.slice(1);
      if (id && scrollToSection(id)) e.preventDefault();
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
