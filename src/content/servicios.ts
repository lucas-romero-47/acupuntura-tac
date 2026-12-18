export type Tecnica = { title: string; text: string };

export const servicios = {
  heading: "La sesión y sus técnicas",
  lead: "La primera consulta dura una hora y media e incluye una entrevista; las siguientes, alrededor de una hora. Acupuntura T.A.C trabaja con puntos distales, alejados de la zona que duele, y adapta cada sesión a tu consulta.",
  tecnicas: [
    {
      title: "Agujas con el método del Maestro Tung",
      text: "Este método trabaja de forma distal con respecto a la zona del dolor, como también la craneopuntura, que tiene un mapa reflejo en toda la cabeza.",
    },
    {
      title: "Auriculoterapia en la oreja",
      text: "Trabajamos puntos de la oreja dentro de la misma sesión.",
    },
    {
      title: "Moxibustión para dar calor",
      text: "Es para desbloquear las zonas de dolor. Prendemos el cigarrillo de moxa, una hierba de origen chino que emite un calor que calienta la zona del dolor y la libera de ese proceso que daña la circulación de energía.",
    },
    {
      title: "Ventosas o quiropraxia para cerrar",
      text: "Las ventosas realizan una succión de la piel que libera el músculo de toxinas y de sangre estancada, logrando una oxigenación en la zona. Con la quiropraxia trabajamos para descomprimir la columna cervical, torácica y lumbar, las articulaciones y las extremidades inferiores y superiores, liberando el cuerpo de la compresión de la columna.",
    },
  ] satisfies Tecnica[],
} as const;
