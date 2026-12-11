import { CONDITIONS, PHOTOS, STUDIES } from "@/lib/content";
import { waLink } from "@/lib/site";
import { ConditionIcon } from "./icons/ConditionIcon";
import { Pic, WaLink } from "./ui";

/* Lo que soluciona (1): las doce dolencias, cada una con su ícono y su nombre, al lado de la foto
   de una contractura. */
export function Dolencias() {
  return (
    <section className="section" id="dolencias" style={{ ["--hm" as string]: 2 }} aria-labelledby="dolencias-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="dolencias-h">
            Dolencias que tratamos. <span className="muted">Dolores que no cedieron con otros tratamientos.</span>
          </h2>
        </div>
        <div className="grid grid--top fill">
          <ul className="conds span-5">
            {CONDITIONS.map((c) => (
              <li key={c.id} className="cond">
                <ConditionIcon id={c.id} />
                <span className="cond__name">{c.name}</span>
              </li>
            ))}
          </ul>
          <div className="frame frame--photo frame--fill span-6 start-7">
            <Pic className="frame__img" photo={PHOTOS.neck} sizes="(max-width: 639px) 300vw, (max-width: 1023px) 100vw, 1100px" style={{ ["--ly-pos" as string]: "60% 50%" }} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* Lo que soluciona (2): tres resultados de estudios publicados en columnas, con su fuente, y una foto
   ancha debajo. */
export function Estudios() {
  return (
    <section className="section" id="estudios" style={{ ["--hm" as string]: 2 }} aria-labelledby="estudios-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="estudios-h">
            Estudios sobre acupuntura. <span className="muted">Cada persona responde distinto.</span>
          </h2>
          <p>
            ¿Tu dolor no aparece en la lista? Escribinos y te decimos si podemos ayudarte.{" "}
            <WaLink className="link" href={waLink("Hola, quiero consultar si pueden tratar mi dolor.")}>
              Consultar por WhatsApp
            </WaLink>
          </p>
        </div>
        <ul className="grid studies">
          {STUDIES.map((s) => (
            <li key={s.title} className="span-4">
              <h3 className="studies__name">{s.title}</h3>
              <p>{s.text}</p>
              <a className="studies__src" href={s.url} target="_blank" rel="noopener">
                {s.source}
              </a>
            </li>
          ))}
        </ul>
        <div className="frame frame--photo band fill">
          <Pic className="frame__img" photo={PHOTOS.needle} sizes="(max-width: 639px) 200vw, (max-width: 1023px) 100vw, 1280px" style={{ ["--ly-pos" as string]: "50% 45%" }} />
        </div>
      </div>
    </section>
  );
}
