/**
 * Configuración del despliegue (solo servidor / build; nada se expone con NEXT_PUBLIC_).
 *
 * - SITE_URL: URL pública del concepto. En Vercel se deduce sola de VERCEL_PROJECT_PRODUCTION_URL.
 * - SITE_INDEXABLE: "true" solo si algún día esta web pasa a ser la oficial.
 *   Por defecto el concepto NO es indexable para no competir con https://www.2sconsulting.es/.
 */
export const siteUrl =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const isIndexable = process.env.SITE_INDEXABLE === "true";
