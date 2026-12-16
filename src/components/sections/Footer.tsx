import { AsistenteTurno } from "@/components/sections/AsistenteTurno";
import { Logo } from "@/components/ui/Logo";
import { wrapClass } from "@/components/ui/Section";
import { cierre } from "@/content/cierre";
import { navItems, site, whatsappMessages } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await currentYear();

  return (
    <footer
      id="contacto"
      aria-labelledby="cierre-h"
      className="closing flex flex-col bg-inv-bg pt-(--padt) pb-8 text-inv-ink sm:min-h-svh"
    >
      <div
        className={`${wrapClass} flex flex-1 flex-col justify-between gap-12`}
      >
        <div className="grid grid-cols-1 content-start gap-8 lg:grid-cols-12 lg:gap-x-(--gutter)">
          <div className="lg:col-span-6">
            <h2 id="cierre-h" className="text-h2 leading-[1.1]">
              {cierre.heading}
            </h2>
            <p className="mt-6 max-w-[46ch] text-lead leading-normal">{cierre.line}</p>
            <AsistenteTurno />
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg sm:aspect-[2/1] lg:col-span-6 lg:col-start-7">
            <iframe
              src={site.mapEmbedUrl}
              title={`Mapa: ${site.address.street}, ${site.address.locality}`}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        </div>

        <div className="flex flex-col justify-end gap-10">
          <div className="grid grid-cols-1 gap-8 border-t border-inv-hairline pt-8 sm:grid-cols-12 sm:gap-x-(--gutter)">
            <div className="sm:col-span-6 lg:col-span-4">
              <Logo tone="dark" />
            </div>
            <div className="sm:col-span-6 lg:col-span-3">
              <p className="text-small text-inv-muted">Dirección</p>
              <p className="mt-1">
                <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="link-bare inline-block pt-4 text-body">
                  {site.address.street}, {site.address.locality}
                </a>
              </p>
              <p className="text-body">{site.hours}</p>
            </div>
            <div className="sm:col-span-6 lg:col-span-2">
              <p className="text-small text-inv-muted">Contacto</p>
              <ul className="mt-1">
                <li>
                  <a href={whatsappUrl(site.contact.whatsappNumber, whatsappMessages.turno)} target="_blank" rel="noopener noreferrer" className="link-bare inline-block pt-4 text-body">
                    WhatsApp
                  </a>
                </li>
                {site.contact.instagramUrl && (
                  <li>
                    <a href={site.contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="link-bare inline-block pt-4 text-body">
                      Instagram
                    </a>
                  </li>
                )}
              </ul>
            </div>
            <nav aria-label="Secciones del sitio" className="sm:col-span-6 lg:col-span-3">
              <p className="text-small text-inv-muted">Secciones</p>
              <ul className="mt-1 grid grid-cols-2 gap-x-6">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="link-bare inline-block pt-4 text-body">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="flex flex-col gap-2 text-small text-inv-muted sm:flex-row sm:items-start sm:justify-between">
            <p>
              © {year} {site.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
