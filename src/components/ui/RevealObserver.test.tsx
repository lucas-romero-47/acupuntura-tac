import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { RevealObserver } from "./RevealObserver";

let fire: (target: Element, isIntersecting: boolean) => void = () => {};

class FakeIntersectionObserver {
  constructor(callback: (entries: Partial<IntersectionObserverEntry>[]) => void) {
    fire = (target, isIntersecting) => callback([{ target, isIntersecting }]);
  }
  observe() {}
  unobserve() {}
  disconnect() {}
}

function setup() {
  return render(
    <>
      <h2 data-reveal>Título</h2>
      <p data-reveal>Bajada</p>
      <RevealObserver />
    </>,
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
  document.documentElement.classList.remove("m-reveal-on");
});

describe("RevealObserver", () => {
  it("marca la página y le pone is-in solo a lo que entra en pantalla", () => {
    vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);
    const { getByText } = setup();
    expect(document.documentElement).toHaveClass("m-reveal-on");

    fire(getByText("Título"), true);
    fire(getByText("Bajada"), false);
    expect(getByText("Título")).toHaveClass("is-in");
    expect(getByText("Bajada")).not.toHaveClass("is-in");
  });

  it("sin IntersectionObserver, muestra todo", () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    const { getByText } = setup();
    expect(getByText("Título")).toHaveClass("is-in");
    expect(getByText("Bajada")).toHaveClass("is-in");
  });
});
