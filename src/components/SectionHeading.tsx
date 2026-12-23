import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  tone = "dark",
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center" ? "mx-auto text-center" : "";
  const light = tone === "light";

  return (
    <Reveal className={`max-w-2xl ${centered}`}>
      <p
        className={`text-xs font-semibold uppercase tracking-[0.18em] ${
          light ? "text-mint-400" : "text-mint-700"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl ${
          light ? "text-white" : "text-ink-950"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-lg text-pretty ${light ? "text-white/70" : "text-ink-500"}`}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}
