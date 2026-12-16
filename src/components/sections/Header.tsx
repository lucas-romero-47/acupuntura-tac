"use client";

import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Logo } from "@/components/ui/Logo";
import { wrapClass } from "@/components/ui/Section";
import { navItems, primaryAction, site, whatsappMessages } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

const turnoUrl = whatsappUrl(site.contact.whatsappNumber, whatsappMessages.turno);

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="nav nav--split fixed inset-x-0 top-0 z-10 h-(--nav) border-b border-hairline bg-bg">
      <div className={`${wrapClass} relative grid h-full grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]`}>
        <a
          href="#top"
          className="skip-link absolute top-2 left-0 z-20 -translate-y-[200%] rounded-btn bg-accent px-4 py-2 text-accent-ink focus:translate-y-0"
        >
          Saltar al contenido
        </a>

        <nav aria-label="Secciones" className="hidden lg:block">
          <ul className="flex gap-6">
            {navItems
              .filter((item) => item.desktop)
              .map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="link-bare py-3 text-body text-ink/80 hover:text-ink">
                    {item.label}
                  </a>
                </li>
              ))}
          </ul>
        </nav>

        <a href="#inicio" className="flex min-h-11 items-center justify-self-start lg:justify-self-center" aria-label={`${site.name}, inicio`}>
          <Logo loading="eager" />
        </a>

        <div className="hidden justify-self-end lg:block">
          <ButtonLink href={turnoUrl} external>
            {primaryAction}
          </ButtonLink>
        </div>

        <button
          type="button"
          className="justify-self-end rounded-btn px-3 py-2.5 text-body font-medium text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Cerrar" : "Menú"}
        </button>
      </div>

      <div
        id="menu-movil"
        hidden={!open}
        className="fixed inset-x-0 top-(--nav) bottom-0 overflow-y-auto bg-bg lg:hidden"
      >
        <nav aria-label="Menú" className={`${wrapClass} flex min-h-full flex-col gap-8 py-8`}>
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.id} className="border-b border-hairline">
                <a
                  href={`#${item.id}`}
                  className="block py-4 font-display text-h3 text-ink"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <ButtonLink href={turnoUrl} external className="w-full">
            {primaryAction}
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
