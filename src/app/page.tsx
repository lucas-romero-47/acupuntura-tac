import { AcercaDeMi } from "@/components/sections/AcercaDeMi";
import { Cursos } from "@/components/sections/Cursos";
import { Dolores } from "@/components/sections/Dolores";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { MapaCuerpo } from "@/components/sections/MapaCuerpo";
import { MomentLoader } from "@/components/sections/MomentLoader";
import { Preguntas } from "@/components/sections/Preguntas";
import { Servicios } from "@/components/sections/Servicios";
import { Testimonios } from "@/components/sections/Testimonios";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { Meridiano } from "@/components/ui/Meridiano";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { businessJsonLd, faqJsonLd, serializeJsonLd } from "@/lib/jsonLd";

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(businessJsonLd()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd()) }} />
      <Header />
      <main id="top" className="relative">
        <Hero />
        <AcercaDeMi />
        <Servicios />
        <Dolores />
        <MapaCuerpo />
        <Testimonios />
        <Cursos />
        <Preguntas />
        <Meridiano />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MomentLoader />
      <RevealObserver />
    </>
  );
}
