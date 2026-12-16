import { describe, expect, it } from "vitest";
import { whatsappMessages } from "@/content/site";
import { turnoMessage, whatsappUrl, zonaMessage } from "./whatsapp";

describe("whatsappUrl", () => {
  it("usa solo los dígitos del número", () => {
    expect(whatsappUrl("+54 9 11 1234-5678", "Hola")).toBe("https://wa.me/5491112345678?text=Hola");
  });

  it("codifica el mensaje", () => {
    expect(whatsappUrl("5491112345678", "Quiero un turno, ¿hay lugar?")).toBe(
      "https://wa.me/5491112345678?text=Quiero%20un%20turno%2C%20%C2%BFhay%20lugar%3F",
    );
  });

  it("sin número abre WhatsApp para elegir el contacto", () => {
    expect(whatsappUrl("", "Hola")).toBe("https://wa.me/?text=Hola");
  });
});

describe("turnoMessage", () => {
  const vacio = { nombre: "", motivo: "", visita: "", franja: "" } as const;

  it("arma un mensaje natural con todo lo que se eligió", () => {
    expect(
      turnoMessage({ nombre: " lucas ", motivo: "venía con molestias en la espalda", visita: "primera", franja: "manana" }),
    ).toBe(
      "Hola Mariano, soy Lucas. Te escribo porque venía con molestias en la espalda y sería mi primera consulta. ¿Tendrías algún turno a la mañana? ¡Gracias!",
    );
  });

  it("sin datos es el mensaje de turno de los demás botones", () => {
    expect(turnoMessage({ ...vacio, nombre: "  " })).toBe(whatsappMessages.turno);
    expect(whatsappMessages.turno).toBe(
      "Hola Mariano, ¿cómo estás? Te escribo para pedir un turno. ¿Qué turnos tenés disponibles? ¡Gracias!",
    );
  });

  it("encadena el motivo con el seguimiento", () => {
    expect(turnoMessage({ ...vacio, motivo: "venía con dolores de cabeza", visita: "seguimiento", franja: "indistinto" })).toBe(
      "Hola Mariano, ¿cómo estás? Te escribo porque venía con dolores de cabeza y quería seguir con las sesiones. Me queda bien cualquier horario, ¿qué tenés disponible? ¡Gracias!",
    );
  });

  it("sin motivo pide el turno igual", () => {
    expect(turnoMessage({ ...vacio, visita: "primera", franja: "tarde" })).toBe(
      "Hola Mariano, ¿cómo estás? Te escribo para pedir un turno, sería mi primera consulta. ¿Tendrías algún turno a la tarde? ¡Gracias!",
    );
  });
});

describe("zonaMessage", () => {
  it("cuenta la molestia de la zona", () => {
    expect(zonaMessage("venía con dolor en la rodilla")).toBe(
      "Hola Mariano, ¿cómo estás? Te escribo porque venía con dolor en la rodilla y quería hacer una consulta. ¿Qué turnos tenés disponibles? ¡Gracias!",
    );
  });
});
