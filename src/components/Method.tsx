import { ArrowRight, ArrowUpRight, Check, RefreshCw } from "lucide-react";
import { method } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const levelStyles = [
  { bar: "w-1/3", dot: "bg-ink-400" },
  { bar: "w-2/3", dot: "bg-mint-300" },
  { bar: "w-full", dot: "bg-mint-400" },
];

export function Method() {
  return (
    <section id="metodologia" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Metodología Creactive Thinking"
          title={
            <>
              Pensamiento creativo + pensamiento activo.{" "}
              <span className="text-mint-700">¿En qué nivel está tu empresa?</span>
            </>
          }
          intro="Más de 20 años innovando en empresas nos han enseñado que toda organización está en uno de estos tres estados. Nuestro método primero la equilibra y después la pone en un ciclo continuo de mejora."
        />

        {/* Autodiagnóstico: los 3 niveles reales del método */}
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {method.levels.map((l, i) => (
            <li key={l.level}>
              <Reveal delay={i * 100} className="h-full">
                <article
                  className={`flex h-full flex-col rounded-3xl p-7 ring-1 transition hover:-translate-y-1 ${
                    i === 2 ? "bg-ink-950 text-white ring-ink-950" : "bg-ink-50 ring-ink-100"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`size-2.5 rounded-full ${levelStyles[i].dot}`} />
                    <span className={`text-xs font-semibold tracking-wide uppercase ${i === 2 ? "text-mint-400" : "text-ink-500"}`}>
                      {l.level}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold">{l.name}</h3>
                  <p className={`mt-3 flex-1 ${i === 2 ? "text-white/70" : "text-ink-500"}`}>{l.text}</p>
                  <div className={`mt-6 h-1.5 overflow-hidden rounded-full ${i === 2 ? "bg-white/10" : "bg-ink-100"}`}>
                    <div className={`h-full rounded-full bg-mint-400 ${levelStyles[i].bar}`} />
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Ciclo */}
          <Reveal className="rounded-3xl bg-mint-400 p-7 text-ink-950 sm:p-10">
            <div className="flex items-center gap-3">
              <RefreshCw className="size-6" aria-hidden="true" />
              <h3 className="text-xl font-bold">Un ciclo de innovación sin fin</h3>
            </div>
            <ol className="mt-6 grid gap-4 sm:grid-cols-3">
              {method.steps.map((s, i) => (
                <li key={s.name} className="rounded-2xl bg-white/35 p-5">
                  <span className="text-xs font-bold tracking-wide uppercase">Paso {i + 1}</span>
                  <p className="mt-1 text-lg font-extrabold">{s.name}</p>
                  <p className="mt-1 text-sm text-ink-800">{s.text}</p>
                </li>
              ))}
            </ol>
            <a
              href={method.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-1.5 font-semibold underline-offset-4 hover:underline"
            >
              Conoce el método a fondo
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </Reveal>

          {/* Claves de un negocio rentable */}
          <Reveal delay={100} className="rounded-3xl p-7 ring-1 ring-ink-100 sm:p-10">
            <h3 className="text-xl font-bold text-ink-950">Las claves de un negocio rentable e independiente</h3>
            <ul className="mt-6 grid gap-4">
              {method.keys.map((k) => (
                <li key={k} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-mint-100 text-mint-800">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span className="font-medium text-ink-800">{k}</span>
                </li>
              ))}
            </ul>
            <a
              href="#contacto"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-ink-950 px-6 py-3.5 font-semibold text-white transition hover:bg-ink-800"
            >
              Descubre en qué nivel estás
              <ArrowRight className="size-4 text-mint-400 transition group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
