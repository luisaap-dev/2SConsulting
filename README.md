# 2S Consulting · Concepto de rediseño de la Home

> **Concepto no oficial.** Propuesta de rediseño de la página de inicio de [2sconsulting.es](https://www.2sconsulting.es/), creada por **Luis Ares** como ejercicio de UI/UX, conversión (CRO), seguridad y SEO técnico. No está afiliada a 2S Consulting ni la sustituye.

**Demo:** _pendiente de publicar en Vercel_

Todo el contenido (servicios, metodología Creactive Thinking, testimonios, sedes y datos de contacto) procede de la web actual de 2S Consulting. Se ha reorganizado para que sea más claro y convierta mejor, sin inventar servicios.

---

## Stack

| Área | Tecnología |
|---|---|
| Framework | Next.js 16 (App Router), página 100 % estática |
| Lenguaje | TypeScript (modo estricto) |
| Estilos | Tailwind CSS v4, con la paleta corporativa modernizada (#2ed3ae + negro) |
| Iconos | lucide-react |
| Tipografía | Libre Franklin, autoalojada con `next/font` |
| Calidad | ESLint (`eslint-config-next`), `tsc --noEmit` y Lighthouse |

## Resultados (Lighthouse, build de producción)

| | Rendimiento | Accesibilidad | Buenas prácticas | SEO |
|---|:-:|:-:|:-:|:-:|
| Móvil | 98 | 100 | 100 | 100\* |
| Escritorio | 100 | 100 | 100 | 100\* |

En móvil: LCP 1,0 s, CLS 0 y TBT 170 ms. En escritorio: LCP 0,3 s, CLS 0 y TBT 0 ms.

\* Con `SITE_INDEXABLE=true`. En modo demo (el modo por defecto), Lighthouse muestra 66 en SEO **a propósito**: la página lleva `noindex` para no competir con la web oficial ([ver más abajo](#protección-del-seo-de-la-web-oficial)).

---

## Auditoría de ciberseguridad (OWASP)

Estados: ✅ OK (ya era correcto) · 🔧 Corregido en esta auditoría · ⏳ Pendiente para producción.

| Control | Estado | Medidas |
|---|:-:|---|
| **Content-Security-Policy** | 🔧 | `default-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'` y `upgrade-insecure-requests`. No se carga ningún recurso de terceros. |
| **HSTS** | 🔧 | `Strict-Transport-Security: max-age=63072000; includeSubDomains` |
| **X-Content-Type-Options** | 🔧 | `nosniff` |
| **X-Frame-Options** | 🔧 | `DENY` (protege del clickjacking junto con `frame-ancestors`) |
| **Referrer-Policy** | 🔧 | `strict-origin-when-cross-origin` |
| **Permissions-Policy** | 🔧 | Cámara, micrófono, geolocalización, pagos, USB y Topics desactivados |
| **Cross-Origin-Opener-Policy** | 🔧 | `same-origin` |
| **Huella del servidor** | 🔧 | `poweredByHeader: false` (se elimina la cabecera `X-Powered-By`) |
| **XSS / renderizado** | ✅ | Todo se renderiza a través de React, que escapa el texto. El único `dangerouslySetInnerHTML` es el JSON-LD: usa datos estáticos y escapa `<` como `\u003c`, siguiendo la recomendación de Next.js. |
| **Inyección en URLs** | ✅ | Los `tel:`, `mailto:`, `wa.me` y Google Maps son constantes. Los datos del formulario pasan por `encodeURIComponent`, así que no se pueden añadir `cc` ni `bcc` al `mailto`. |
| **Secretos y variables de entorno** | ✅ | No hay claves ni tokens en el código. No se usa ninguna variable `NEXT_PUBLIC_`. `SITE_URL` y `SITE_INDEXABLE` solo se leen en el servidor y en el build. Los archivos `.env*` están en `.gitignore`. |
| **Dependencias** | ✅ | `npm audit`: 0 vulnerabilidades. Solo hay 3 dependencias de ejecución (`next`, `react`, `react-dom`) más `lucide-react`. Se han borrado los recursos sin uso de la plantilla. |
| **Formulario: validación** | 🔧 | Validador compartido en [`src/lib/contact-validation.ts`](src/lib/contact-validation.ts): longitudes máximas, formato de email y teléfono, lista blanca en "¿Qué necesitas?" y consentimiento obligatorio. Los campos de una línea pierden los saltos de línea y los caracteres de control, lo que evita inyectar cabeceras de email. Los errores son accesibles (`aria-invalid`, `aria-describedby` y el foco pasa al primer campo con error). |
| **Formulario: abuso** | 🔧 | Honeypot invisible y tiempo mínimo de relleno (2,5 s). Si salta alguno de los dos, se simula el éxito sin enviar nada, para no dar pistas al bot. |
| **Enlaces externos** | ✅ | Todos los enlaces con `target="_blank"` llevan `rel="noopener noreferrer"` (comprobado de forma automática). |
| **Privacidad** | ✅ | Sin cookies, sin analítica y sin peticiones a terceros (la fuente está autoalojada). No necesita banner de cookies. |
| **CSP estricta (nonce o hash)** | ⏳ | Ver la nota siguiente. |
| **Backend del formulario** | ⏳ | Ver "Pendiente para producción". |

**Sobre `'unsafe-inline'` en la CSP.** Next.js incrusta pequeños scripts en el HTML para hidratar la página. Para quitar `'unsafe-inline'` haría falta un nonce por petición, lo que obliga a renderizar en cada visita y renuncia al HTML estático y a la caché de la CDN. En una landing sin contenido de usuarios ni scripts de terceros, el riesgo es bajo y la guía oficial de Next.js recomienda esta configuración. Si en el futuro se añade analítica, contenido editable o un CMS, el siguiente paso sería una CSP con nonce mediante `proxy.ts`.

### Pendiente para producción

1. **Backend del formulario:** una Server Action que vuelva a ejecutar `sanitizeContact` y `validateContact` en el servidor, con estas protecciones:
   - Rate limiting por IP (por ejemplo, Upstash Ratelimit o Vercel KV).
   - Cloudflare Turnstile como CAPTCHA invisible.
   - Envío con Resend usando una clave guardada solo en el servidor.

   Hoy el formulario abre el cliente de correo del usuario y los datos no salen de su navegador.
2. **HSTS `preload`:** añadirlo solo cuando el sitio tenga su propio dominio.
3. **Dependabot y `npm audit` en CI:** para vigilar las dependencias de forma continua.

---

## Auditoría de SEO técnico, accesibilidad y rendimiento

| Área | Estado | Detalle |
|---|:-:|---|
| `title` y `description` | ✅ | Únicos, en español y con la intención de búsqueda local (Huesca, Zaragoza, Lleida) |
| `lang="es"` | ✅ | En `<html>`, además de `og:locale` = `es_ES` |
| Canonical | 🔧 | `alternates.canonical` apunta a sí mismo; la URL base sale de `metadataBase` |
| Open Graph y Twitter | 🔧 | `summary_large_image`, con una imagen de 1200×630 generada en el build (`opengraph-image.tsx`) |
| Favicon | 🔧 | `icon.svg` vectorial con el símbolo de la marca (sustituye al de Vercel) |
| JSON-LD | 🔧 | `Organization` con dos `ProfessionalService` (Binéfar y Parque Tecnológico Walqa, Cuarte), `PostalAddress`, `ContactPoint`, `areaServed`, `foundingDate` y `sameAs` |
| `robots.ts` y `sitemap.ts` | 🔧 | Generados por Next.js. El sitemap solo se anuncia cuando el sitio es indexable. |
| Encabezados | ✅ | Un único `<h1>` y orden H1 → H2 → H3 sin saltos (comprobado de forma automática) |
| Landmarks | ✅ | `header`, `nav` (con `aria-label`), `main`, `section` y `footer`, más un enlace "Saltar al contenido" |
| Nombres accesibles | ✅ | Todos los enlaces y botones tienen nombre. Los que solo tienen icono llevan `aria-label` y los iconos decorativos, `aria-hidden`. |
| Pestañas | 🔧 | Patrón WAI-ARIA completo: `tablist`, `tab` y `tabpanel`, con navegación por flechas, Inicio y Fin |
| Menú móvil | 🔧 | `inert` cuando está cerrado (no se puede alcanzar con el tabulador) y se cierra con Escape |
| Contraste | 🔧 | Se oscurecen los textos que no llegaban a WCAG AA. El turquesa oscuro #0d7561 se usa para el texto sobre blanco. |
| Movimiento | ✅ | Se respeta `prefers-reduced-motion`. Sin JavaScript, el contenido animado se ve igualmente (`<noscript>`). |
| Fuentes | ✅ | `next/font`, autoalojada y con `display: swap` y una fuente de reserva ajustada, así que CLS = 0 |
| Imágenes | ✅ | La página no usa imágenes rasterizadas: el logo y los gráficos son SVG o CSS. Cuando se añadan logos o fotos reales, se usará `next/image` con `alt`. |
| Scripts | ✅ | Sin scripts de terceros. Solo son componentes de cliente las partes interactivas (cabecera, pestañas, formulario y animación de aparición). |

### Protección del SEO de la web oficial

Este concepto **no debe competir** en Google con https://www.2sconsulting.es/. Por defecto (sin `SITE_INDEXABLE=true`) se aplican estas medidas:

- `<meta name="robots" content="noindex, nofollow">` en el HTML.
- La cabecera `X-Robots-Tag: noindex, nofollow` en todas las respuestas, incluida la imagen de Open Graph.
- `robots.txt` **permite** el rastreo y no anuncia el sitemap.

El rastreo se permite a propósito: si `robots.txt` bloqueara la URL, Google no podría leer el `noindex` y podría indexarla igualmente, sin contenido, a partir de enlaces externos.

Si algún día este diseño pasa a ser la web oficial, basta con definir `SITE_INDEXABLE=true` y `SITE_URL=https://www.2sconsulting.es` en Vercel.

---

## Ejecutar en local

Requisitos: Node.js 20.9 o superior.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de producción
npm run start      # sirve el build
npm run lint       # ESLint
```

| Variable (opcional) | Uso | Por defecto |
|---|---|---|
| `SITE_URL` | URL pública para el canonical, Open Graph y el sitemap | En Vercel se toma de `VERCEL_PROJECT_PRODUCTION_URL`; en local, `http://localhost:3000` |
| `SITE_INDEXABLE` | `true` para permitir la indexación | `false` |

**Despliegue:** importa el repositorio en [vercel.com/new](https://vercel.com/new). No necesita configuración.

## Estructura

```
src/
├── app/
│   ├── layout.tsx            # Metadatos, fuente, enlace "Saltar al contenido"
│   ├── page.tsx              # Composición de la home
│   ├── globals.css           # Paleta, animaciones y reduced motion
│   ├── robots.ts · sitemap.ts · opengraph-image.tsx · icon.svg
├── components/               # Una sección por componente + JsonLd
└── lib/
    ├── content.ts            # Contenido real de 2S Consulting (una sola fuente de datos)
    ├── contact-validation.ts # Saneado y validación del formulario (cliente y servidor)
    └── site.ts               # URL del sitio y modo indexable
next.config.ts                # Cabeceras de seguridad HTTP
```

---

## Autor

**Luis Ares**: [www.luisaap.es](https://www.luisaap.es) · GitHub [@luisaap-dev](https://github.com/luisaap-dev)

_Concepto de rediseño no oficial creado como propuesta. Las marcas, los textos y los testimonios pertenecen a 2S Consulting._
