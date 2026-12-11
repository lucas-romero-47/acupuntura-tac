import { TESTIMONIALS } from "@/lib/content";

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .replace(".", "");

/* Testimonios: el momento word-highlight (la frase se enciende palabra por palabra al pasar)
   y, debajo, tres citas. LAS CITAS SON PROVISORIAS: ver src/lib/content.ts. */
export function Testimonios() {
  return (
    <section
      className="section ground-surface"
      id="testimonios" style={{ ["--hm" as string]: 2 }}
      data-moment="word-highlight"
      aria-labelledby="testimonios-h"
    >
      <div className="wrap">
        <div className="section-head">
          <h2 id="testimonios-h">Testimonios de pacientes</h2>
        </div>
        <p className="mo-wh__text">
          Al terminar la primera consulta, nuestros pacientes nos cuentan una mejoría de entre el{" "}
          <strong>70 % y el 100 %</strong>. Casi todos llegan recomendados por alguien que ya se atendió.
        </p>
        <div className="grid quotes">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="quote span-4">
              <blockquote>“{t.quote}”</blockquote>
              <figcaption className="person">
                <span className="avatar" aria-hidden="true">{initials(t.name)}</span>
                <span>
                  <span className="person__name">{t.name}</span>
                  <span className="person__role">{t.detail}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
