import { Mail, MessageCircle, Phone } from "lucide-react";
import { contact } from "@/lib/content";

/** Barra de contacto fija solo en móvil: 1 toque para llamar, WhatsApp o formulario. */
export function MobileCTA() {
  return (
    <nav
      aria-label="Contacto rápido"
      className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-3 gap-1 rounded-2xl bg-ink-950/95 p-1.5 shadow-2xl ring-1 ring-white/10 backdrop-blur md:hidden"
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <a href={contact.phoneHref} className="flex flex-col items-center gap-1 rounded-xl py-2 text-xs font-medium text-white">
        <Phone className="size-5 text-mint-400" aria-hidden="true" />
        Llamar
      </a>
      <a
        href={contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 rounded-xl py-2 text-xs font-medium text-white"
      >
        <MessageCircle className="size-5 text-mint-400" aria-hidden="true" />
        WhatsApp
      </a>
      <a href="#contacto" className="flex flex-col items-center gap-1 rounded-xl bg-mint-400 py-2 text-xs font-semibold text-ink-950">
        <Mail className="size-5" aria-hidden="true" />
        Escríbenos
      </a>
    </nav>
  );
}
