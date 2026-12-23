import { ArrowRight, Building2, Lightbulb, MapPin, Phone } from "lucide-react";
import { contact, stats } from "@/lib/content";

const entryPoints = [
  {
    href: "#transformar",
    icon: Building2,
    kicker: "Ya tengo una empresa",
    title: "Transformamos tu empresa",
    text: "Detectamos qué frena tu negocio, lo equilibramos y lo hacemos crecer.",
  },
  {
    href: "#crear",
    icon: Lightbulb,
    kicker: "Tengo una idea de negocio",
    title: "Creamos tu proyecto desde cero",
    text: "Investigamos, diseñamos y lanzamos tu producto o servicio contigo.",
  },
];

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-ink-950 text-white">
      {/* Fondo: semicírculos inspirados en el símbolo del logo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 -right-40 size-[38rem] rounded-full border-[3.5rem] border-mint-400/10" />
        <div className="absolute -bottom-72 left-1/3 size-[34rem] rounded-full border-[3rem] border-mint-400/[0.06]" />
        <div className="absolute top-1/4 left-[-12rem] size-[28rem] rounded-full bg-mint-400/10 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-32 pb-16 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:pt-44 lg:pb-24">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/80">
            <MapPin className="size-3.5 text-mint-400" aria-hidden="true" />
            Consultoría estratégica en Huesca, Zaragoza y Lleida
          </p>

          <h1 className="mt-6 text-4xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl xl:text-7xl">
            Tenemos la clave para que tu empresa <span className="text-mint-400">crezca</span>.
          </h1>

          <p className="mt-6 max-w-xl text-lg text-pretty text-white/70 sm:text-xl">
            Innovación estratégica, transformación digital y marketing creativo para empresas.
            Desde 2005 equilibramos tu negocio y lo hacemos crecer desde dentro con{" "}
            <strong className="font-semibold text-white">Creactive Thinking</strong>, nuestra
            metodología propia.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contacto"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-mint-400 px-7 py-4 font-semibold text-ink-950 shadow-[0_10px_40px_-10px] shadow-mint-400/60 transition hover:bg-mint-300"
            >
              Cuéntanos tu reto
              <ArrowRight className="size-5 transition group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a
              href={contact.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-4 font-semibold text-white transition hover:border-white/50 hover:bg-white/5"
            >
              <Phone className="size-4 text-mint-400" aria-hidden="true" />
              {contact.phone}
            </a>
          </div>
          <p className="mt-4 text-sm text-white/50">
            Llámanos o escríbenos: nosotros ponemos el café.
          </p>
        </div>

        {/* Selector de camino: segmenta al visitante desde el primer pantallazo */}
        <div className="lg:col-span-5 lg:pt-4">
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-sm">
            <p className="px-4 pt-3 pb-4 text-sm font-medium text-white/60">¿Por dónde empezamos?</p>
            <ul className="grid gap-2">
              {entryPoints.map(({ href, icon: Icon, kicker, title, text }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="group flex gap-4 rounded-2xl bg-white/[0.04] p-5 ring-1 ring-white/5 transition hover:bg-white/[0.08] hover:ring-mint-400/40"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-mint-400/15 text-mint-400">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-semibold tracking-wide text-mint-400 uppercase">
                        {kicker}
                      </span>
                      <span className="mt-1 flex items-center gap-2 text-lg font-bold">
                        {title}
                        <ArrowRight
                          className="size-4 shrink-0 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="mt-1 block text-sm text-white/60">{text}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Prueba social con datos reales */}
      <div className="border-t border-white/10">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-7 lg:py-9 ${i % 2 === 1 ? "border-l border-white/10 pl-5 sm:pl-8" : ""} ${
                i === 2 ? "lg:border-l lg:pl-8" : ""
              } ${i >= 2 ? "border-t border-white/10 lg:border-t-0" : ""}`}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-3xl font-extrabold tracking-tight text-mint-400 sm:text-4xl">
                {s.value}
              </dd>
              <dd className="mt-1 text-sm text-white/60">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
