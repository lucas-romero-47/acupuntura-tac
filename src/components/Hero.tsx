import { PHOTOS } from "@/lib/content";
import { MAIN_ACTION, waLink } from "@/lib/site";
import { Arrow, Pic, WaLink } from "./ui";

/* Hero dealt: split. El texto en 5 columnas, la foto en 6 desde la 7, una tarjeta flotante. */
export function Hero() {
  return (
    <section className="hero hero--split" data-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text grid hero__grid">
          <div className="hero__text span-5">
            <h1 id="hero-h">Acupuntura para el dolor en Ramos Mejía</h1>
            <p className="hero__lead">
              Sesiones personales de una hora en una casa de la calle Buchardo. Combinamos agujas,
              moxa, ventosas y quiropraxia hasta que el dolor baja. Atendemos desde los 12 años.
            </p>
            <div className="btn-row">
              <WaLink className="btn btn--primary" href={waLink()}>
                {MAIN_ACTION}
                <Arrow />
              </WaLink>
              <a className="btn btn--secondary" href="#dolencias">Ver qué tratamos</a>
            </div>
          </div>
          <div className="hero__media span-6 start-7">
            <Pic photo={PHOTOS.hero} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 100vw, 628px" eager style={{ ["--ly-pos" as string]: "50% 40%" }} />
            <div className="ly-float">
              <div className="ly-float__row">
                <span>Primera consulta</span>
                <span>1 h 30 min</span>
              </div>
              <div className="ly-float__title">Lunes a sábados, con ficha de salud</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
