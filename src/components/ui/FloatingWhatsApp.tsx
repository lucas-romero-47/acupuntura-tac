"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { floatingAction, primaryAction, site, whatsappMessages } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScreen = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) onScreen.add(e.target);
          else onScreen.delete(e.target);
        }
        setVisible(onScreen.size === 0);
      },
      { rootMargin: "-2px 0px" },
    );
    for (const id of ["inicio", "contacto"]) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  return (
    <a
      href={whatsappUrl(site.contact.whatsappNumber, whatsappMessages.turno)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={primaryAction}
      className={`fixed right-(--gut) bottom-[calc(16px+env(safe-area-inset-bottom))] z-[5] flex h-14 min-w-14 items-center justify-center gap-2 rounded-full bg-accent px-4 text-body font-medium text-accent-ink shadow-lg transition-[opacity,translate,visibility,background-color] duration-300 ease-ui before:absolute before:inset-0 before:-z-10 before:rounded-full before:bg-accent hover:bg-accent-hover motion-safe:before:animate-pulse-soft sm:px-5 ${
        visible ? "visible translate-y-0 opacity-100" : "invisible translate-y-4 opacity-0"
      }`}
    >
      <MessageCircle aria-hidden="true" className="size-6" strokeWidth={1.75} />
      <span className="hidden sm:inline">{floatingAction}</span>
    </a>
  );
}
