import { PRODUCTS } from "@/lib/content";
import { waLink } from "@/lib/site";
import { Pic } from "./ui";

/* Productos: tres tarjetas con foto; cada una abre WhatsApp con la consulta escrita. */
export function Productos() {
  return (
    <section className="section" id="productos" style={{ ["--hm" as string]: 2 }} aria-labelledby="productos-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="productos-h">
            Productos para seguir en casa. <span className="muted">Se recomiendan en la consulta y se cobran aparte.</span>
          </h2>
        </div>
        <div className="grid">
          {PRODUCTS.map((p) => (
            <a key={p.name} className="tile span-4" href={waLink(p.ask)} target="_blank" rel="noopener">
              <div className="tile__media">
                <Pic photo={p.photo} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 410px" />
              </div>
              <div className="tile__head">
                <h3>{p.name}</h3>
              </div>
              <p>{p.text}</p>
              <span className="link">Consultar por WhatsApp</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
