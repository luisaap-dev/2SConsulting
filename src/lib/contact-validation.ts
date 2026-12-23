/**
 * Validación del formulario de contacto. Función pura sin dependencias del navegador:
 * se usa en el cliente y está lista para reutilizarse tal cual en una Server Action / API.
 */

export const NEEDS = [
  "Transformar mi empresa",
  "Crear un proyecto desde cero",
  "Innovación y estrategia",
  "Transformación digital (web, apps, e-commerce)",
  "Marketing creativo 360º",
  "Otra consulta",
] as const;

export const LIMITS = { nombre: 80, email: 254, telefono: 20, mensaje: 1000 } as const;

/** Tiempo mínimo (ms) entre la carga del formulario y el envío: los bots suelen enviar al instante. */
export const MIN_FILL_TIME_MS = 2500;

export type ContactInput = {
  nombre: string;
  email: string;
  telefono: string;
  necesidad: string;
  mensaje: string;
  privacidad: boolean;
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;
const PHONE_RE = /^\+?[0-9\s().-]{6,20}$/;

/** Campos de una línea: sin saltos de línea ni caracteres de control (evita inyección de cabeceras de email). */
function singleLine(value: string, max: number) {
  return value
    .replace(/[\u0000-\u001F\u007F]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

/** Texto libre: conserva los saltos de línea, elimina el resto de caracteres de control. */
function multiLine(value: string, max: number) {
  return value
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F]+/g, "")
    .trim()
    .slice(0, max);
}

export function sanitizeContact(raw: Record<string, unknown>): ContactInput {
  const str = (k: string) => (typeof raw[k] === "string" ? (raw[k] as string) : "");
  return {
    nombre: singleLine(str("nombre"), LIMITS.nombre),
    email: singleLine(str("email"), LIMITS.email).toLowerCase(),
    telefono: singleLine(str("telefono"), LIMITS.telefono),
    necesidad: singleLine(str("necesidad"), 80),
    mensaje: multiLine(str("mensaje"), LIMITS.mensaje),
    privacidad: raw.privacidad === true || raw.privacidad === "on",
  };
}

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  if (input.nombre.length < 2) errors.nombre = "Escribe tu nombre (mínimo 2 caracteres).";
  if (!EMAIL_RE.test(input.email)) errors.email = "Escribe un email válido, p. ej. tu@empresa.com.";
  if (input.telefono && !PHONE_RE.test(input.telefono))
    errors.telefono = "El teléfono solo puede tener números, espacios y +.";
  if (!(NEEDS as readonly string[]).includes(input.necesidad))
    errors.necesidad = "Elige qué necesitas.";
  if (!input.privacidad) errors.privacidad = "Necesitamos que aceptes la política de privacidad.";
  return errors;
}
