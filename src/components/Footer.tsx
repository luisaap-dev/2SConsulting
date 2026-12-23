import { SITE, brands, contact, legal, solutions } from "@/lib/content";
import { Logo } from "./Logo";
import { SocialIcons } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-950 pb-24 text-white md:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-sm text-white/60">
            Consigue resultados a través de la innovación estratégica. 2S Consulting se integra en tu
            empresa siendo el nexo entre la idea y sus resultados.
          </p>
          <SocialIcons className="mt-6" />
        </div>

        <nav aria-label="Soluciones" className="lg:col-span-2">
          <p className="text-sm font-semibold">Soluciones</p>
          <ul className="mt-4 space-y-2.5 text-sm text-white/60">
            {solutions.map((s) => (
              <li key={s.id}>
                <a href={s.href} className="transition hover:text-mint-400">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Conócenos" className="lg:col-span-2">
          <p className="text-sm font-semibold">Conócenos</p>
          <ul className="mt-4 space-y-2.5 text-sm text-white/60">
            <li><a href={`${SITE}/info/sobre-2s-consulting`} className="transition hover:text-mint-400">Sobre nosotros</a></li>
            <li><a href={`${SITE}/info/creactive-thinking-nuestra-metodologia-de-trabajo`} className="transition hover:text-mint-400">Creactive Thinking</a></li>
            <li><a href={`${SITE}/info/idi`} className="transition hover:text-mint-400">I+D+i</a></li>
            <li><a href={`${SITE}/blog`} className="transition hover:text-mint-400">Blog</a></li>
          </ul>
        </nav>

        <div className="md:col-span-2 lg:col-span-4">
          <p className="text-sm font-semibold">Nuestras marcas</p>
          <ul className="mt-4 grid grid-cols-2 gap-3">
            {brands.map((b) => (
              <li key={b.name}>
                <a
                  href={b.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl p-3 ring-1 ring-white/10 transition hover:ring-mint-400/50"
                >
                  <span className="block text-sm font-semibold">{b.name}</span>
                  <span className="block text-xs text-white/50">{b.desc}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-white/60">
            <a href={contact.phoneHref} className="hover:text-mint-400">{contact.phone}</a> ·{" "}
            <a href={contact.emailHref} className="hover:text-mint-400">{contact.email}</a>
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 text-xs text-white/50 sm:px-8 md:flex-row md:items-center md:justify-between">
          <p>© 2S Consulting · Binéfar y Cuarte (Huesca)</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legal.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="hover:text-white">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <p className="px-5 pb-6 text-center text-[11px] text-white/35">
          Concepto de rediseño no oficial creado como propuesta por Luis Ares
        </p>
      </div>
    </footer>
  );
}
