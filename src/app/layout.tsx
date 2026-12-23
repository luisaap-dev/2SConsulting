import type { Metadata, Viewport } from "next";
import { Libre_Franklin } from "next/font/google";
import { isIndexable, siteUrl } from "@/lib/site";
import "./globals.css";

// Libre Franklin es la tipografía que ya usa la web actual de 2S Consulting.
// next/font la autoaloja (sin peticiones a Google) y ajusta la fuente de reserva para evitar CLS.
const franklin = Libre_Franklin({
  variable: "--font-franklin",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const title = "2S Consulting | Consultoría de innovación estratégica en Huesca, Zaragoza y Lleida";
const description =
  "Desde 2005 ayudamos a empresas a crecer con innovación estratégica, transformación digital y marketing creativo 360º. Metodología propia Creactive Thinking. Sedes en Binéfar y Walqa (Huesca).";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "2S Consulting",
  authors: [{ name: "Luis Ares", url: "https://www.luisaap.es" }],
  alternates: { canonical: "/" },
  // Concepto no oficial: no indexable salvo SITE_INDEXABLE=true (ver README)
  robots: isIndexable
    ? { index: true, follow: true }
    : { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "/",
    siteName: "2S Consulting",
    title: "2S Consulting · Tenemos la clave para que tu empresa crezca",
    description:
      "Innovación estratégica, transformación digital y marketing creativo para empresas desde 2005.",
  },
  twitter: {
    card: "summary_large_image",
    title: "2S Consulting · Tenemos la clave para que tu empresa crezca",
    description:
      "Innovación estratégica, transformación digital y marketing creativo para empresas desde 2005.",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0a0f0e",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={franklin.variable}>
      <body className="font-sans">
        {/* Sin JavaScript, el contenido con animación de entrada debe verse igualmente */}
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-mint-400 focus:px-5 focus:py-3 focus:font-semibold focus:text-ink-950"
        >
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
