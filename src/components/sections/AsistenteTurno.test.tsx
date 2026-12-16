import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { whatsappMessages } from "@/content/site";
import { AsistenteTurno } from "./AsistenteTurno";

const mensaje = () =>
  decodeURIComponent(screen.getByRole("link", { name: "Pedir turno por WhatsApp" }).getAttribute("href")!.split("text=")[1]);

describe("AsistenteTurno", () => {
  it("sin completar nada manda el mensaje de turno de siempre", () => {
    render(<AsistenteTurno />);
    expect(mensaje()).toBe(whatsappMessages.turno);
  });

  it("arma el mensaje con lo que se eligió", async () => {
    const user = userEvent.setup();
    render(<AsistenteTurno />);
    await user.selectOptions(screen.getByLabelText("Motivo de consulta"), "Espalda");
    await user.type(screen.getByLabelText("Tu nombre (opcional)"), "Ana");
    await user.click(screen.getByRole("radio", { name: "Primera vez" }));
    await user.click(screen.getByRole("radio", { name: "Tarde" }));

    expect(mensaje()).toBe(
      "Hola Mariano, soy Ana. Te escribo porque venía con molestias en la espalda y sería mi primera consulta. ¿Tendrías algún turno a la tarde? ¡Gracias!",
    );
  });
});
