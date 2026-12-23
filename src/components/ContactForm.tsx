"use client";

import { useRef, useState, type FormEvent } from "react";
import { CircleCheck, Send } from "lucide-react";
import { SITE, contact } from "@/lib/content";
import {
  LIMITS,
  MIN_FILL_TIME_MS,
  NEEDS,
  sanitizeContact,
  validateContact,
  type ContactErrors,
} from "@/lib/contact-validation";

const field =
  "mt-1.5 w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-ink-900 placeholder:text-ink-500 transition focus:border-mint-500 focus:ring-4 focus:ring-mint-400/20 focus:outline-none aria-[invalid=true]:border-red-600";

/**
 * Formulario corto (4 campos visibles) en lugar del actual con CAPTCHA.
 * Seguridad en cliente: saneado + validación compartida, honeypot y tiempo mínimo de relleno.
 * Concepto sin backend: compone un email a info@2sconsulting.es (los datos no salen del navegador).
 * Producción: enviar a una Server Action que repita sanitizeContact/validateContact,
 * con rate limiting por IP y Turnstile/hCaptcha invisible (ver README).
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<ContactErrors>({});
  const startedAt = useRef<number>(0);

  function markStart() {
    if (!startedAt.current) startedAt.current = Date.now();
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form));

    // Honeypot o envío instantáneo: probable bot. Se simula éxito sin hacer nada.
    const tooFast = !startedAt.current || Date.now() - startedAt.current < MIN_FILL_TIME_MS;
    if (raw.web || tooFast) {
      setSent(true);
      return;
    }

    const data = sanitizeContact(raw);
    const found = validateContact(data);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    const body = [
      `Nombre: ${data.nombre}`,
      `Email: ${data.email}`,
      `Teléfono: ${data.telefono || "-"}`,
      `Necesito: ${data.necesidad}`,
      "",
      data.mensaje,
    ].join("\n");
    // encodeURIComponent impide añadir parámetros extra (cc, bcc…) al enlace mailto
    const href = `${contact.emailHref}?subject=${encodeURIComponent(
      `Consulta web: ${data.necesidad}`,
    )}&body=${encodeURIComponent(body)}`;
    window.open(href, "_self");
    setSent(true);
  }

  if (sent) {
    return (
      <div role="status" className="flex h-full flex-col items-center justify-center rounded-3xl bg-white p-10 text-center">
        <CircleCheck className="size-14 text-mint-600" aria-hidden="true" />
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

  const err = (name: keyof ContactErrors) =>
    errors[name]
      ? { "aria-invalid": true as const, "aria-describedby": `error-${name}` }
      : {};

  const errorText = (name: keyof ContactErrors) =>
    errors[name] ? (
      <span id={`error-${name}`} className="mt-1.5 block text-sm font-normal text-red-700">
        {errors[name]}
      </span>
    ) : null;

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={markStart}
      onPointerDown={markStart}
      noValidate
      aria-labelledby="form-title"
      className="relative rounded-3xl bg-white p-6 shadow-2xl shadow-black/20 sm:p-8"
    >
      <h3 id="form-title" className="text-xl font-bold text-ink-950">
        Cuéntanos tu reto
      </h3>
      <p className="mt-1 text-sm text-ink-500">Te respondemos personalmente. Campos obligatorios con *.</p>

      {/* Honeypot: invisible para personas, tentador para bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          No rellenes este campo
          <input type="text" name="web" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-ink-700">
          Nombre*
          <input name="nombre" required maxLength={LIMITS.nombre} autoComplete="name" className={field} placeholder="Tu nombre" {...err("nombre")} />
          {errorText("nombre")}
        </label>
        <label className="text-sm font-medium text-ink-700">
          Email*
          <input name="email" type="email" required maxLength={LIMITS.email} autoComplete="email" inputMode="email" className={field} placeholder="tu@empresa.com" {...err("email")} />
          {errorText("email")}
        </label>
        <label className="text-sm font-medium text-ink-700">
          Teléfono
          <input name="telefono" type="tel" maxLength={LIMITS.telefono} autoComplete="tel" className={field} placeholder="Opcional" {...err("telefono")} />
          {errorText("telefono")}
        </label>
        <label className="text-sm font-medium text-ink-700">
          ¿Qué necesitas?*
          <select name="necesidad" required defaultValue="" className={field} {...err("necesidad")}>
            <option value="" disabled>
              Elige una opción
            </option>
            {NEEDS.map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
          {errorText("necesidad")}
        </label>
        <label className="text-sm font-medium text-ink-700 sm:col-span-2">
          Mensaje
          <textarea name="mensaje" rows={3} maxLength={LIMITS.mensaje} className={field} placeholder="Cuéntanos brevemente tu situación" />
        </label>
      </div>

      <div className="mt-5">
        <label className="flex items-start gap-3 text-sm text-ink-500">
          <input type="checkbox" name="privacidad" required className="mt-0.5 size-4 accent-mint-600" {...err("privacidad")} />
          <span>
            Acepto la{" "}
            <a
              href={`${SITE}/info/aviso-legal-y-politica-de-privacidad`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-ink-900"
            >
              política de privacidad
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
            .*
          </span>
        </label>
        {errorText("privacidad")}
      </div>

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
