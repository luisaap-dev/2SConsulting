"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Building2, Lightbulb } from "lucide-react";
import { paths } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

type PathId = (typeof paths)[number]["id"];
const icons = { transformar: Building2, crear: Lightbulb } as const;

export function Paths() {
  const [active, setActive] = useState<PathId>("transformar");

  // Los enlaces del hero (#transformar / #crear) abren directamente la pestaña correcta
  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.replace("#", "");
      if (paths.some((p) => p.id === hash)) setActive(hash as PathId);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const path = paths.find((p) => p.id === active)!;

  return (
    <section id="caminos" className="relative bg-ink-50 py-20 sm:py-28">
      <span id="transformar" className="absolute top-0" aria-hidden="true" />
      <span id="crear" className="absolute top-0" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Cómo trabajamos contigo"
          title="Dos caminos, un mismo objetivo: un negocio rentable e independiente"
          intro="Caminamos a tu lado, sea cual sea el punto de partida. Elige el tuyo y te contamos qué haremos, paso a paso."
        />

        <div role="tablist" aria-label="Elige tu punto de partida" className="mt-10 inline-flex w-full rounded-full bg-white p-1.5 ring-1 ring-ink-100 sm:w-auto">
          {paths.map((p) => {
            const Icon = icons[p.id];
            const selected = p.id === active;
            return (
              <button
                key={p.id}
                role="tab"
                id={`tab-${p.id}`}
                aria-selected={selected}
                aria-controls={`panel-${p.id}`}
                onClick={() => setActive(p.id)}
                className={`flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition sm:flex-none sm:px-6 ${
                  selected ? "bg-ink-950 text-white shadow-sm" : "text-ink-500 hover:text-ink-900"
                }`}
              >
                <Icon className={`size-4 ${selected ? "text-mint-400" : ""}`} aria-hidden="true" />
                {p.tab}
              </button>
            );
          })}
        </div>

        <div
          key={path.id}
          role="tabpanel"
          id={`panel-${path.id}`}
          aria-labelledby={`tab-${path.id}`}
          className="mt-8 grid animate-fade-in gap-8 rounded-3xl bg-white p-6 ring-1 ring-ink-100 sm:p-10 lg:grid-cols-12 lg:gap-12"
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
              </a>
            </div>
          </div>

          <ol className="relative grid gap-3 lg:col-span-7">
            {path.steps.map((step, i) => (
              <li key={step} className="flex items-start gap-4 rounded-2xl p-4 transition hover:bg-mint-50">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mint-100 text-sm font-bold text-mint-800">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="pt-2 font-medium text-ink-800">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
