import { Coffee, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { contact } from "@/lib/content";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";

export function Contact() {
  const channels = [
    { icon: Phone, label: "Llámanos", value: contact.phone, href: contact.phoneHref },
    { icon: MessageCircle, label: "WhatsApp", value: "Escríbenos ahora", href: contact.whatsappHref, external: true },
    { icon: Mail, label: "Email", value: contact.email, href: contact.emailHref },
  ];

  return (
    <section id="contacto" className="relative overflow-hidden bg-ink-950 py-20 text-white sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 -left-40 size-[32rem] rounded-full bg-mint-400/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <span className="grid size-14 place-items-center rounded-2xl bg-mint-400 text-ink-950">
            <Coffee className="size-7" aria-hidden="true" />
          </span>
          <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
            ¿Hablamos? <span className="text-mint-400">Nosotros ponemos el café.</span>
          </h2>
          <p className="mt-5 text-lg text-white/70">
            Llevamos desde 2005 asesorando y mejorando empresas. Cuéntanos dónde estás y dónde
            quieres llegar: te diremos con sinceridad cómo podemos ayudarte.
          </p>

          <ul className="mt-10 grid gap-3">
            {channels.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 rounded-2xl p-3 transition hover:bg-white/5"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-white/5 text-mint-400 ring-1 ring-white/10 group-hover:ring-mint-400/50">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs text-white/50">{label}</span>
                    <span className="block font-semibold">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-2">
            {contact.offices.map((o) => (
              <a key={o.name} href={o.mapHref} target="_blank" rel="noopener noreferrer" className="group flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-mint-400" aria-hidden="true" />
                <span className="text-sm">
                  <span className="block font-semibold group-hover:text-mint-400">{o.name}</span>
                  {o.lines.map((l) => (
                    <span key={l} className="block text-white/60">
                      {l}
                    </span>
                  ))}
                </span>
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={150} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
