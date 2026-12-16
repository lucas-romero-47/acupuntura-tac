import type { CSSProperties } from "react";
import { Section } from "@/components/ui/Section";
import { TestimoniosLista } from "@/components/sections/TestimoniosLista";
import { testimonios } from "@/content/testimonios";

export function Testimonios() {
  return (
    <Section
      id="testimonios"
      labelledBy="testimonios-h"
      tone="surface"
      className="xl:h-auto! xl:min-h-svh!"
      wrapClassName="flex flex-col"
    >
      <h2 id="testimonios-h" data-reveal className="text-h2 leading-[1.1]">
        {testimonios.heading}
      </h2>
      <p data-reveal style={{ "--i": 1 } as CSSProperties} className="mt-6 max-w-[46ch] text-lead leading-normal">
        {testimonios.lead}
      </p>
      <div data-reveal style={{ "--i": 2 } as CSSProperties} className="mt-8 lg:mt-12">
        <TestimoniosLista items={testimonios.items} />
      </div>
    </Section>
  );
}
