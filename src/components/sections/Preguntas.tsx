import type { CSSProperties } from "react";
import { Plus } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { faq } from "@/content/faq";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

export function Preguntas() {
  return (
    <Section
      id="preguntas"
      labelledBy="preguntas-h"
      tone="surface"
      wrapClassName="flex flex-col gap-8 lg:grid lg:grid-cols-12 lg:content-start lg:gap-x-(--gutter)"
    >
      <div className="lg:col-span-5">
        <h2 id="preguntas-h" data-reveal className="text-h2 leading-[1.1]">
          {faq.heading}
        </h2>
        <p data-reveal style={{ "--i": 1 } as CSSProperties} className="mt-6 max-w-[46ch] text-lead leading-normal">
          {faq.lead}
        </p>
        <div data-reveal style={{ "--i": 2 } as CSSProperties} className="mt-8 hidden lg:block">
          <ButtonLink href={whatsappUrl(site.contact.whatsappNumber, faq.mensaje)} external>
            {faq.action}
          </ButtonLink>
        </div>
      </div>
      <div className="border-t border-hairline lg:col-span-7">
        {faq.items.map((item, i) => (
          <details
            key={item.q}
            name="faq"
            data-reveal
            style={{ "--i": 2 + i } as CSSProperties}
            className="group border-b border-hairline"
          >
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-card leading-snug xl:min-h-[clamp(3.5rem,8svh,4.5rem)] [&::-webkit-details-marker]:hidden">
              {item.q}
              <Plus
                aria-hidden="true"
                className="size-5 shrink-0 text-gold-ink transition-transform duration-300 ease-ui group-open:rotate-45"
                strokeWidth={1.75}
              />
            </summary>
            <p className="max-w-[60ch] pb-5 text-body leading-normal text-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
