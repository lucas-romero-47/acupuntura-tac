import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { MapaCuerpo } from "./MapaCuerpo";

describe("MapaCuerpo", () => {
  it("arranca mostrando la espalda", () => {
    render(<MapaCuerpo />);
    expect(screen.getByRole("button", { name: "Espalda" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("heading", { level: 3, name: "Espalda" })).toBeInTheDocument();
  });

  it("al tocar un punto muestra las consultas de esa zona", async () => {
    const user = userEvent.setup();
    render(<MapaCuerpo />);
    await user.click(screen.getByRole("button", { name: "Cabeza" }));

    expect(screen.getByRole("button", { name: "Cabeza" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Espalda" })).toHaveAttribute("aria-pressed", "false");
    const panel = screen.getByRole("heading", { level: 3, name: "Cabeza" }).parentElement!;
    expect(within(panel).getByText("Neurológicos")).toBeInTheDocument();
    expect(within(panel).getByText("Descanso y ánimo")).toBeInTheDocument();
    expect(within(panel).queryByText("Digestión")).not.toBeInTheDocument();
  });

  it("el link de WhatsApp lleva la zona elegida", async () => {
    const user = userEvent.setup();
    render(<MapaCuerpo />);
    await user.click(screen.getByRole("button", { name: "Rodilla" }));
    const link = screen.getByRole("link", { name: "Consultar por WhatsApp" });
    expect(decodeURIComponent(link.getAttribute("href")!)).toContain("Te escribo porque venía con dolor en la rodilla");
    expect(link).toHaveAttribute("target", "_blank");
  });
});
