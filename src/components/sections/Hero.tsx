import type { CSSProperties } from "react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { wrapClass } from "@/components/ui/Section";
import { hero } from "@/content/hero";
import { primaryAction, site, whatsappMessages } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section
      id="inicio"
      data-enter
      aria-labelledby="hero-h"
      className="hero relative flex flex-col bg-bg pt-[calc(var(--nav)+var(--hgap))] pb-(--hpadb) md:min-h-svh"
    >
      <div className={`${wrapClass} flex flex-1 flex-col`}>
        <div className="hero-text hero-split flex flex-col gap-8 md:grid md:flex-1 md:grid-cols-12 md:gap-x-(--gutter)">
          <div className="hero-copy md:col-span-6 md:self-center lg:col-span-5">
            <h1 id="hero-h" className="text-h1 leading-[1.02] tracking-[-0.035em]">
              {hero.heading}
            </h1>
            <p data-enter-item style={{ "--i": 0 } as CSSProperties} className="mt-6 max-w-[42ch] text-lead leading-normal text-ink">
              {hero.lead}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
              <span data-enter-item style={{ "--i": 1 } as CSSProperties} className="block">
                <ButtonLink href={whatsappUrl(site.contact.whatsappNumber, whatsappMessages.turno)} external className="w-full sm:w-auto">
                  {primaryAction}
                </ButtonLink>
              </span>
              <span data-enter-item style={{ "--i": 2 } as CSSProperties} className="block">
                <a href={hero.secondaryAction.href} className="link-draw inline-block pt-4.5 text-body">
                  {hero.secondaryAction.label}
                </a>
              </span>
            </div>
          </div>

          <div
            data-enter-media
            className="hero-visual relative aspect-[4/3] overflow-hidden rounded-lg md:col-span-6 md:col-start-7 md:aspect-auto"
          >
            <Image
              src="/brand/isologotipo-icono-claro.svg"
              alt=""
              fill
              preload
              fetchPriority="high"
              className="object-contain p-6 lg:p-12"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
