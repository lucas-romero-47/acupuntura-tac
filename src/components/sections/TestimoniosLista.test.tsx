import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TestimoniosLista } from "./TestimoniosLista";

const items = Array.from({ length: 10 }, (_, i) => ({ quote: `Cita ${i + 1}`, author: `Paciente ${i + 1}`, detail: "Dolor" }));

async function setup() {
  const user = userEvent.setup();
  render(<TestimoniosLista items={items} />);
  const track = screen.getByRole("list");
  Object.defineProperty(track, "clientWidth", { value: 900 });
  Object.defineProperty(track, "scrollWidth", { value: 900 * 2 + 24 });
  track.style.columnGap = "24px";
  const scrollTo = vi.fn();
  track.scrollTo = scrollTo;
  act(() => resize());
  return { user, track, scrollTo };
}

let resize = () => {};
vi.stubGlobal(
  "ResizeObserver",
  class {
    constructor(cb: () => void) {
      resize = cb;
    }
    observe() {}
    disconnect() {}
  },
);

describe("TestimoniosLista", () => {
  it("muestra todos los testimonios y completa la última página con tarjetas vacías", async () => {
    await setup();
    expect(screen.getAllByRole("blockquote")).toHaveLength(10);
    expect(screen.getByRole("list").children).toHaveLength(12);
  });

  it("avanza una página entera con la flecha y se detiene en la última", async () => {
    const { user, scrollTo } = await setup();
    const prev = screen.getByRole("button", { name: "Testimonios anteriores" });
    const next = screen.getByRole("button", { name: "Más testimonios" });
    expect(prev).toBeDisabled();
    expect(screen.getByText("1 / 2", { exact: false })).toBeInTheDocument();

    await user.click(next);
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 924 });
    expect(next).toBeDisabled();
    expect(prev).toBeEnabled();
    expect(screen.getByText("2 / 2", { exact: false })).toBeInTheDocument();

    await user.click(prev);
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 0 });
  });

  it("actualiza la página al deslizar con el dedo", async () => {
    const { track } = await setup();
    track.scrollLeft = 924;
    fireEvent.scroll(track);
    expect(screen.getByText("2 / 2", { exact: false })).toBeInTheDocument();
  });
});
