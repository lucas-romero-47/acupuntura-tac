import type { dolores } from "./dolores";

export type DolorKey = (typeof dolores.grupos)[number]["icon"];

export type PuntoCuerpo = { id: string; label: string; frase: string; x: number; y: number; grupos: readonly DolorKey[] };

export const cuerpo = {
  heading: "¿Dónde te duele?",
  lead: "Tocá un punto del cuerpo y te contamos qué consultas trabajamos en esa zona.",
  groupLabel: "Zonas del cuerpo",
  action: "Consultar por WhatsApp",
  inicial: "espalda",
  puntos: [
    { id: "cabeza", label: "Cabeza", frase: "venía con dolores de cabeza", x: 50, y: 9, grupos: ["cabeza", "neurologicos", "animo"] },
    { id: "hombro", label: "Hombro", frase: "venía con dolor en el hombro", x: 72, y: 22, grupos: ["articulaciones"] },
    { id: "espalda", label: "Espalda", frase: "venía con molestias en la espalda", x: 40, y: 29, grupos: ["espalda"] },
    { id: "abdomen", label: "Abdomen", frase: "venía con problemas de digestión", x: 58, y: 40, grupos: ["digestion"] },
    { id: "bajo-vientre", label: "Bajo vientre", frase: "venía con molestias en el bajo vientre", x: 44, y: 49, grupos: ["mujer", "otros"] },
    { id: "rodilla", label: "Rodilla", frase: "venía con dolor en la rodilla", x: 40, y: 74, grupos: ["articulaciones"] },
    { id: "piernas", label: "Piernas", frase: "venía con las piernas cansadas", x: 61, y: 86, grupos: ["circulacion"] },
  ] satisfies PuntoCuerpo[],
} as const;
