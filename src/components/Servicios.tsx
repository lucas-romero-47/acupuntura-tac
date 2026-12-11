import { PHOTOS, SERVICES, STEPS } from "@/lib/content";
import { waLink } from "@/lib/site";
import { Pic, WaLink } from "./ui";

/* Servicios: las técnicas en dos columnas de filas y una foto ancha de la moxa debajo. */
export function Servicios() {
  const half = Math.ceil(SERVICES.length / 2);
  const cols = [SERVICES.slice(0, half), SERVICES.slice(half)];
  return (
    <section className="section" id="servicios" style={{ ["--hm" as string]: 2 }} aria-labelledby="servicios-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="servicios-h">Técnicas de cada sesión</h2>
          <p>
            Se combinan según tu dolor y cómo llegás ese día.{" "}
            <WaLink className="link" href={waLink("Hola, quiero saber qué técnicas me convienen.")}>
              Consultar por WhatsApp
            </WaLink>
          </p>
        </div>
        <div className="grid">
          {cols.map((col, i) => (
            <ul key={i} className={i === 0 ? "rows span-6" : "rows span-6 start-7"}>
              {col.map((s) => (
                <li key={s.name}>
                  <span className="rows__name">{s.name}</span>
                  <p>{s.text}</p>
                </li>
              ))}
            </ul>
          ))}
        </div>
        <div className="frame frame--photo band fill">
          <Pic className="frame__img" photo={PHOTOS.moxa} sizes="(max-width: 639px) 200vw, (max-width: 1023px) 100vw, 1280px" style={{ ["--ly-pos" as string]: "50% 50%" }} />
        </div>
      </div>
    </section>
  );
}

/* Tu primera sesión: el momento pinned-chapters (dos pantallas). Los tres pasos se abren de a uno
   a la izquierda y la foto de la derecha cambia con cada paso. */
export function Sesion() {
  return (
    <section className="section" id="sesion" style={{ ["--h" as string]: 2, ["--hm" as string]: 2 }} data-moment="pinned-chapters" aria-labelledby="sesion-h">
      <div className="wrap mo-pc__grid">
        <div className="mo-pc__text">
          <h2 id="sesion-h">Tu primera sesión, paso a paso</h2>
          <ol className="mo-pc__steps">
            {STEPS.map((s) => (
              <li key={s.title} className="mo-pc__step">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <figure className="mo-pc__visual">
                  <Pic photo={s.photo} sizes="(max-width: 639px) 300vw, (max-width: 1023px) 100vw, 640px" />
                </figure>
              </li>
            ))}
          </ol>
          <p className="sesion__cta">
            <WaLink className="link" href={waLink("Hola, tengo una duda sobre la primera sesión.")}>
              Consultar por WhatsApp
            </WaLink>
          </p>
        </div>
        <div className="mo-pc__visuals frame"></div>
      </div>
    </section>
  );
}
