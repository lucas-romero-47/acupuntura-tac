"use client";

import { useEffect, useRef } from "react";

export function Meridiano() {
  const rail = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const railEl = rail.current;
    const fillEl = fill.current;
    const main = railEl?.parentElement;
    if (!railEl || !fillEl || !main) return;
    const points = Array.from(document.querySelectorAll<HTMLElement>("[data-meridian-point]"));
    let ys: number[] = [];
    let frame = 0;

    const update = () => {
      frame = 0;
      const first = ys[0];
      const last = ys[ys.length - 1];
      if (ys.length < 2 || last <= first) return;
      const cursor = window.scrollY + window.innerHeight / 2;
      const progress = Math.min(Math.max((cursor - first) / (last - first), 0), 1);
      fillEl.style.transform = `scaleY(${progress})`;
      points.forEach((p, i) => p.classList.toggle("is-on", cursor >= ys[i]));
    };

    const measure = () => {
      const mainTop = main.getBoundingClientRect().top + window.scrollY;
      ys = points.map((p) => {
        const r = p.getBoundingClientRect();
        return r.top + r.height / 2 + window.scrollY;
      });
      if (ys.length >= 2) {
        railEl.style.top = `${ys[0] - mainTop}px`;
        railEl.style.height = `${ys[ys.length - 1] - ys[0]}px`;
      }
      update();
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const ro = new ResizeObserver(measure);
    ro.observe(main);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      ref={rail}
      aria-hidden="true"
      className="pointer-events-none absolute left-(--meridian-x) z-[1] hidden w-px -translate-x-1/2 bg-hairline lg:block"
    >
      <div
        ref={fill}
        style={{ transform: "scaleY(0)" }}
        className="h-full w-full origin-top bg-accent motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-linear"
      />
    </div>
  );
}
