import type { CSSProperties } from "react";
import { Activity, Bone, Brain, Droplets, HeartPulse, Moon, PersonStanding, Utensils, Venus, type LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { dolores } from "@/content/dolores";

export const icons: Record<(typeof dolores.grupos)[number]["icon"], LucideIcon> = {
  espalda: PersonStanding,
  articulaciones: Bone,
  cabeza: Brain,
  neurologicos: Activity,
  animo: Moon,
  digestion: Utensils,
  mujer: Venus,
  circulacion: HeartPulse,
  otros: Droplets,
};

export function Dolores() {
  return (
    <Section id="dolores" labelledBy="dolores-h" tone="surface" wrapClassName="flex flex-col">
      <h2 id="dolores-h" data-reveal className="text-h2 leading-[1.1]">
        {dolores.heading}
      </h2>
      <p data-reveal style={{ "--i": 1 } as CSSProperties} className="mt-6 max-w-[62ch] text-lead leading-normal">
        {dolores.lead}
      </p>
      <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 tall:mt-12 tall:gap-4">
        {dolores.grupos.map((g, i) => {
          const Icon = icons[g.icon];
          return (
            <li
              key={g.title}
              data-reveal
              style={{ "--i": 2 + i } as CSSProperties}
              className="group flex gap-4 rounded-md bg-bg p-4 tall:gap-5 tall:p-5"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface text-gold-ink transition-colors duration-200 ease-ui group-hover:bg-accent group-hover:text-accent-ink tall:size-12">
                <Icon aria-hidden="true" className="size-5 tall:size-6" strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="text-body font-medium tracking-normal tall:text-card">{g.title}</h3>
                <p className="text-small leading-normal">{g.items}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <p data-reveal style={{ "--i": 2 + dolores.grupos.length } as CSSProperties} className="mt-6 text-body">
        {dolores.note}
      </p>
    </Section>
  );
}
