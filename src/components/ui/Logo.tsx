import Image from "next/image";
import { site } from "@/content/site";

type LogoProps = {
  tone?: "light" | "dark";
  className?: string;
  loading?: "lazy" | "eager";
};

export function Logo({ tone = "light", className = "", loading }: LogoProps) {
  const file = tone === "dark" ? "isologotipo-horizontal-oscuro" : "isologotipo-horizontal-claro";
  return (
    <Image
      src={`/brand/${file}.svg`}
      alt={site.name}
      width={1414}
      height={318}
      loading={loading}
      className={`h-9 w-auto sm:h-10 ${className}`}
    />
  );
}
