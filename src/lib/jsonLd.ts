import { faq } from "@/content/faq";
import { site } from "@/content/site";

export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": `${site.url}/#negocio`,
    name: site.name,
    description: site.description,
    url: site.url,
    image: `${site.url}/photos/salon-acupuntura.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    hasMap: site.mapUrl,
    areaServed: { "@type": "City", name: site.address.locality },
    founder: { "@type": "Person", name: site.practitioner },
    openingHours: "Mo-Sa",
    ...(site.contact.whatsappNumber ? { telephone: `+${site.contact.whatsappNumber}` } : {}),
    ...(site.contact.instagramUrl ? { sameAs: [site.contact.instagramUrl] } : {}),
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
