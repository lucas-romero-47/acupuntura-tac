import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FloatingWhatsApp } from "./FloatingWhatsApp";

let fire: (id: string, isIntersecting: boolean) => void = () => {};

class FakeIntersectionObserver {
  constructor(callback: (entries: Partial<IntersectionObserverEntry>[]) => void) {
    fire = (id, isIntersecting) => act(() => callback([{ target: document.getElementById(id)!, isIntersecting }]));
  }
  observe() {}
  disconnect() {}
}

beforeEach(() => vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver));
afterEach(() => vi.unstubAllGlobals());

function setup() {
  render(
    <>
      <section id="inicio" />
      <footer id="contacto" />
      <FloatingWhatsApp />
    </>,
  );
  return screen.getByRole("link", { name: "Pedir turno por WhatsApp", hidden: true });
}

describe("FloatingWhatsApp", () => {
  it("abre WhatsApp en una pestaña nueva", () => {
    const link = setup();
    expect(link).toHaveAttribute("href", expect.stringMatching(/^https:\/\/wa\.me\//));
    expect(link).toHaveAttribute("target", "_blank");
  });

  it("aparece al dejar atrás el hero y se va al llegar al cierre", () => {
    const link = setup();
    expect(link).toHaveClass("invisible");

    fire("inicio", true);
    expect(link).toHaveClass("invisible");

    fire("inicio", false);
    expect(link).toHaveClass("visible");

    fire("contacto", true);
    expect(link).toHaveClass("invisible");
  });
});
