"use client";

import { useState, type CSSProperties } from "react";
import { icons } from "@/components/sections/Dolores";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { cuerpo } from "@/content/cuerpo";
import { dolores } from "@/content/dolores";
import { site } from "@/content/site";
import { whatsappUrl, zonaMessage } from "@/lib/whatsapp";

export function MapaCuerpo() {
  const [selectedId, setSelectedId] = useState<string>(cuerpo.inicial);
  const selected = cuerpo.puntos.find((p) => p.id === selectedId) ?? cuerpo.puntos[0];
  const grupos = dolores.grupos.filter((g) => (selected.grupos as readonly string[]).includes(g.icon));

  return (
    <Section
      id="cuerpo"
      labelledBy="cuerpo-h"
      wrapClassName="flex flex-col gap-8 lg:grid lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-(--gutter)"
    >
      <div className="lg:col-span-6">
        <h2 id="cuerpo-h" data-reveal className="text-h2 leading-[1.1]">
          {cuerpo.heading}
        </h2>
        <p data-reveal style={{ "--i": 1 } as CSSProperties} className="mt-6 max-w-[46ch] text-lead leading-normal">
          {cuerpo.lead}
        </p>
      </div>

      <div
        data-reveal
        style={{ "--i": 2 } as CSSProperties}
        className="flex justify-center lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:items-center"
      >
        <div role="group" aria-label={cuerpo.groupLabel} className="relative aspect-1/2 h-80 sm:h-[440px] lg:h-full">
          <svg viewBox="0 0 200 400" aria-hidden="true" className="absolute inset-0 h-full w-full">
            <g className="fill-surface stroke-surface" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="100" cy="38" r="24" />
              <rect x="91" y="58" width="18" height="22" rx="6" />
              <path d="M66 80 Q100 72 134 80 Q148 84 146 102 L134 200 Q100 212 66 200 L54 102 Q52 84 66 80 Z" />
              <path d="M58 90 L44 150 L38 206" fill="none" strokeWidth="18" />
              <path d="M142 90 L156 150 L162 206" fill="none" strokeWidth="18" />
              <path d="M84 196 L80 300 L78 382" fill="none" strokeWidth="26" />
              <path d="M116 196 L120 300 L122 382" fill="none" strokeWidth="26" />
            </g>
          </svg>
          {cuerpo.puntos.map((p) => {
            const on = p.id === selected.id;
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={on}
                aria-label={p.label}
                onClick={() => setSelectedId(p.id)}
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
                className="group absolute flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
              >
                <span
                  aria-hidden="true"
                  className={`relative size-3.5 rounded-full border-2 border-accent transition-[background-color,scale] duration-200 ease-ui group-hover:scale-125 after:absolute after:inset-0 after:rounded-full after:bg-accent after:opacity-0 ${
                    on ? "scale-125 bg-accent motion-safe:after:animate-breathe" : "bg-bg"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute left-[calc(100%-4px)] rounded-sm bg-ink px-2 py-0.5 text-label whitespace-nowrap text-bg transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 ${
                    on ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {p.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div aria-live="polite" className="lg:col-span-6 lg:row-start-2">
        <div key={selected.id} className="rounded-lg bg-surface p-6 motion-safe:animate-swap sm:p-8 tall:p-10">
          <h3 className="text-h3 leading-tight">{selected.label}</h3>
          <ul className="mt-4 flex flex-col gap-4 tall:mt-6 tall:gap-6">
            {grupos.map((g) => {
              const Icon = icons[g.icon];
              return (
                <li key={g.icon} className="flex gap-4 tall:gap-5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-bg text-accent tall:size-12">
                    <Icon aria-hidden="true" className="size-5 tall:size-6" strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="text-body font-medium tall:text-card">{g.title}</p>
                    <p className="text-small leading-normal tall:text-body">{g.items}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <ButtonLink
            href={whatsappUrl(site.contact.whatsappNumber, zonaMessage(selected.frase))}
            external
            className="mt-6 w-full sm:w-auto tall:mt-8"
          >
            {cuerpo.action}
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
