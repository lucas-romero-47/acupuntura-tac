import { dolores } from "./dolores";

export const cierre = {
  heading: "Pedí tu turno por WhatsApp",
  line: "Escribinos y coordinamos el día y el horario de tu turno.",
} as const;

const frasesMotivo: Record<(typeof dolores.grupos)[number]["icon"], string> = {
  espalda: "venía con molestias en la espalda",
  articulaciones: "venía con dolor en las articulaciones",
  cabeza: "venía con dolores de cabeza",
  neurologicos: "quería consultarte por un tema neurológico",
  animo: "venía durmiendo mal, con el ánimo bajo",
  digestion: "venía con problemas de digestión",
  mujer: "quería consultarte por un tema de salud femenina",
  circulacion: "quería consultarte por un tema de circulación",
  otros: "quería consultarte por alergias o un tema urinario",
};

export const asistente = {
  label: "Datos para tu turno",
  nombre: "Tu nombre (opcional)",
  motivo: {
    label: "Motivo de consulta",
    placeholder: "Elegí una opción",
    opciones: [
      ...dolores.grupos.map((g) => ({ label: g.title, frase: frasesMotivo[g.icon] })),
      { label: "Otro", frase: "quería consultarte por otro tema" },
    ],
  },
  visita: {
    legend: "¿Es tu primera consulta?",
    opciones: [
      { value: "primera", label: "Primera vez" },
      { value: "seguimiento", label: "Seguimiento" },
    ],
  },
  franja: {
    legend: "¿En qué horario?",
    opciones: [
      { value: "manana", label: "Mañana" },
      { value: "tarde", label: "Tarde" },
      { value: "indistinto", label: "Indistinto" },
    ],
  },
} as const;
