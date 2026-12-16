import type { CSSProperties } from "react";
import Image from "next/image";
import { Section, splitPhotoSizes } from "@/components/ui/Section";
import { acerca } from "@/content/acerca";
import { fotos } from "@/content/fotos";

export function AcercaDeMi() {
  return (
    <Section
      id="acerca"
      labelledBy="acerca-h"
      wrapClassName="flex flex-col gap-8 md:grid md:grid-cols-12 md:gap-x-(--gutter)"
    >
      <div className="md:col-span-6 lg:col-span-5">
        <h2 id="acerca-h" data-reveal className="text-h2 leading-[1.1]">
          {acerca.heading}
        </h2>
        <div data-reveal style={{ "--i": 1 } as CSSProperties} className="mt-8 flex flex-col gap-4 lg:mt-12">
          {acerca.paragraphs.map((p) => (
            <p key={p} className="max-w-[62ch] text-lead leading-normal">
              {p}
            </p>
          ))}
        </div>
      </div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg md:col-span-6 md:col-start-7 md:aspect-auto md:h-full">
        <Image
          src={fotos.mariano.src}
          alt={fotos.mariano.alt}
          fill
          sizes={splitPhotoSizes}
          className="object-cover object-[50%_25%]"
          data-source="client"
          data-subject="Mariano Pineda"
        />
      </div>
    </Section>
  );
}
