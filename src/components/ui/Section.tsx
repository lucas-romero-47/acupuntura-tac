import type { ReactNode } from "react";

export const wrapClass = "wrap mx-auto w-[calc(100%-2*var(--gut))] max-w-(--container)";

export const splitPhotoSizes = "(max-width: 1023px) max(100vw, 200vh), 1100px";

type SectionProps = {
  id: string;
  labelledBy: string;
  tone?: "base" | "surface";
  className?: string;
  wrapClassName?: string;
  children: ReactNode;
};

export function Section({
  id,
  labelledBy,
  tone = "base",
  className = "",
  wrapClassName = "",
  children,
}: SectionProps) {
  const ground = tone === "surface" ? "bg-surface" : "bg-bg";
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`section relative flex flex-col pt-(--padt) pb-(--padb) sm:min-h-svh xl:h-svh xl:min-h-0 ${ground} ${className}`}
    >
      <span
        aria-hidden="true"
        data-meridian-point
        className="pointer-events-none absolute top-[calc(var(--padt)+var(--t-h2)*0.55)] left-(--meridian-x) z-[2] hidden size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-hairline bg-bg transition-colors duration-500 after:absolute after:inset-0 after:rounded-full after:bg-accent after:opacity-0 lg:block [&.is-on]:border-accent [&.is-on]:bg-accent motion-safe:[&.is-on]:after:animate-breathe"
      />
      <div className={`${wrapClass} flex-1 ${wrapClassName}`}>{children}</div>
    </section>
  );
}
