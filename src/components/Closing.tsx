import { PHOTOS } from "@/lib/content";
import { MAIN_ACTION, SITE, instagramLink, waLink } from "@/lib/site";
import { Arrow, Pic, WaLink } from "./ui";

/* footer.closing: el cierre close-photo (fila 1) y el footer-visit (fila 2). */
export function Closing() {
  const ig = instagramLink();
  return (
    <footer className="footer closing footer--visit" id="contacto" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--photo">
          <div className="section-head--split">
            <div>
              <h2 id="close-h">Reservá tu primera consulta</h2>
              <p className="t-lead">
                Escribinos por WhatsApp: te contamos los horarios de la semana y confirmás el turno con
                una seña.
              </p>
            </div>
            <WaLink className="btn btn--primary" href={waLink()}>
              {MAIN_ACTION}
              <Arrow />
            </WaLink>
          </div>
          <div className="close__media">
            <Pic photo={PHOTOS.herbs} sizes="(max-width: 1023px) 100vw, 1280px" />
          </div>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-6 stack-4">
              <address className="footer__address">
                {SITE.street}, {SITE.district}
              </address>
              <p>
                <a className="link" href={SITE.mapUrl} target="_blank" rel="noopener">
                  Cómo llegar
                </a>
              </p>
            </div>
            <div className="span-6 start-7 stack-4">
              <h3>Horarios</h3>
              <dl className="hours">
                <dt>Lunes a sábados</dt>
                <dd>Rotativo, según el día</dd>
                <dt>Domingos</dt>
                <dd>Cerrado</dd>
              </dl>
            </div>
          </div>
          <div className="footer__legal">
            <span>
              © 2026 {SITE.name} La acupuntura es una terapia complementaria: no reemplaza la consulta ni el
              tratamiento médico.
            </span>
            {ig ? (
              <div className="socials">
                <a href={ig} target="_blank" rel="noopener">Instagram</a>
              </div>
            ) : null}
            <a className="credits" href="/creditos.html">Fotografías vía Wikimedia Commons</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
