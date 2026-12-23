import { clients } from "@/lib/content";

/** Cinta de clientes reales. Con los logos oficiales se sustituirían los nombres por <Image>. */
export function ClientMarquee() {
  const row = [...clients, ...clients];

  return (
    <section aria-label="Algunas empresas que confían en 2S Consulting" className="border-b border-ink-100 bg-white py-10">
      <p className="px-5 text-center text-xs font-semibold tracking-[0.18em] text-ink-500 uppercase">
        Empresas que ya han trabajado con nosotros
      </p>
      <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <ul className="flex w-max animate-marquee gap-12 hover:[animation-play-state:paused]">
          {row.map((name, i) => (
            <li
              key={`${name}-${i}`}
              aria-hidden={i >= clients.length}
              className="text-lg font-bold whitespace-nowrap text-ink-400 transition hover:text-ink-900"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
