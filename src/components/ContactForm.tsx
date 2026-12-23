"use client";

import { useState, type FormEvent } from "react";
import { CircleCheck, Send } from "lucide-react";
import { contact } from "@/lib/content";

const needs = [
  "Transformar mi empresa",
  "Crear un proyecto desde cero",
  "Innovación y estrategia",
  "Transformación digital (web, apps, e-commerce)",
  "Marketing creativo 360º",
  "Otra consulta",
];

const field =
  "mt-1.5 w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-ink-900 placeholder:text-ink-400 transition focus:border-mint-500 focus:ring-4 focus:ring-mint-400/20 focus:outline-none";

/**
 * Formulario corto (4 campos visibles) en lugar del actual con CAPTCHA.
 * Concepto sin backend: compone un email a info@2sconsulting.es.
 * Para producción, sustituir por una Server Action / API (p. ej. Resend) y protección anti-spam invisible.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [
      `Nombre: ${data.get("nombre")}`,
      `Email: ${data.get("email")}`,
      `Teléfono: ${data.get("telefono") || "-"}`,
      `Necesito: ${data.get("necesidad")}`,
      "",
      `${data.get("mensaje") || ""}`,
    ].join("\n");
    const subject = `Consulta web: ${data.get("necesidad")}`;
    window.open(`${contact.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, "_self");
    setSent(true);
  }

  if (sent) {
    return (
      <div role="status" className="flex h-full flex-col items-center justify-center rounded-3xl bg-white p-10 text-center">
        <CircleCheck className="size-14 text-mint-500" aria-hidden="true" />
        <p className="mt-4 text-2xl font-bold text-ink-950">¡Gracias! Ya casi está</p>
        <p className="mt-2 max-w-sm text-ink-500">
          Se ha abierto tu correo con el mensaje preparado. Si no se abre, escríbenos a{" "}
          <a href={contact.emailHref} className="font-semibold text-mint-700 underline">
            {contact.email}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl bg-white p-6 shadow-2xl shadow-black/20 sm:p-8">
      <p className="text-xl font-bold text-ink-950">Cuéntanos tu reto</p>
      <p className="mt-1 text-sm text-ink-500">Te respondemos personalmente.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-ink-700">
          Nombre*
          <input name="nombre" required autoComplete="name" className={field} placeholder="Tu nombre" />
        </label>
        <label className="text-sm font-medium text-ink-700">
          Email*
          <input name="email" type="email" required autoComplete="email" className={field} placeholder="tu@empresa.com" />
        </label>
        <label className="text-sm font-medium text-ink-700">
          Teléfono
          <input name="telefono" type="tel" autoComplete="tel" className={field} placeholder="Opcional" />
        </label>
        <label className="text-sm font-medium text-ink-700">
          ¿Qué necesitas?*
          <select name="necesidad" required defaultValue="" className={field}>
            <option value="" disabled>
              Elige una opción
            </option>
            {needs.map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium text-ink-700 sm:col-span-2">
          Mensaje
          <textarea name="mensaje" rows={3} className={field} placeholder="Cuéntanos brevemente tu situación" />
        </label>
      </div>

      <label className="mt-5 flex items-start gap-3 text-sm text-ink-500">
        <input type="checkbox" required className="mt-0.5 size-4 accent-mint-600" />
        <span>
          Acepto la{" "}
          <a
            href="https://www.2sconsulting.es/info/aviso-legal-y-politica-de-privacidad"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-ink-900"
          >
            política de privacidad
          </a>
          .*
        </span>
      </label>

      <button
        type="submit"
        className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-mint-400 px-6 py-4 font-semibold text-ink-950 transition hover:bg-mint-300 focus-visible:ring-4 focus-visible:ring-mint-400/40 focus-visible:outline-none"
      >
        Enviar consulta
        <Send className="size-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
      </button>
    </form>
  );
}
