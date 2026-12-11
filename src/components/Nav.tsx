import { PHOTOS } from "@/lib/content";
import { MAIN_ACTION, SITE, waLink } from "@/lib/site";
import { Pic, WaLink } from "./ui";

/* nav-split: tres palabras a la izquierda, el nombre al centro, la reserva a la derecha.
   "Servicios" abre un panel con tres tarjetas con foto. */
export function Nav() {
  return (
    <header className="nav nav--split">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Ir al contenido</a>
        <a className="nav__logo" href="#top">{SITE.name}</a>
        <nav className="nav__links" aria-label="Principal">
          <div className="nav__item">
            <a className="nav__link" href="#nosotros">Nosotros</a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#dolencias">Dolencias</a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#servicios">
              Servicios{" "}
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                <a className="menu-card span-4" href="#servicios">
                  <div className="panel">
                    <Pic className="frame__img" photo={PHOTOS.moxa} sizes="410px" eager />
                  </div>
                  <span className="t-card">Técnicas</span>
                  <span className="t-small muted">Agujas, moxa, ventosas y quiropraxia</span>
                </a>
                <a className="menu-card span-4" href="#sesion">
                  <div className="panel">
                    <Pic className="frame__img" photo={PHOTOS.room} sizes="410px" eager />
                  </div>
                  <span className="t-card">Tu primera sesión</span>
                  <span className="t-small muted">Cómo llegás, la sesión y cómo te vas</span>
                </a>
                <a className="menu-card span-4" href="#productos">
                  <div className="panel">
                    <Pic className="frame__img" photo={PHOTOS.dropper} sizes="410px" eager />
                  </div>
                  <span className="t-card">Productos</span>
                  <span className="t-small muted">Tinturas madre y suplementos</span>
                </a>
              </div>
            </div>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#productos">Productos</a>
          </div>
        </nav>
        <div className="nav__actions">
          <WaLink className="btn btn--primary" href={waLink()}>{MAIN_ACTION}</WaLink>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menú">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}
