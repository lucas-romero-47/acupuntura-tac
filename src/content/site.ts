export const site = {
  name: "Acupuntura T.A.C",
  url: "https://acupunturatac.com",
  description:
    "Centro de acupuntura para el dolor en Ramos Mejía. Agujas, moxa y ventosas según lo que necesitás. Atendemos de lunes a sábado; pedí tu turno por WhatsApp.",
  practitioner: "Mariano Pineda",
  address: {
    street: "Buchardo 1461",
    locality: "Ramos Mejía",
    region: "Provincia de Buenos Aires",
    postalCode: "B1704ICC",
    country: "AR",
  },
  mapUrl: "https://maps.app.goo.gl/mfTE3UPVG5kGLiqM9",
  mapEmbedUrl: "https://www.google.com/maps?q=Buchardo+1461,+B1704ICC+Ramos+Mej%C3%ADa,+Buenos+Aires&output=embed",
  hours: "Lunes a sábado",
  contact: {
    whatsappNumber: "5491150593272",
    instagramUrl: "",
  },
  session: {
    firstVisit: "una hora y media",
    followUp: "alrededor de una hora",
  },
  minAge: 12,
} as const;

export const saludo = `Hola ${site.practitioner.split(" ")[0]}`;

export const whatsappMessages = {
  turno: `${saludo}, ¿cómo estás? Te escribo para pedir un turno. ¿Qué turnos tenés disponibles? ¡Gracias!`,
  cursos: "Hola, quiero recibir el temario y las próximas fechas de los cursos de acupuntura.",
} as const;

export const primaryAction = "Pedir turno por WhatsApp";

export const floatingAction = "Pedir turno";

export const navItems = [
  { id: "acerca", label: "Acerca de mí", desktop: false },
  { id: "servicios", label: "Servicios", desktop: true },
  { id: "dolores", label: "Dolores", desktop: true },
  { id: "testimonios", label: "Testimonios", desktop: false },
  { id: "cursos", label: "Cursos", desktop: true },
  { id: "preguntas", label: "Preguntas", desktop: true },
] as const;
