/**
 * Textos y datos de la página.
 * Todas las fotos son de REEMPLAZO PROVISORIO (Wikimedia Commons, con licencia libre):
 * cambiarlas por fotos reales del centro (ver README para la lista de tomas).
 */

export type Photo = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
  subject: string;
};

const img = (id: string, sizes: number[], main: number, width: number, height: number, alt: string, subject: string, mainFile?: string): Photo => ({
  src: `/assets/img/${mainFile ?? `photo-${id}-${main}.jpg`}`,
  srcSet: sizes
    .map((w) => `/assets/img/${w === 1280 && mainFile ? mainFile : `photo-${id}-${w}.jpg`} ${w}w`)
    .join(", "),
  width,
  height,
  alt,
  subject,
});

export const PHOTOS = {
  hero: img("f201267197", [500, 960, 1280], 1280, 1280, 1910,
    "Mujer de pelo canoso estirando los brazos hacia atrás, sentada junto a un ventanal con luz de la mañana",
    "persona mayor que se mueve sin dolor"),
  neck: img("f200926897", [500, 960, 1280], 1280, 1280, 853,
    "Mujer frente a la computadora, con los ojos cerrados y la mano en el cuello por una contractura",
    "dolor cervical en el trabajo", "photo-f200926897.jpg"),
  handNeedles: img("f107532029", [500, 960], 960, 960, 914,
    "Mano con dos agujas de acupuntura finas colocadas sobre el dorso",
    "agujas de acupuntura en la mano"),
  moxa: img("f54920144", [500, 960, 1280], 1280, 1280, 1600,
    "Conos de moxa de artemisa preparados en fila sobre una base dorada",
    "moxibustión", "photo-f54920144.jpg"),
  room: img("f34191013", [500, 960, 1280], 1280, 1280, 848,
    "Consultorio con camilla preparada con sábanas blancas, luz cálida y una cortina clara",
    "consultorio de acupuntura", "photo-f34191013.jpg"),
  palm: img("f54921142", [500, 960, 1280], 1280, 1280, 853,
    "Palma de una mano con tres agujas de acupuntura colocadas",
    "sesión de acupuntura", "photo-f54921142.jpg"),
  relaxed: img("f200054195", [500, 960], 960, 960, 1433,
    "Mujer sonriente junto a la ventana de su cocina, con un vaso de agua y el cuello relajado",
    "después de la sesión"),
  dropper: img("f203365015", [500, 960], 960, 960, 1433,
    "Manos que cargan un gotero desde un frasco de vidrio color ámbar",
    "tinturas madre"),
  capsules: img("f56218519", [500, 960], 960, 960, 640,
    "Cápsulas blandas de suplemento, color ámbar, sobre una mesa",
    "suplementos"),
  tea: img("f195540995", [500, 960, 1280], 1280, 1280, 1280,
    "Vaso de vidrio con una infusión de hierbas sobre un fondo claro",
    "hábitos", "photo-f195540995.jpg"),
  needle: img("f36842330", [500, 960, 1280], 1280, 1280, 962,
    "Aguja de acupuntura de mango rojo colocada en el dorso de una mano",
    "aguja de acupuntura", "photo-f36842330.jpg"),
  herbs: img("f141477887", [500, 960], 960, 960, 722,
    "Ramos de hierbas medicinales secándose colgados en una cocina",
    "hierbas medicinales"),
} as const;

export type ConditionId =
  | "muscular" | "cervical" | "lumbar" | "hombro" | "rodilla" | "mandibula"
  | "migrana" | "vertigo" | "estres" | "insomnio" | "energia" | "digestion";

export const CONDITIONS: { id: ConditionId; name: string }[] = [
  { id: "muscular", name: "Contracturas musculares" },
  { id: "cervical", name: "Cervical y dorsal" },
  { id: "lumbar", name: "Lumbar y costal" },
  { id: "hombro", name: "Hombro congelado" },
  { id: "rodilla", name: "Rodilla" },
  { id: "mandibula", name: "Mandíbula" },
  { id: "migrana", name: "Migrañas" },
  { id: "vertigo", name: "Vértigos" },
  { id: "estres", name: "Estrés y ataques de pánico" },
  { id: "insomnio", name: "Insomnio" },
  { id: "energia", name: "Falta de energía" },
  { id: "digestion", name: "Digestión e hígado graso" },
];

