import type { Photo } from "@/lib/content";

/** La flecha dibujada del kit: último hijo del botón principal. */
export function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

type PicProps = {
  photo: Photo;
  sizes: string;
  className?: string;
  eager?: boolean;
  style?: React.CSSProperties;
  hidden?: boolean;
};

/** Una fotografía con su srcset; todas son reemplazos provisorios (data-source="stand-in"). */
export function Pic({ photo, sizes, className, eager, style, hidden }: PicProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      style={style}
      hidden={hidden}
      data-source="stand-in"
      data-subject={photo.subject}
    />
  );
}

/** Enlace externo a WhatsApp. */
export function WaLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener">
      {children}
    </a>
  );
}
