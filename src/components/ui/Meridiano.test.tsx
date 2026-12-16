import { fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Meridiano } from "./Meridiano";

const rectAt = (y: number) => ({ top: y - 5, height: 10, bottom: y + 5, left: 0, right: 10, width: 10, x: 0, y: y - 5 }) as DOMRect;

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

let resize = () => {};

class FakeResizeObserver {
  constructor(callback: () => void) {
    resize = callback;
  }
  observe() {}
  disconnect() {}
}

function setup() {
  vi.stubGlobal("ResizeObserver", FakeResizeObserver);
  vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
    cb(0);
    return 0;
  });
  vi.stubGlobal("innerHeight", 800);
  const { container } = render(
    <main>
      <span data-meridian-point />
      <span data-meridian-point />
      <span data-meridian-point />
      <Meridiano />
    </main>,
  );
  const points = Array.from(container.querySelectorAll<HTMLElement>("[data-meridian-point]"));
  points.forEach((p, i) => vi.spyOn(p, "getBoundingClientRect").mockReturnValue(rectAt(1000 * (i + 1))));
  vi.spyOn(container.querySelector("main")!, "getBoundingClientRect").mockReturnValue(rectAt(5));
  resize();
  return { points, rail: container.querySelector<HTMLElement>("main > div")! };
}

const scrollTo = (y: number) => {
  vi.stubGlobal("scrollY", y);
  fireEvent.scroll(window);
};

describe("Meridiano", () => {
  it("el riel va del primer punto al último", () => {
    const { rail } = setup();
    expect(rail.style.top).toBe("1000px");
    expect(rail.style.height).toBe("2000px");
  });

  it("se dibuja con el scroll y enciende los puntos alcanzados", () => {
    const { points, rail } = setup();
    const fill = rail.firstElementChild as HTMLElement;

    scrollTo(1100);
    expect(fill.style.transform).toBe("scaleY(0.25)");
    expect(points.map((p) => p.classList.contains("is-on"))).toEqual([true, false, false]);

    scrollTo(2700);
    expect(fill.style.transform).toBe("scaleY(1)");
    expect(points.map((p) => p.classList.contains("is-on"))).toEqual([true, true, true]);
  });
});
