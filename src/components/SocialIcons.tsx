import { contact } from "@/lib/content";

// lucide-react ya no incluye logotipos de marcas: se usan SVG mínimos propios.
const icons = [
  {
    label: "LinkedIn",
    href: contact.social.linkedin,
    path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5c0-1.2-.02-2.73-1.66-2.73-1.67 0-1.92 1.3-1.92 2.64V21h-4V9.75Z",
  },
  {
    label: "Facebook",
    href: contact.social.facebook,
    path: "M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.86.25-1.45 1.48-1.45H16.5V4.47A20 20 0 0 0 14.3 4.35c-2.2 0-3.7 1.34-3.7 3.8v2.35H8.1v3h2.5V21h2.9Z",
  },
  {
    label: "X (Twitter)",
    href: contact.social.twitter,
    path: "M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.19L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.17h1.7L7.4 4.74H5.58l11.1 14.43Z",
  },
];

export function SocialIcons({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex gap-2 ${className}`}>
      {icons.map((icon) => (
        <li key={icon.label}>
          <a
            href={icon.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`2S Consulting en ${icon.label}`}
            className="grid size-10 place-items-center rounded-full border border-white/15 text-white/70 transition hover:border-mint-400 hover:text-mint-400"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
              <path d={icon.path} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
