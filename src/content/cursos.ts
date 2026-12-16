export type Curso = { title: string };

export const cursos = {
  heading: "Cursos de acupuntura",
  lead: "Mariano también enseña acupuntura. Escribinos y te mandamos el temario, la modalidad y las próximas fechas.",
  items: [
    { title: "Taller para baja de peso y sistema nervioso central" },
    { title: "Moxibustión, ventosas y punción seca" },
    { title: "Quiropraxia" },
    { title: "Detox" },
    { title: "Curso intensivo de Acupuntura T.A.C" },
  ] satisfies Curso[],
  action: "Pedir el temario",
} as const;
