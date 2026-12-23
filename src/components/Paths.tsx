"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, ArrowUpRight, Building2, Lightbulb } from "lucide-react";
import { paths } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";
import { SECTION_EVENT } from "./SmoothScroll";

type PathId = (typeof paths)[number]["id"];
const icons = { transformar: Building2, crear: Lightbulb } as const;

export function Paths() {
  const [active, setActive] = useState<PathId>("transformar");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Los enlaces del hero ("transformar" / "crear") abren directamente la pestaña correcta
  useEffect(() => {
    const onNavigate = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (paths.some((p) => p.id === id)) setActive(id as PathId);
    };
    window.addEventListener(SECTION_EVENT, onNavigate);
    return () => window.removeEventListener(SECTION_EVENT, onNavigate);
  }, []);

  // Patrón WAI-ARIA de pestañas: flechas, Inicio y Fin mueven el foco y activan la pestaña
  function onTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = paths.length - 1;
    const next =
      e.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : e.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    const id = paths[next].id;
    setActive(id);
    tabRefs.current[id]?.focus();
  }

  return (
    <section id="caminos" aria-labelledby="caminos-titulo" className="relative bg-ink-50 py-20 sm:py-28">
      <span id="transformar" className="absolute top-0" aria-hidden="true" />
      <span id="crear" className="absolute top-0" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="caminos-titulo"
          eyebrow="Cómo trabajamos contigo"
          title="Dos caminos, un mismo objetivo: un negocio rentable e independiente"
          intro="Caminamos a tu lado, sea cual sea el punto de partida. Elige el tuyo y te contamos qué haremos, paso a paso."
        />

        <div role="tablist" aria-label="Elige tu punto de partida" className="mt-10 inline-flex w-full rounded-full bg-white p-1.5 ring-1 ring-ink-100 sm:w-auto">
          {paths.map((p, i) => {
            const Icon = icons[p.id];
            const selected = p.id === active;
            return (
              <button
                key={p.id}
                ref={(el) => {
                  tabRefs.current[p.id] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${p.id}`}
                aria-selected={selected}
                aria-controls={`panel-${p.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(p.id)}
                onKeyDown={(e) => onTabKeyDown(e, i)}
                className={`flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition focus-visible:ring-4 focus-visible:ring-mint-400/50 focus-visible:outline-none sm:flex-none sm:px-6 ${
                  selected ? "bg-ink-950 text-white shadow-sm" : "text-ink-500 hover:text-ink-900"
                }`}
              >
                <Icon className={`size-4 ${selected ? "text-mint-400" : ""}`} aria-hidden="true" />
                {p.tab}
              </button>
            );
          })}
        </div>

        {paths.map((path) => (
          <div
            key={path.id}
            role="tabpanel"
            id={`panel-${path.id}`}
            aria-labelledby={`tab-${path.id}`}
            hidden={path.id !== active}
            className="mt-8 animate-fade-in gap-8 rounded-3xl bg-white p-6 ring-1 ring-ink-100 sm:p-10 lg:gap-12 [&:not([hidden])]:grid lg:grid-cols-12"
          >
            <div className="lg:col-span-5">
              <h3 className="text-2xl font-bold tracking-tight text-ink-950 sm:text-3xl">{path.title}</h3>
              <p className="mt-4 text-lg text-ink-500">{path.question}</p>
              <p className="mt-6 border-l-4 border-mint-400 pl-4 text-lg font-semibold text-ink-900 italic">
                {path.promise}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href="#contacto"
                  className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-ink-950 px-6 py-3.5 font-semibold text-white transition hover:bg-ink-800"
                >
                  Quiero empezar
                  <ArrowRight className="size-4 text-mint-400 transition group-hover:translate-x-1" aria-hidden="true" />
                </a>
                <a
                  href={path.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-6 py-3.5 font-semibold text-mint-700 transition hover:bg-mint-50"
                >
                  Ver el proceso completo
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                  <span className="sr-only"> de «{path.title}» (web oficial, pestaña nueva)</span>
                </a>
              </div>
            </div>

            <ol className="grid gap-3 lg:col-span-7" aria-label={`Pasos: ${path.title}`}>
              {path.steps.map((step, i) => (
                <li key={step} className="flex items-start gap-4 rounded-2xl p-4 transition hover:bg-mint-50">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mint-100 text-sm font-bold text-mint-800" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="pt-2 font-medium text-ink-800">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
