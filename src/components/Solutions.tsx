import { ArrowUpRight, Compass, Megaphone, MonitorSmartphone } from "lucide-react";
import { solutions } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const icons = { innovacion: Compass, digital: MonitorSmartphone, marketing: Megaphone } as const;

export function Solutions() {
  return (
    <section id="soluciones" className="relative overflow-hidden bg-ink-950 py-20 text-white sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -right-48 bottom-0 size-[30rem] rounded-full border-[3rem] border-mint-400/[0.07]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          tone="light"
          eyebrow="Soluciones para empresas"
          title="Todo lo que tu empresa necesita para crecer, con un único interlocutor"
          intro="Estrategia, tecnología y marketing trabajando juntos. Somos el nexo entre la idea y sus resultados."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {solutions.map((s, i) => {
            const Icon = icons[s.id];
            return (
              <Reveal key={s.id} delay={i * 100} className="h-full">
                <article className="group flex h-full flex-col rounded-3xl bg-white/[0.04] p-7 ring-1 ring-white/10 transition hover:bg-white/[0.07] hover:ring-mint-400/40 sm:p-8">
                  <span className="grid size-12 place-items-center rounded-2xl bg-mint-400 text-ink-950">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-2xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-white/65">{s.summary}</p>
                  <ul className="mt-6 flex-1 space-y-2.5 border-t border-white/10 pt-6">
                    {s.services.map((service) => (
                      <li key={service} className="flex items-start gap-2.5 text-sm text-white/80">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-mint-400" aria-hidden="true" />
                        {service}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-1.5 font-semibold text-mint-400 transition hover:text-mint-300"
                  >
                    Ver servicios
                    <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    <span className="sr-only">: {s.title}</span>
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
