import Image from "next/image";
import { site } from "@/content/site";

type LogoProps = {
  tone?: "light" | "dark";
  className?: string;
  loading?: "lazy" | "eager";
};

export function Logo({ tone = "light", className = "", loading }: LogoProps) {
  const file = tone === "dark" ? "isologotipo-horizontal-oscuro" : "isologotipo-horizontal-claro";
  if (tone === "dark") {
    return (
      <Image
        src={`/brand/${file}.svg`}
        alt={site.name}
        width={4636}
        height={1644}
        loading={loading}
        className={`h-16 w-auto sm:h-20 ${className}`}
      />
    );
  }
  return (
    <>
      <Image
        src="/brand/isotipo-claro.svg"
        alt={site.name}
        width={730}
        height={1237}
        loading={loading}
        className={`h-11 w-auto sm:hidden ${className}`}
      />
      <Image
        src={`/brand/${file}.svg`}
        alt={site.name}
        width={4636}
        height={1644}
        loading={loading}
        className={`hidden h-14 w-auto sm:block ${className}`}
      />
    </>
  );
}
