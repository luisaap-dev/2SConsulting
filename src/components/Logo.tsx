type LogoProps = {
  /** "light" para fondos oscuros, "dark" para fondos claros */
  tone?: "light" | "dark";
  className?: string;
};

/**
 * Recreación vectorial del logotipo de 2S Consulting: símbolo de semicírculos + "2",
 * wordmark "2S consulting" y lema "Creactive Thinking". El símbolo usa el turquesa corporativo.
 */
export function Logo({ tone = "dark", className = "" }: LogoProps) {
  const text = tone === "light" ? "text-white" : "text-ink-950";
  const sub = tone === "light" ? "text-white/60" : "text-ink-500";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 48 56"
        aria-hidden="true"
        className="h-9 w-auto shrink-0 text-mint-400"
        fill="none"
        stroke="currentColor"
        strokeWidth="7"
      >
        <path d="M0 6.5a12.5 12.5 0 0 1 0 25" />
        <path d="M21 9.5c2.5-2.6 5.2-4 8.5-4 4.4 0 7.5 2.9 7.5 7.2 0 4.6-3.6 8.3-12.5 16.2h14.5" strokeLinejoin="miter" />
        <path d="M19 56a12.5 12.5 0 0 1 25 0" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`text-[1.2rem] font-extrabold tracking-tight ${text}`}>2S consulting</span>
        <span className={`mt-1 text-[0.58rem] font-light uppercase tracking-[0.22em] ${sub}`}>
          Creactive Thinking
        </span>
      </span>
      <span className="sr-only">2S Consulting</span>
    </span>
  );
}
