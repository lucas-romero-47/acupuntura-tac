export type Foto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const fotos = {
  mariano: {
    src: "/photos/mariano-pineda.jpg",
    alt: "Mariano Pineda de pie en el consultorio, junto a una camilla y delante de una lámina con los puntos de acupuntura",
    width: 1086,
    height: 1448,
  },
  taller: {
    src: "/photos/taller-auriculoterapia.jpg",
    alt: "Pizarra del taller de auriculoterapia con los temas baja de peso, sistema nervioso central, método de semillas y agujas y suplementación natural, junto a una lámina de los puntos de la oreja",
    width: 1448,
    height: 1086,
  },
} satisfies Record<string, Foto>;

export const fotosSesion: Foto[] = [
  {
    src: "/photos/sesion-agujas-brazo.jpg",
    alt: "Mariano coloca una aguja fina en el antebrazo de un paciente, cerca del codo",
    width: 1086,
    height: 1448,
  },
  {
    src: "/photos/sesion-craneopuntura.jpg",
    alt: "Paciente acostado en la camilla mientras Mariano le coloca una aguja en la cabeza; en la oreja tiene los puntos de auriculoterapia cubiertos con cinta",
    width: 1086,
    height: 1448,
  },
  {
    src: "/photos/sesion-pie.jpg",
    alt: "Mariano trabaja con agujas en el tobillo de un paciente acostado en la camilla del consultorio",
    width: 1086,
    height: 1448,
  },
];
