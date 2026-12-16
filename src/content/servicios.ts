export type Tecnica = { title: string; text: string };

export const servicios = {
  heading: "La sesión y sus técnicas",
  lead: "La primera consulta dura una hora y media e incluye una entrevista; las siguientes, alrededor de una hora. Acupuntura T.A.C trabaja con puntos distales, alejados de la zona que duele, y adapta cada sesión a tu consulta.",
  tecnicas: [
    {
      title: "Agujas con el método del Maestro Tung",
      text: "Agujas finas en puntos alejados de la zona que duele. Con la craneopuntura, son la T y la C de T.A.C.",
    },
    {
      title: "Auriculoterapia en la oreja",
      text: "Trabajamos puntos de la oreja dentro de la misma sesión. Es la A de T.A.C.",
    },
    {
      title: "Moxibustión para dar calor",
      text: "Quemamos moxa, una hierba seca, cerca de la piel para calentar la zona. Suele ir al comienzo.",
    },
    {
      title: "Ventosas o quiropraxia para cerrar",
      text: "Las ventosas hacen succión sobre el músculo; la quiropraxia trabaja la articulación. Con una de las dos terminamos.",
    },
  ] satisfies Tecnica[],
} as const;
