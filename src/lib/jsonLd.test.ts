import { describe, expect, it } from "vitest";
import { faq } from "@/content/faq";
import { businessJsonLd, faqJsonLd, serializeJsonLd } from "./jsonLd";

describe("businessJsonLd", () => {
  it("incluye la dirección y los horarios del centro", () => {
    const data = businessJsonLd();
    expect(data["@type"]).toBe("MedicalBusiness");
    expect(data.address.streetAddress).toBe("Buchardo 1461");
    expect(data.address.addressLocality).toBe("Ramos Mejía");
    expect(data.address.postalCode).toBe("B1704ICC");
    expect(data.openingHours).toBe("Mo-Sa");
  });

  it("identifica al centro, su mapa, su zona y su profesional", () => {
    const data = businessJsonLd();
    expect(data["@id"]).toBe("https://acupunturatac.com/#negocio");
    expect(data.hasMap).toBe("https://maps.app.goo.gl/mfTE3UPVG5kGLiqM9");
    expect(data.areaServed).toEqual({ "@type": "City", name: "Ramos Mejía" });
    expect(data.founder).toEqual({ "@type": "Person", name: "Mariano Pineda" });
  });

  it("incluye el WhatsApp como teléfono y no publica precios", () => {
    const data = businessJsonLd();
    expect(data.telephone).toBe("+5491150593272");
    expect(data).not.toHaveProperty("priceRange");
  });
});

describe("serializeJsonLd", () => {
  it("escapa < para no cerrar el script", () => {
    expect(serializeJsonLd({ a: "</script>" })).toBe('{"a":"\\u003c/script>"}');
  });
});

describe("faqJsonLd", () => {
  it("publica cada pregunta con su respuesta", () => {
    const data = faqJsonLd();
    expect(data["@type"]).toBe("FAQPage");
    expect(data.mainEntity).toHaveLength(faq.items.length);
    expect(data.mainEntity[0]).toEqual({
      "@type": "Question",
      name: faq.items[0].q,
      acceptedAnswer: { "@type": "Answer", text: faq.items[0].a },
    });
  });
});