/** Datos de estudios publicados (verificados el 10/12/2026). */
export const STUDIES = [
  {
    title: "Dolor crónico",
    text: "Un análisis de 39 ensayos con 20.827 pacientes concluyó que la acupuntura alivia el dolor crónico y que el efecto se sostiene en el tiempo.",
    source: "Vickers y otros, The Journal of Pain, 2018",
    url: "https://pubmed.ncbi.nlm.nih.gov/29198932/",
  },
  {
    title: "Sueño",
    text: "En 25 ensayos con 2.087 personas con insomnio, la acupuntura mejoró la calidad del sueño más que los medicamentos para dormir.",
    source: "Ma, Peng y Xu, Frontiers in Neurology, 2025",
    url: "https://www.frontiersin.org/journals/neurology/articles/10.3389/fneur.2025.1589535/full",
  },
  {
    title: "Ansiedad",
    text: "Una revisión de 20 ensayos encontró menos síntomas de ansiedad en quienes recibieron acupuntura que en los grupos de comparación.",
    source: "Yang y otros, Annals of General Psychiatry, 2021",
    url: "https://pubmed.ncbi.nlm.nih.gov/33516258/",
  },
] as const;

/**
 * PROVISORIO: reemplazar por testimonios reales (con permiso de cada paciente)
 * antes de publicar. Estos textos son ejemplos y no corresponden a personas reales.
 */
export const TESTIMONIALS = [
  {
    quote: "Llegué con la cintura trabada después de meses de kinesiología. Salí de la primera sesión caminando derecha, y Mariano me explicó cada cosa que me iba a hacer.",
    name: "Graciela M.",
    detail: "63 años, Haedo · dolor lumbar",
  },
  {
    quote: "No podía levantar el brazo ni para ponerme la campera. Después de cuatro sesiones lo muevo sin dolor y volví a nadar.",
    name: "Sergio L.",
    detail: "48 años, Ramos Mejía · hombro congelado",
  },
  {
    quote: "Me dolía la cabeza casi todos los días por la contractura del cuello. Hoy duermo de corrido y las migrañas aparecen muy de vez en cuando.",
    name: "Mónica R.",
    detail: "55 años, San Justo · migrañas",
  },
] as const;

export const SERVICES = [
  { name: "Acupuntura", text: "Agujas descartables, con Maestro Tung y craneopuntura." },
  { name: "Moxibustión", text: "Calor de artemisa sobre puntos de acupuntura." },
  { name: "Ventosas", text: "Copas de succión que sueltan la tensión muscular." },
  { name: "Quiropraxia", text: "Maniobras manuales en columna y articulaciones." },
  { name: "Energía escalar", text: "Una sala aparte, pensada para bajar el estrés." },
] as const;

export const STEPS = [
  {
    title: "La llegada y la entrevista",
    text: "Pedís el turno por WhatsApp y lo confirmás con una seña del 50 %. La primera consulta dura una hora y media: completamos juntos tu ficha de salud.",
    photo: PHOTOS.room,
  },
  {
    title: "El tratamiento en la camilla",
    text: "Empezamos con agujas o moxa y cerramos con ventosas o quiropraxia, alternando técnicas hasta que el dolor baja. Las sesiones siguientes duran una hora.",
    photo: PHOTOS.palm,
  },
  {
    title: "El plan para tu casa",
    text: "Te llevás indicaciones de hábitos para tu casa y el próximo turno, que suele ser entre 7 y 15 días después.",
    photo: PHOTOS.relaxed,
  },
] as const;

export const PRODUCTS = [
  {
    name: "Tinturas madre",
    text: "Extractos de plantas en gotas, elegidos según lo que trabajamos en las sesiones.",
    photo: PHOTOS.dropper,
    ask: "Hola, quiero consultar por las tinturas madre.",
  },
  {
    name: "Suplementos",
    text: "Magnesio, potasio, vitamina C y zinc, entre otros, en la dosis que te indicamos.",
    photo: PHOTOS.capsules,
    ask: "Hola, quiero consultar por los suplementos.",
  },
  {
    name: "Limpieza y hábitos",
    text: "Limpieza de metales pesados y cambios de hábito, con seguimiento en cada turno.",
    photo: PHOTOS.tea,
    ask: "Hola, quiero consultar por la limpieza de metales pesados y los cambios de hábito.",
  },
] as const;
