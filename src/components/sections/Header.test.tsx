import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Header } from "./Header";

describe("Header", () => {
  it("abre y cierra el menú del celular con el botón", async () => {
    const user = userEvent.setup();
    render(<Header />);
    const toggle = screen.getByRole("button", { name: "Menú" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(document.getElementById("menu-movil")).not.toBeVisible();

    await user.click(toggle);
    expect(screen.getByRole("button", { name: "Cerrar" })).toHaveAttribute("aria-expanded", "true");
    expect(document.getElementById("menu-movil")).toBeVisible();

    await user.click(screen.getByRole("button", { name: "Cerrar" }));
    expect(screen.getByRole("button", { name: "Menú" })).toHaveAttribute("aria-expanded", "false");
  });

  it("cierra el menú con Escape y al elegir una sección", async () => {
    const user = userEvent.setup();
    render(<Header />);
    await user.click(screen.getByRole("button", { name: "Menú" }));
    await user.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: "Menú" })).toHaveAttribute("aria-expanded", "false");

    await user.click(screen.getByRole("button", { name: "Menú" }));
    const menu = screen.getByRole("navigation", { name: "Menú" });
    await user.click(menu.querySelector('a[href="#cursos"]') as HTMLAnchorElement);
    expect(screen.getByRole("button", { name: "Menú" })).toHaveAttribute("aria-expanded", "false");
  });

  it("muestra las cinco secciones en el menú", async () => {
    const user = userEvent.setup();
    render(<Header />);
    await user.click(screen.getByRole("button", { name: "Menú" }));
    const links = screen.getByRole("navigation", { name: "Menú" }).querySelectorAll('a[href^="#"]');
    expect([...links].map((a) => a.getAttribute("href"))).toEqual([
      "#acerca",
      "#servicios",
      "#dolores",
      "#testimonios",
      "#cursos",
      "#preguntas",
    ]);
  });
});
