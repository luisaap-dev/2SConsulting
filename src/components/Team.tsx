import { ArrowUpRight, Award, MapPin } from "lucide-react";
import { SITE, contact, team } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Team() {
  return (
    <section id="equipo" className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Quiénes somos"
            title="Un equipo cercano que se integra en tu empresa"
            intro="No somos una consultora que entrega un informe y se va. Trabajamos dentro de tu empresa, a tu lado, hasta que funciona de forma independiente."
          />
          <Reveal className="mt-8 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-ink-50 px-4 py-2 text-sm font-medium text-ink-700 ring-1 ring-ink-100">
              <Award className="size-4 text-mint-700" aria-hidden="true" />
              Sello RSA Aragón PYME
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-ink-50 px-4 py-2 text-sm font-medium text-ink-700 ring-1 ring-ink-100">
              <MapPin className="size-4 text-mint-700" aria-hidden="true" />
              Binéfar · Parque Tecnológico Walqa
            </span>
          </Reveal>
          <Reveal>
            <a
              href={`${SITE}/info/sobre-2s-consulting`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-1.5 font-semibold text-mint-700 hover:underline"
            >
              Conoce nuestra historia
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 100} className="h-full">
              <article className="flex h-full flex-col rounded-3xl bg-ink-50 p-7 ring-1 ring-ink-100">
                {/* Sustituir por fotografía real con next/image */}
                <div className="grid aspect-[4/3] place-items-center rounded-2xl bg-gradient-to-br from-mint-300 to-mint-500">
                  <span className="text-5xl font-extrabold text-ink-950/80">{m.initials}</span>
                </div>
                <p className="mt-6 text-xs font-bold tracking-wide text-mint-700 uppercase">{m.role}</p>
                <h3 className="mt-1 text-xl font-bold text-ink-950">{m.name}</h3>
                <p className="mt-2 text-ink-500">{m.bio}</p>
              </article>
            </Reveal>
          ))}
          <Reveal className="sm:col-span-2">
            <p className="rounded-3xl bg-mint-50 p-6 text-ink-700 ring-1 ring-mint-100">
              ¿Prefieres hablar directamente con el equipo?{" "}
              <a href={contact.phoneHref} className="font-semibold text-mint-800 underline underline-offset-4">
                Llámanos al {contact.phone}
              </a>
              .
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
