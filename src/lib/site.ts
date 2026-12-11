/**
 * Datos de contacto del centro.
 *
 * COMPLETAR ANTES DE PUBLICAR:
 * - whatsappNumber: número internacional sin "+" ni espacios (por ejemplo 54911XXXXXXXX).
 *   Mientras esté vacío, los botones abren WhatsApp con el mensaje escrito y la persona elige el contacto.
 * - instagramHandle: usuario de Instagram sin "@". Mientras esté vacío no se muestra el enlace.
 * - siteUrl: el dominio definitivo (activa la etiqueta canonical y la imagen para compartir).
 */
export const SITE = {
  name: "Acupuntura T.A.C.",
  whatsappNumber: "",
  instagramHandle: "",
  siteUrl: "",
  street: "Calle Buchardo",
  district: "Ramos Mejía",
  mapUrl: "https://www.openstreetmap.org/search?query=Calle%20Buchardo%2C%20Ramos%20Mej%C3%ADa",
} as const;

export const BOOKING_MESSAGE =
  "Hola, quiero reservar un turno en Acupuntura T.A.C.";

export function waLink(message: string = BOOKING_MESSAGE): string {
  const text = encodeURIComponent(message);
  return SITE.whatsappNumber
    ? `https://wa.me/${SITE.whatsappNumber}?text=${text}`
    : `https://wa.me/?text=${text}`;
}

export function instagramLink(): string | null {
  return SITE.instagramHandle
    ? `https://www.instagram.com/${SITE.instagramHandle}/`
    : null;
}

/** La acción principal: misma frase en la nav, el hero, el cierre y la barra del celular. */
export const MAIN_ACTION = "Reservar turno";
