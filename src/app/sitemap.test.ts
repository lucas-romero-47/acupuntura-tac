import { describe, expect, it } from "vitest";
import sitemap from "./sitemap";

describe("sitemap", () => {
  it("publica la página de inicio", () => {
    expect(sitemap()).toEqual([{ url: "https://acupunturatac.com", changeFrequency: "monthly", priority: 1 }]);
  });
});
