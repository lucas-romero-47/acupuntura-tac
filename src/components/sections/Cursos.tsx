import type { CSSProperties } from "react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section, splitPhotoSizes } from "@/components/ui/Section";
import { cursos } from "@/content/cursos";
import { fotos } from "@/content/fotos";
import { site, whatsappMessages } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

export function Cursos() {
  return (
    <Section
      id="cursos"
      labelledBy="cursos-h"
      wrapClassName="flex flex-col gap-8 lg:grid lg:grid-cols-12 lg:gap-x-(--gutter)"
    >
      <div className="lg:col-span-5">
        <h2 id="cursos-h" data-reveal className="text-h2 leading-[1.1]">
          {cursos.heading}
        </h2>
        <p data-reveal style={{ "--i": 1 } as CSSProperties} className="mt-6 max-w-[46ch] text-lead leading-normal">
          {cursos.lead}
        </p>
        <ul data-reveal style={{ "--i": 2 } as CSSProperties} className="mt-8">
          {cursos.items.map((c, i) => (
            <li key={i} className="border-b border-hairline py-4">
              <p className="text-card leading-snug">{c.title}</p>
            </li>
          ))}
        </ul>
        <div data-reveal style={{ "--i": 3 } as CSSProperties} className="mt-8">
          <ButtonLink
            href={whatsappUrl(site.contact.whatsappNumber, whatsappMessages.cursos)}
            external
            className="w-full sm:w-auto"
          >
            {cursos.action}
          </ButtonLink>
        </div>
      </div>
      <figure
        data-moment="picture-develops"
        className="develop relative m-0 aspect-[4/3] overflow-hidden rounded-lg lg:col-span-6 lg:col-start-7 lg:aspect-auto lg:h-full"
      >
        <Image
          src={fotos.taller.src}
          alt={fotos.taller.alt}
          width={fotos.taller.width}
          height={fotos.taller.height}
          sizes={splitPhotoSizes}
          className="absolute inset-0 h-full w-full object-cover"
          data-source="client"
          data-subject="taller"
        />
      </figure>
    </Section>
  );
}
