import type { Metadata, Viewport } from "next";
import { Libre_Franklin } from "next/font/google";
import "./globals.css";

// Libre Franklin es la tipografía que ya usa la web actual de 2S Consulting.
const franklin = Libre_Franklin({
  variable: "--font-franklin",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "2S Consulting | Consultoría de innovación estratégica en Huesca, Zaragoza y Lleida",
  description:
    "Desde 2005 ayudamos a empresas a crecer con innovación estratégica, transformación digital y marketing creativo 360º. Metodología propia Creactive Thinking. Sedes en Binéfar y Walqa (Huesca).",
  openGraph: {
    title: "2S Consulting · Tenemos la clave para que tu empresa crezca",
    description:
      "Innovación estratégica, transformación digital y marketing creativo para empresas desde 2005.",
    locale: "es_ES",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0f0e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={franklin.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
