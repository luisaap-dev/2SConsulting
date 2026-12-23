import { ClientMarquee } from "@/components/ClientMarquee";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Method } from "@/components/Method";
import { MobileCTA } from "@/components/MobileCTA";
import { Paths } from "@/components/Paths";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Solutions } from "@/components/Solutions";
import { Team } from "@/components/Team";
import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido">
        <Hero />
        <ClientMarquee />
        <Paths />
        <Method />
        <Solutions />
        <Testimonials />
        <Team />
        <Contact />
      </main>
      <Footer />
      <MobileCTA />
      <JsonLd />
      <SmoothScroll />
    </>
  );
}
