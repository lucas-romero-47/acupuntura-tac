import type { CSSProperties } from "react";
import { Carousel } from "@/components/ui/Carousel";
import { Section } from "@/components/ui/Section";
import { fotosSesion } from "@/content/fotos";
import { servicios } from "@/content/servicios";

export function Servicios() {
  return (
    <Section
      id="servicios"
      labelledBy="servicios-h"
      wrapClassName="flex flex-col gap-8 md:grid md:grid-cols-12 md:gap-x-(--gutter)"
    >
      <div className="md:col-span-6 lg:col-span-5">
        <h2 id="servicios-h" data-reveal className="text-h2 leading-[1.1]">
          {servicios.heading}
        </h2>
        <p data-reveal style={{ "--i": 1 } as CSSProperties} className="mt-6 max-w-[52ch] text-lead leading-normal">
          {servicios.lead}
        </p>
        <ul data-reveal style={{ "--i": 2 } as CSSProperties} className="mt-8">
          {servicios.tecnicas.map((t) => (
            <li key={t.title} className="border-b border-hairline py-3">
              <h3 className="text-body font-medium tracking-normal">{t.title}</h3>
              <p className="text-body">{t.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <Carousel
        fotos={fotosSesion}
        label="Fotos de una sesión"
        sizes="(max-width: 1023px) 100vw, 640px"
        className="aspect-[3/4] md:col-span-6 md:col-start-7 md:aspect-auto md:h-full"
      />
    </Section>
  );
}
