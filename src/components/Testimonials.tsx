import { ArrowUpRight, Quote } from "lucide-react";
import { SITE, testimonials } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Testimonials() {
  const [featured, ...others] = testimonials;
  const rest = others.slice(0, 4);

  return (
    <section id="clientes" className="bg-ink-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Clientes y experiencias"
            title="Clientes contentos, nuestro huevo de oro"
            intro="Los clientes forman parte de nuestro equipo. Esto es lo que dicen de trabajar con nosotros."
          />
          <Reveal className="flex shrink-0 items-center gap-5 rounded-3xl bg-white p-6 ring-1 ring-ink-100">
            <p className="text-5xl font-extrabold tracking-tight text-mint-700">80%</p>
            <p className="max-w-[13rem] text-sm text-ink-500">
              de nuestros clientes nos recomendaría a otras empresas{" "}
              <span className="block text-xs text-ink-500">Encuesta de satisfacción 2020 · NPS 75</span>
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          <Reveal className="lg:row-span-2">
            <figure className="flex h-full flex-col justify-between rounded-3xl bg-ink-950 p-8 text-white sm:p-10">
              <Quote className="size-10 text-mint-400" aria-hidden="true" />
              <blockquote className="mt-6 text-2xl leading-snug font-semibold text-balance sm:text-3xl">
                “{featured.quote}”
              </blockquote>
              <figcaption className="mt-8 border-t border-white/10 pt-6">
                <p className="font-bold">{featured.name}</p>
                <p className="text-sm text-white/60">{featured.role}</p>
              </figcaption>
            </figure>
          </Reveal>

          {rest.map((t, i) => (
            <Reveal key={t.name} delay={(i % 2) * 100}>
              <figure className="flex h-full flex-col justify-between rounded-3xl bg-white p-7 ring-1 ring-ink-100">
                <blockquote className="text-lg text-ink-800">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-full bg-mint-100 text-sm font-bold text-mint-800" aria-hidden="true">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-bold text-ink-950">{t.name}</span>
                    <span className="block text-sm text-ink-500">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <a
          href={`${SITE}/info/algunos-de-los-clientes-que-confian-en-nosotros`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-1.5 font-semibold text-mint-700 hover:underline"
        >
          Ver todos los clientes y experiencias
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
