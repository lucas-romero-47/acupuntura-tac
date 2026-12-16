"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Testimonio } from "@/content/testimonios";

type TestimoniosListaProps = {
  items: readonly Testimonio[];
};

const POR_PAGINA_MOVIL = 2;
const POR_PAGINA = 6;

export function TestimoniosLista({ items }: TestimoniosListaProps) {
  const track = useRef<HTMLUListElement>(null);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(1);

  const relleno = (POR_PAGINA - (items.length % POR_PAGINA)) % POR_PAGINA;
  const rellenoMovil = (POR_PAGINA_MOVIL - (items.length % POR_PAGINA_MOVIL)) % POR_PAGINA_MOVIL;

  const step = (el: HTMLElement) => el.clientWidth + (parseFloat(getComputedStyle(el).columnGap) || 0);

  const measure = () => {
    const el = track.current;
    if (!el || el.clientWidth === 0) return;
    const s = step(el);
    setTotal(Math.max(1, Math.round((el.scrollWidth - el.clientWidth) / s) + 1));
    setPage(Math.round(el.scrollLeft / s));
  };

  const onResize = useEffectEvent(measure);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(() => onResize());
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const goTo = (p: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: p * step(el) });
    setPage(p);
  };

  return (
    <div role="region" aria-roledescription="carrusel" aria-label="Testimonios" className="relative flex flex-col gap-4">
      <ul
        ref={track}
        onScroll={measure}
        className="grid snap-x snap-mandatory auto-cols-[100%] grid-flow-col grid-rows-2 gap-(--g) overflow-x-auto [--g:--spacing(3)] [scrollbar-width:none] md:auto-cols-[calc((100%-2*var(--g))/3)] lg:[--g:--spacing(6)] motion-safe:scroll-smooth"
      >
        {items.map((t, i) => (
          <li
            key={i}
            className={`${i % POR_PAGINA === 0 ? "snap-start" : i % POR_PAGINA_MOVIL === 0 ? "snap-start md:snap-align-none" : ""} flex flex-col justify-between gap-6 rounded-md bg-bg p-6 lg:p-8`}
          >
            <blockquote className="text-card leading-normal">
              <p>“{t.quote}”</p>
            </blockquote>
            <p className="text-small">
              <span className="block font-medium text-ink">{t.author}</span>
              <span className="text-muted">{t.detail}</span>
            </p>
          </li>
        ))}
        {Array.from({ length: relleno }, (_, i) => (
          <li key={`relleno-${i}`} aria-hidden="true" className={i < rellenoMovil ? "" : "hidden md:block"} />
        ))}
      </ul>

      {items.length > POR_PAGINA_MOVIL && (
        <div className="flex items-center justify-end gap-3 lg:absolute lg:right-0 lg:bottom-full lg:mb-12">
          <p aria-live="polite" className="text-small text-muted">
            <span className="sr-only">Página </span>
            {page + 1} / {total}
          </p>
          <button
            type="button"
            aria-label="Testimonios anteriores"
            disabled={page === 0}
            onClick={() => goTo(page - 1)}
            className="flex size-11 items-center justify-center rounded-full border border-hairline bg-bg text-ink transition-colors hover:border-ink disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Más testimonios"
            disabled={page >= total - 1}
            onClick={() => goTo(page + 1)}
            className="flex size-11 items-center justify-center rounded-full border border-hairline bg-bg text-ink transition-colors hover:border-ink disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      )}
    </div>
  );
}
