import { PHOTOS } from "@/lib/content";
import { waLink } from "@/lib/site";
import { Pic, WaLink } from "./ui";

const CARE = [
  {
    name: "Primero te escuchamos",
    text: "La primera consulta incluye una ficha con tu edad, tus antecedentes y lo que venís probando.",
  },
  {
    name: "Una sesión para cada persona",
    text: "Elegimos y combinamos las técnicas según tu edad, tu dolor y cómo llegás ese día.",
  },
  {
    name: "El cuerpo y lo que lo tensiona",
    text: "Miramos el dolor físico y también el estrés o la angustia que suelen acompañarlo.",
  },
] as const;

/* ¿Quiénes somos?: texto a la izquierda, la foto del trabajo a la derecha. */
export function QuienesSomos() {
  return (
    <section className="section" id="nosotros" style={{ ["--hm" as string]: 2 }} aria-labelledby="nosotros-h">
      <div className="wrap grid grid--top fill">
        <div className="span-5">
          <div className="section-head">
            <h2 id="nosotros-h">
              Quiénes somos. <span className="muted">Una casa de Ramos Mejía dedicada al dolor.</span>
            </h2>
            <p>
              Mariano Pineda estudia y enseña acupuntura. Atiende en una casa con sala de espera,
              dos camillas y un ambiente propio para la energía escalar.
            </p>
          </div>
          <ul className="rows">
            {CARE.map((c) => (
              <li key={c.name}>
                <span className="rows__name">{c.name}</span>
                <p>{c.text}</p>
              </li>
            ))}
          </ul>
          <p className="nosotros__cta">
            <WaLink className="link" href={waLink("Hola, quiero contarles qué me pasa y saber si me pueden ayudar.")}>
              Consultar por WhatsApp
            </WaLink>
          </p>
        </div>
        <div className="frame frame--photo frame--fill span-6 start-7">
          <Pic className="frame__img" photo={PHOTOS.handNeedles} sizes="(max-width: 639px) 300vw, (max-width: 1023px) 100vw, 628px" />
        </div>
      </div>
    </section>
  );
}
