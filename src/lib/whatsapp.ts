import { saludo } from "@/content/site";

export function whatsappUrl(number: string, message: string): string {
  const digits = number.replace(/\D/g, "");
  const text = encodeURIComponent(message);
  return digits ? `https://wa.me/${digits}?text=${text}` : `https://wa.me/?text=${text}`;
}

export type Turno = {
  nombre: string;
  motivo: string;
  visita: "" | "primera" | "seguimiento";
  franja: "" | "manana" | "tarde" | "indistinto";
};

const preguntas = {
  "": "¿Qué turnos tenés disponibles?",
  manana: "¿Tendrías algún turno a la mañana?",
  tarde: "¿Tendrías algún turno a la tarde?",
  indistinto: "Me queda bien cualquier horario, ¿qué tenés disponible?",
} as const;

function cuerpoDelMensaje(motivo: string, visita: Turno["visita"]): string {
  if (motivo) {
    if (visita === "primera") return `Te escribo porque ${motivo} y sería mi primera consulta.`;
    if (visita === "seguimiento") return `Te escribo porque ${motivo} y quería seguir con las sesiones.`;
    return `Te escribo porque ${motivo}.`;
  }
  if (visita === "primera") return "Te escribo para pedir un turno, sería mi primera consulta.";
  if (visita === "seguimiento") return "Te escribo para pedir un turno y seguir con las sesiones.";
  return "Te escribo para pedir un turno.";
}

export function turnoMessage({ nombre, motivo, visita, franja }: Turno): string {
  const name = nombre.trim();
  const hola = name ? `${saludo}, soy ${name.charAt(0).toUpperCase()}${name.slice(1)}.` : `${saludo}, ¿cómo estás?`;
  return `${hola} ${cuerpoDelMensaje(motivo, visita)} ${preguntas[franja]} ¡Gracias!`;
}

export function zonaMessage(frase: string): string {
  return `${saludo}, ¿cómo estás? Te escribo porque ${frase} y quería hacer una consulta. ${preguntas[""]} ¡Gracias!`;
}
