import type { MetadataRoute } from "next";
import { isIndexable, siteUrl } from "@/lib/site";

/**
 * Se permite el rastreo a propósito: si robots.txt bloqueara la URL, Google no podría leer
 * el `noindex` (meta + cabecera X-Robots-Tag) y podría indexarla sin contenido a partir de enlaces.
 * Mientras SITE_INDEXABLE no sea "true", no se anuncia el sitemap.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(isIndexable ? { sitemap: `${siteUrl}/sitemap.xml`, host: siteUrl } : {}),
  };
}
