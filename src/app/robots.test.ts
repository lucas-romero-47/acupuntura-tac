import { describe, expect, it } from "vitest";
import robots from "./robots";

describe("robots", () => {
  it("permite rastrear todo el sitio y declara el sitemap", () => {
    expect(robots()).toEqual({
      rules: { userAgent: "*", allow: "/" },
      sitemap: "https://acupunturatac.com/sitemap.xml",
      host: "https://acupunturatac.com",
    });
  });
});
