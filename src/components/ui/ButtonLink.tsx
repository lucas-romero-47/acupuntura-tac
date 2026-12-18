import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  tone?: "light" | "dark";
  external?: boolean;
  className?: string;
};

const base =
  "inline-flex min-h-11 items-center justify-center rounded-btn px-5 py-2 text-center text-body font-medium transition-[background-color,border-color,transform] duration-[120ms] ease-ui hover:-translate-y-px hover:duration-150 active:translate-y-px active:scale-[.985] active:duration-[90ms]";

const tones = {
  light: "bg-accent text-accent-ink hover:bg-accent-hover",
  dark: "bg-gold text-ink hover:bg-gold-hover",
} as const;

export function ButtonLink({
  href,
  children,
  tone = "light",
  external = false,
  className = "",
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`${base} ${tones[tone]} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
