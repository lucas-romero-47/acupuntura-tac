"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Foto } from "@/content/fotos";

type CarouselProps = {
  fotos: Foto[];
  label: string;
  sizes: string;
  className?: string;
};

const AUTOPLAY_MS = 5000;

export function Carousel({ fotos, label, sizes, className = "" }: CarouselProps) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = fotos.length;

  useEffect(() => {
    if (paused || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => {
      const el = track.current;
      if (!el) return;
      const next = (index + 1) % total;
      el.scrollTo({ left: next * el.clientWidth });
      setIndex(next);
    }, AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [index, paused, total]);

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = (i + total) % total;
    el.scrollTo({ left: next * el.clientWidth });
    setIndex(next);
  };

  const onScroll = () => {
    const el = track.current;
    if (!el || el.clientWidth === 0) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <div
      role="region"
      aria-roledescription="carrusel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
      className={`relative overflow-hidden rounded-lg ${className}`}
    >
      <div
        ref={track}
        onScroll={onScroll}
        className="flex h-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] motion-safe:scroll-smooth"
      >
        {fotos.map((f, i) => (
          <div
            key={f.src}
            role="group"
            aria-roledescription="foto"
            aria-label={`${i + 1} de ${total}`}
            className="relative h-full w-full shrink-0 snap-start"
          >
            <Image src={f.src} alt={f.alt} fill sizes={sizes} className="object-cover" data-source="client" />
          </div>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
        <button
          type="button"
          aria-label="Foto anterior"
          onClick={() => goTo(index - 1)}
          className="flex size-11 items-center justify-center rounded-full bg-bg/90 text-ink transition-colors hover:bg-bg"
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
        </button>
        <div className="flex rounded-full bg-ink/45 px-1">
          {fotos.map((f, i) => (
            <button
              key={f.src}
              type="button"
              aria-label={`Ver foto ${i + 1}`}
              aria-current={i === index}
              onClick={() => goTo(i)}
              className="flex size-6 items-center justify-center"
            >
              <span className={`size-2 rounded-full ${i === index ? "bg-bg" : "bg-bg/50"}`} />
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label="Foto siguiente"
          onClick={() => goTo(index + 1)}
          className="flex size-11 items-center justify-center rounded-full bg-bg/90 text-ink transition-colors hover:bg-bg"
        >
          <ChevronRight aria-hidden="true" className="size-5" />
        </button>
      </div>
    </div>
  );
}
