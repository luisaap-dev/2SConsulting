<div align="center">

# 2S Consulting · Rediseño de la Home

**Concepto de rediseño UI/UX, CRO, seguridad web y SEO técnico, construido con Next.js**

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Lighthouse](https://img.shields.io/badge/Lighthouse-100-2ed3ae?logo=lighthouse&logoColor=white)](#resultados)
[![npm audit](https://img.shields.io/badge/npm_audit-0_vulnerabilidades-2ed3ae)](#seguridad-web-owasp)
[![Demo en Vercel](https://img.shields.io/badge/Demo-2--s--consulting.vercel.app-000000?logo=vercel&logoColor=white)](https://2-s-consulting.vercel.app/)

**[Ver la demo en vivo](https://2-s-consulting.vercel.app/)** · [Resultados](#resultados) · [Seguridad](#seguridad-web-owasp) · [SEO y accesibilidad](#seo-técnico-y-accesibilidad) · [Puesta en marcha](#puesta-en-marcha)

<br>

<table>
  <tr>
    <td width="72%"><img src="docs/preview-desktop.jpg" alt="Portada del rediseño en escritorio: titular, llamadas a la acción y selector de camino"></td>
    <td width="28%"><img src="docs/preview-mobile.jpg" alt="Portada del rediseño en móvil con la barra fija de contacto"></td>
  </tr>
</table>

</div>

> [!NOTE]
> **Propuesta no oficial.** Concepto de rediseño de [2sconsulting.es](https://www.2sconsulting.es/) elaborado por **Luis Ares** como propuesta para 2S Consulting. Respeta su identidad, su contenido y su metodología, y no está afiliado a la empresa.
> Los servicios, la metodología, los testimonios y los datos de contacto proceden de la web real.

---

## Índice

1. [Lo más destacado](#lo-más-destacado)
2. [De la esencia de 2S a la propuesta](#de-la-esencia-de-2s-a-la-propuesta)
3. [Resultados](#resultados)
4. [Seguridad web (OWASP)](#seguridad-web-owasp)
5. [SEO técnico y accesibilidad](#seo-técnico-y-accesibilidad)
6. [Arquitectura](#arquitectura)
7. [Puesta en marcha](#puesta-en-marcha)
8. [Hoja de ruta](#hoja-de-ruta)
9. [Autor](#autor)

---

## Lo más destacado

- **Diseño orientado a conversión.** Una propuesta de valor clara en la portada, un selector de camino que segmenta al visitante, prueba social con datos reales y un formulario de contacto más ágil.
- **Lighthouse 100 en rendimiento, accesibilidad y buenas prácticas** medido en producción, con CLS 0 y LCP de 1,1 s en móvil.
- **Seguridad cuidada desde el principio:** cabeceras HTTP completas (CSP, HSTS…), validación y saneado de datos, protección anti-bots y 0 vulnerabilidades en las dependencias.
- **SEO técnico responsable:** metadatos completos y datos estructurados de schema.org, con `noindex` por defecto para proteger el posicionamiento de la web oficial.
- **Accesibilidad WCAG AA:** jerarquía de títulos correcta, navegación por teclado, componentes con patrones WAI-ARIA y respeto de `prefers-reduced-motion`.

## De la esencia de 2S a la propuesta

La propuesta parte de lo mucho que 2S Consulting ya hace bien: una identidad reconocible, un tono cercano, una metodología propia y clientes que la recomiendan. El objetivo es **potenciar ese valor** y facilitar que cada visitante dé el siguiente paso.

| Punto de partida | Cómo lo potencia la propuesta |
|---|---|
| El lema "Tenemos la clave para tu éxito" | Se mantiene la idea de *la clave* y se completa con qué hace 2S, para quién y dónde, junto a una llamada a la acción y el teléfono |
| Dos caminos bien definidos: transformar una empresa o crear un proyecto desde cero | Se llevan a la portada con un selector "¿Por dónde empezamos?", para que cada visitante encuentre el suyo desde el primer momento |
| Clientes satisfechos: NPS 75, más de 40 empresas y testimonios reales | Esos datos ganan protagonismo justo después de la portada |
| Una metodología propia, Creactive Thinking | Sus tres niveles de madurez se presentan como un autodiagnóstico que invita a conversar |
| Un formulario de contacto completo | Versión más ágil de 4 campos, con protección anti-bots invisible |
| La cercanía del teléfono y WhatsApp | En móvil quedan siempre a un toque, en una barra fija |
| Una identidad visual propia: turquesa `#2ed3ae`, Libre Franklin y el símbolo del logo | Se respeta y se lleva a un lenguaje visual contemporáneo |

<details>
<summary><strong>Ver más capturas</strong></summary>
<br>

**Dos caminos de entrada: pestañas accesibles con los pasos de cada proceso**
<img src="docs/section-caminos.jpg" alt="Sección de los dos caminos con las pestañas y los pasos numerados">

**Metodología Creactive Thinking: niveles de madurez, ciclo de mejora y claves**
<img src="docs/section-metodologia.jpg" alt="Sección de metodología con los tres niveles de organización">

**Soluciones: las tres líneas de negocio reales**
<img src="docs/section-soluciones.jpg" alt="Sección de soluciones con tres tarjetas de servicios">

</details>

## Resultados

Medidos con Lighthouse sobre la [demo en producción](https://2-s-consulting.vercel.app/) (Vercel).

| Dispositivo | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | CLS | TBT |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Móvil | **100** | **100** | **100** | **100**\* | 1,1 s | 0 | 80 ms |
| Escritorio | **100** | **100** | **100** | **100**\* | 0,3 s | 0 | 0 ms |

\* SEO medido con `SITE_INDEXABLE=true`. En la demo, Lighthouse muestra 66 en SEO **de forma intencionada** por el `noindex` ([ver por qué](#protección-del-seo-de-la-web-oficial)).

Además se hicieron estas comprobaciones automáticas con Chrome:
- Ninguna violación de CSP ni error en la consola.
- Un único `<h1>` y ningún salto en la jerarquía de títulos.
- Ningún enlace ni botón sin nombre accesible.
- El formulario resiste intentos de inyección de cabeceras en el `mailto` y el honeypot detecta a los bots.

## Seguridad web (OWASP)

| Control | Estado | Implementación |
|---|:-:|---|
| Content-Security-Policy | ✅ | `default-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'` y `upgrade-insecure-requests`. Sin recursos de terceros. |
| HSTS | ✅ | `max-age=63072000; includeSubDomains` |
| Clickjacking | ✅ | `X-Frame-Options: DENY` junto con `frame-ancestors 'none'` |
| Detección del tipo de contenido (MIME sniffing) | ✅ | `X-Content-Type-Options: nosniff` |
| Referrer y permisos | ✅ | `Referrer-Policy: strict-origin-when-cross-origin`. `Permissions-Policy` desactiva cámara, micrófono, geolocalización, pagos, USB y Topics. |
| Aislamiento entre ventanas | ✅ | `Cross-Origin-Opener-Policy: same-origin`. Todos los enlaces `target="_blank"` llevan `rel="noopener noreferrer"`. |
| Huella del servidor | ✅ | `poweredByHeader: false` |
| XSS | ✅ | React escapa todo el texto renderizado. El único `dangerouslySetInnerHTML` es el JSON-LD, con datos estáticos y `<` escapado como `\u003c`. |
| Validación de entradas | ✅ | [`contact-validation.ts`](src/lib/contact-validation.ts): longitudes máximas, formato de email y teléfono, lista blanca de opciones y eliminación de caracteres de control para evitar la inyección de cabeceras de email. Es una función pura, reutilizable en el servidor. |
| Abuso del formulario | ✅ | Honeypot y tiempo mínimo de relleno. Si un bot cae en la trampa, se le muestra un éxito falso para no darle pistas. |
| Secretos | ✅ | No hay credenciales en el código ni variables `NEXT_PUBLIC_`. Los archivos `.env*` están excluidos de Git. |
| Dependencias | ✅ | `npm audit`: 0 vulnerabilidades. Mínimas dependencias de ejecución: `next`, `react`, `react-dom` y `lucide-react`. |
| Privacidad | ✅ | Sin cookies, analítica ni peticiones a terceros, por lo que no necesita banner de cookies. |
| CSP con nonce | ⏳ | Ver la nota siguiente. |
| Backend del formulario | ⏳ | Ver la [hoja de ruta](#hoja-de-ruta). |

<details>
<summary><strong>¿Por qué la CSP incluye <code>'unsafe-inline'</code> en <code>script-src</code>?</strong></summary>
<br>

Next.js incrusta pequeños scripts en el HTML para hidratar la página. Para eliminar `'unsafe-inline'` haría falta un **nonce por petición**, lo que obliga a renderizar la página en cada visita y renunciar al HTML estático y a la caché de la CDN.

En una landing sin contenido de usuarios ni scripts de terceros, el riesgo es bajo. Esta es la configuración que recomienda la [guía oficial de Next.js](https://nextjs.org/docs/app/guides/content-security-policy#without-nonces). Si se añaden analítica, un CMS o contenido editable, el siguiente paso sería una CSP con nonce mediante `proxy.ts`.

</details>

## SEO técnico y accesibilidad

| Área | Implementación |
|---|---|
| Metadatos | `title` y `description` orientados a la búsqueda local (Huesca, Zaragoza, Lleida), `lang="es"`, canonical y `metadataBase` |
| Redes sociales | Open Graph y Twitter Card `summary_large_image`, con una imagen de 1200×630 generada en el build (`opengraph-image.tsx`) |
| Datos estructurados | JSON-LD con `Organization` y dos `ProfessionalService` (Binéfar y Parque Tecnológico Walqa), `PostalAddress`, `ContactPoint`, `areaServed` y `sameAs` |
| Rastreo | `robots.ts` y `sitemap.ts` generados por Next.js |
| Semántica | Un único `<h1>`, orden H1 → H2 → H3 y landmarks `header`, `nav`, `main`, `section` y `footer` |
| Teclado | Enlace "Saltar al contenido", pestañas con flechas, Inicio y Fin (WAI-ARIA), menú móvil con `inert` y cierre con Escape, foco visible |
| Lectores de pantalla | `aria-label` en los controles que solo tienen icono, iconos decorativos con `aria-hidden` y errores del formulario con `aria-invalid` y `aria-describedby` |
| Contraste y movimiento | Contraste WCAG AA (turquesa oscuro `#0d7561` para el texto sobre blanco), soporte de `prefers-reduced-motion` y contenido visible sin JavaScript |
| Rendimiento | Página 100 % estática. Fuente autoalojada con `next/font` (sin CLS). Sin imágenes rasterizadas ni scripts de terceros. Solo son componentes de cliente las partes interactivas. |

### Protección del SEO de la web oficial

Este concepto está pensado para presentarse, no para posicionar. Para proteger el posicionamiento de https://www.2sconsulting.es/, por defecto se mantiene fuera de los buscadores:

| Medida | Por qué |
|---|---|
| `<meta name="robots" content="noindex, nofollow">` | Excluye la página del índice |
| Cabecera `X-Robots-Tag: noindex, nofollow` | Cubre todas las respuestas, incluida la imagen de Open Graph |
| `robots.txt` **permite** el rastreo y no anuncia el sitemap | Si bloqueara la URL, Google no podría leer el `noindex` y podría indexarla a partir de enlaces externos |

Para convertirla en la web oficial bastaría con definir `SITE_INDEXABLE=true` y `SITE_URL=https://www.2sconsulting.es`.

## Arquitectura

```
src/
├── app/
│   ├── layout.tsx              # Metadatos, fuente y enlace "Saltar al contenido"
│   ├── page.tsx                # Composición de la home
│   ├── globals.css             # Tokens de marca (Tailwind v4 @theme) y animaciones
│   ├── robots.ts · sitemap.ts  # Rastreo e indexación
│   └── opengraph-image.tsx · icon.svg
├── components/                 # Una sección por componente + JsonLd
└── lib/
    ├── content.ts              # Única fuente de contenido (datos reales de 2S Consulting)
    ├── contact-validation.ts   # Saneado y validación (cliente y servidor)
    └── site.ts                 # URL pública y modo indexable
next.config.ts                  # Cabeceras de seguridad HTTP
```

**Principios del código:**
- **Server Components por defecto.** Solo cuatro componentes se ejecutan en el navegador: cabecera, pestañas, formulario y animación de aparición.
- **El contenido está separado de la presentación.** Todo el texto vive en `content.ts`, así que se puede conectar a un CMS sin tocar los componentes.
- **Navegación de una sola página sin `#` en la URL.** [`SmoothScroll.tsx`](src/components/SmoothScroll.tsx) intercepta los enlaces internos, desplaza la página con suavidad (o sin animación si el usuario lo prefiere) y lleva el foco a la sección. La URL se queda limpia. Los enlaces conservan `href="#seccion"`, así que siguen funcionando sin JavaScript.
- **Sin librerías innecesarias.** Las animaciones usan IntersectionObserver y CSS; no hay librerías de UI ni de animación.

## Puesta en marcha

Requisitos: **Node.js 20.9 o superior**.

```bash
npm install
npm run dev      # Desarrollo en http://localhost:3000
npm run build    # Build de producción
npm run start    # Sirve el build
npm run lint     # ESLint
```

| Variable | Descripción | Valor por defecto |
|---|---|---|
| `SITE_URL` | URL pública para el canonical, Open Graph y el sitemap | En Vercel, `VERCEL_PROJECT_PRODUCTION_URL`; en local, `http://localhost:3000` |
| `SITE_INDEXABLE` | Permite la indexación en buscadores | `false` |

**Demo en producción:** [2-s-consulting.vercel.app](https://2-s-consulting.vercel.app/)

**Despliegue:** importa el repositorio en [vercel.com/new](https://vercel.com/new). No necesita configuración adicional.

## Hoja de ruta

- [ ] **Backend del formulario:** una Server Action que vuelva a ejecutar `sanitizeContact` y `validateContact`, con rate limiting por IP, Cloudflare Turnstile y envío con Resend (clave guardada solo en el servidor). Hoy el formulario abre el cliente de correo y los datos no salen del navegador.
- [ ] **Recursos oficiales:** logos de clientes y fotos del equipo con `next/image`.
- [ ] **CSP con nonce** si se incorporan scripts de terceros o contenido editable.
- [ ] **HSTS `preload`** cuando el sitio tenga su propio dominio.
- [ ] **CI:** lint, type-check, `npm audit` y Lighthouse CI en cada pull request, más Dependabot.

## Autor

**Luis Ares**: desarrollo frontend, UI/UX y CRO

Gracias por dedicar tiempo a esta propuesta. Me encantaría comentarla con el equipo de 2S Consulting.

[www.luisaap.es](https://www.luisaap.es) · GitHub [@luisaap-dev](https://github.com/luisaap-dev)

---

<sub>Concepto de rediseño no oficial creado como propuesta. Las marcas, los textos y los testimonios pertenecen a 2S Consulting.</sub>
