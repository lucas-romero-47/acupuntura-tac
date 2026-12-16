export type Testimonio = { quote: string; author: string; detail: string };

export const testimonios = {
  heading: "Testimonios de pacientes",
  lead: "Casi todos los que vienen llegan recomendados por otro paciente. Son experiencias personales: cada persona responde distinto.",
  items: [
    {
      quote: "Hacía años que venía con el dolor y no me animaba a venir. Después de una sesión estoy mucho mejor: no me duele nada.",
      author: "Gabriel",
      detail: "Cuello, hombro y lumbar",
    },
    {
      quote: "Con las agujas, la auriculoterapia y las semillitas para la ansiedad me bajaron mucho los atracones.",
      author: "Elizabeth",
      detail: "Inflamación y sobrepeso",
    },
    {
      quote: "Venía padeciendo un dolor hacía casi dos meses. Después de esta sesión todavía me parece mentira: siento que tengo pierna, antes era solo dolor.",
      author: "Mariel",
      detail: "Dolor de pie y pierna",
    },
    {
      quote: "Tenía una dureza lumbar tremenda, como dos cordones duros. Se estiró por completo: pude apoyar la zona lumbar, algo que generalmente no puedo.",
      author: "Claudia",
      detail: "Lumbar, cadera e ingle",
    },
    {
      quote: "Llegué con el brazo derecho acortado y un dolor fuerte. Hoy alineo los dos brazos a la misma altura y puedo volver a tocarme la cara.",
      author: "Hernán",
      detail: "Dolor de brazo",
    },
    {
      quote: "En yoga no me podía levantar por el dolor. Hoy me levanté solita y no me duele la espalda.",
      author: "Ana",
      detail: "Dolor de espalda",
    },
    {
      quote: "Vine con un dolor agudo entre los omóplatos y se me fue con las agujas y la quiropraxia. Quedé relajadísima.",
      author: "Elizabeth",
      detail: "Dolor entre los omóplatos",
    },
    {
      quote: "Vine con dolor de hombro, espalda, pies, cadera y muñeca, y me voy nueva. Tenía miedo, pero no dolió nada.",
      author: "Antonia",
      detail: "Hombro, espalda, cadera y pies",
    },
    {
      quote: "Siempre tengo mucho dolor en la cervical y en el lado derecho de la columna. Ahora estoy más relajada y no me duele.",
      author: "Carmen",
      detail: "Cervical y columna",
    },
    {
      quote: "A los diez minutos de estar sentada me tenía que levantar. Estuve más de una hora en la camilla sin dolor, y eso que les tenía miedo a las agujas.",
      author: "Susana",
      detail: "Dolor de sacro",
    },
    {
      quote: "Me caí de la escalera y encima tengo hernia de disco y lumbalgia. No podía moverme en la cama, ni sentarme, ni levantar la pierna. Vine y me voy nuevita.",
      author: "Romina",
      detail: "Lumbar tras una caída",
    },
    {
      quote: "Me acabo de sacar la bota: no podía caminar ni mover el tobillo. Ahora camino y no me duele nada. No lo puedo creer.",
      author: "Vanesa",
      detail: "Dolor de tobillo",
    },
  ] satisfies Testimonio[],
} as const;
