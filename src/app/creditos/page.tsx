import type { Metadata } from "next";
import Link from "next/link";
import { CreditsList } from "@/components/Credits";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Créditos de las fotografías · ${SITE.name}`,
  description: "Autores y licencias de las fotografías provisorias usadas en la página de Acupuntura T.A.C.",
  robots: { index: false },
};

export default function Creditos() {
  return (
    <main id="top">
      <section className="section" aria-labelledby="credits-h">
        <div className="wrap">
          <div className="section-head">
            <h1 id="credits-h">Créditos de las fotografías</h1>
            <p>Las fotos de la página son provisorias y se recortaron para el diseño.</p>
          </div>
          <CreditsList />
          <p className="nosotros__cta">
            <Link className="link" href="/">Volver al inicio</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
