# 2S Consulting · Concepto de rediseño de la Home

Concepto no oficial de rediseño de https://www.2sconsulting.es/ creado como propuesta por Luis Ares.

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · lucide-react

## Arrancar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producción
```

## Desplegar en Vercel

```bash
npx vercel       # o importa el repositorio en vercel.com/new (sin configuración extra)
```

## Estructura

- `src/lib/content.ts`: todo el contenido real (servicios, testimonios, sedes, contacto).
- `src/components/`: una sección por componente (Header, Hero, Paths, Method, Solutions, Testimonials, Team, Contact, Footer, MobileCTA).
- `src/app/globals.css`: paleta corporativa modernizada (turquesa #2ed3ae + negro) y animaciones.

## Pendiente para producción

- Sustituir los nombres de clientes por sus logos oficiales y las iniciales del equipo por fotos (`next/image`).
- Conectar el formulario a un backend (Server Action + Resend u otro) con anti-spam invisible; ahora abre el cliente de correo.
