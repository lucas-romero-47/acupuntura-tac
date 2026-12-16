import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Carousel } from "./Carousel";

const fotos = [1, 2, 3].map((n) => ({ src: `/photos/foto-${n}.jpg`, alt: `Foto ${n}`, width: 1200, height: 1600 }));

function setup() {
  const user = userEvent.setup();
  render(<Carousel fotos={fotos} label="Fotos de la sesión" sizes="100vw" />);
  const track = screen.getByRole("region", { name: "Fotos de la sesión" }).firstElementChild as HTMLDivElement;
  Object.defineProperty(track, "clientWidth", { value: 300 });
  const scrollTo = vi.fn();
  track.scrollTo = scrollTo;
  return { user, track, scrollTo };
}

const current = () => screen.getAllByRole("button", { name: /^Ver foto/ }).findIndex((b) => b.getAttribute("aria-current") === "true");

describe("Carousel", () => {
  it("avanza con la flecha y vuelve a la primera después de la última", async () => {
    const { user, scrollTo } = setup();
    expect(current()).toBe(0);

    await user.click(screen.getByRole("button", { name: "Foto siguiente" }));
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 300 });
    expect(current()).toBe(1);

    await user.click(screen.getByRole("button", { name: "Ver foto 3" }));
    await user.click(screen.getByRole("button", { name: "Foto siguiente" }));
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 0 });
    expect(current()).toBe(0);
  });

  it("desde la primera, la flecha anterior va a la última", async () => {
    const { user, scrollTo } = setup();
    await user.click(screen.getByRole("button", { name: "Foto anterior" }));
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 600 });
    expect(current()).toBe(2);
  });

  it("marca el punto de la foto a la que se desliza con el dedo", () => {
    const { track } = setup();
    track.scrollLeft = 300;
    fireEvent.scroll(track);
    expect(current()).toBe(1);
  });

  describe("autoplay", () => {
    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());

    it("pasa sola a la siguiente foto cada 5 segundos", () => {
      const { scrollTo } = setup();
      act(() => vi.advanceTimersByTime(4999));
      expect(current()).toBe(0);
      act(() => vi.advanceTimersByTime(1));
      expect(scrollTo).toHaveBeenLastCalledWith({ left: 300 });
      expect(current()).toBe(1);
      act(() => vi.advanceTimersByTime(5000));
      expect(current()).toBe(2);
    });

    it("se pausa con el mouse encima y sigue al sacarlo", () => {
      setup();
      const region = screen.getByRole("region", { name: "Fotos de la sesión" });
      fireEvent.mouseEnter(region);
      act(() => vi.advanceTimersByTime(10000));
      expect(current()).toBe(0);
      fireEvent.mouseLeave(region);
      act(() => vi.advanceTimersByTime(5000));
      expect(current()).toBe(1);
    });
  });
});
