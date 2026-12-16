import { site } from "./site";

export type Pregunta = { q: string; a: string };

export const faq = {
  heading: "Preguntas frecuentes",
  lead: "Lo que más nos consultan antes de la primera sesión. Si tu duda no está acá, escribinos.",
  action: "Escribinos por WhatsApp",
  mensaje: "Hola, tengo una duda antes de pedir turno.",
  items: [
    {
      q: "¿Cuánto dura una sesión?",
      a: `La primera consulta dura ${site.session.firstVisit} e incluye una entrevista; las siguientes, ${site.session.followUp}.`,
    },
    {
      q: "¿Duele?",
      a: "Las agujas son muy finas. Lo habitual es sentir un pinchazo breve o una sensación de pesadez en la zona, y en todo momento podés decirnos cómo te sentís.",
    },
    {
      q: "¿Cuántas sesiones voy a necesitar?",
      a: "Depende de cada persona y de su motivo de consulta. En la primera consulta lo charlamos y te contamos cómo seguir.",
    },
    {
      q: "¿Qué técnicas se usan?",
      a: "Según lo que necesites, combinamos agujas con el método del Maestro Tung, craneopuntura, auriculoterapia en la oreja, moxibustión y, para cerrar, ventosas o quiropraxia.",
    },
    {
      q: "¿Desde qué edad se puede atender?",
      a: `Atendemos a partir de los ${site.minAge} años.`,
    },
    {
      q: "¿Qué ropa conviene llevar?",
      a: "Ropa cómoda, que se pueda arremangar en brazos y piernas.",
    },
    {
      q: "¿Cuánto cuesta la sesión?",
      a: "Escribinos por WhatsApp y te pasamos los valores y las formas de pago.",
    },
    {
      q: "¿Dónde atienden y qué días?",
      a: `En ${site.address.street}, ${site.address.locality}, de ${site.hours.toLowerCase()}.`,
    },
  ] satisfies Pregunta[],
} as const;
