import { expect, test } from "@playwright/test";

const sections = ["acerca", "servicios", "dolores", "testimonios", "cursos"];

test("la home carga con las cinco secciones", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  for (const id of sections) {
    await expect(page.locator(`section#${id}`)).toHaveCount(1);
    await expect(page.locator(`section#${id} h2`)).toHaveCount(1);
  }
});

test("el CTA principal abre WhatsApp", async ({ page }) => {
  await page.goto("/");
  const cta = page.locator("#inicio").getByRole("link", { name: "Pedir turno por WhatsApp" });
  await expect(cta).toHaveAttribute("href", /^https:\/\/wa\.me\//);
  await expect(cta).toHaveAttribute("target", "_blank");
});

test("el cierre muestra el mapa del centro", async ({ page }) => {
  await page.goto("/");
  const map = page.locator('#contacto iframe[title^="Mapa"]');
  await expect(map).toHaveCount(1);
  await expect(map).toHaveAttribute("src", /^https:\/\/www\.google\.com\/maps\?/);
});

test("la navegación lleva a cada sección", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) await page.getByRole("button", { name: "Menú" }).click();
  const nav = isMobile ? page.locator("#menu-movil") : page.locator("header nav").first();
  await nav.getByRole("link", { name: "Cursos" }).click();
  await expect(page).toHaveURL(/#cursos$/);
  await expect(page.locator("section#cursos h2")).toBeInViewport();
});

test("los testimonios se recorren por páginas con la flecha", async ({ page, isMobile }) => {
  await page.goto("/#testimonios");
  const section = page.locator("section#testimonios");
  const list = section.getByRole("list");
  const quotes = section.locator("blockquote");
  const perPage = isMobile ? 2 : 6;
  const total = await quotes.count();
  const pages = Math.ceil(total / perPage);
  const visibles = () =>
    list.evaluate((ul) => {
      const u = ul.getBoundingClientRect();
      return [...ul.querySelectorAll("blockquote")]
        .filter((q) => {
          const b = q.getBoundingClientRect();
          return b.left >= u.left - 1 && b.right <= u.right + 1;
        })
        .map((q) => q.textContent);
    });
  const texto = (i: number) => quotes.nth(i).textContent();

  await expect(section.getByText(`1 / ${pages}`)).toBeVisible();
  await expect.poll(visibles).toHaveLength(perPage);
  expect(await visibles()).toContain(await texto(0));

  await section.getByRole("button", { name: "Más testimonios" }).click();
  await expect(section.getByText(`2 / ${pages}`)).toBeVisible();
  await expect.poll(visibles).toContain(await texto(perPage));
  expect(await visibles()).not.toContain(await texto(0));
});

test("el cuerpo muestra las consultas de la zona que se toca", async ({ page }) => {
  await page.goto("/#cuerpo");
  const section = page.locator("section#cuerpo");
  await section.getByRole("button", { name: "Cabeza" }).click();
  await expect(section.getByRole("heading", { level: 3, name: "Cabeza" })).toBeVisible();
  await expect(section.getByText("Neurológicos")).toBeVisible();
  await expect(section.getByRole("link", { name: "Consultar por WhatsApp" })).toHaveAttribute("href", /dolores%20de%20cabeza/);
});

test("las preguntas frecuentes dejan una sola respuesta abierta", async ({ page }) => {
  await page.goto("/#preguntas");
  const section = page.locator("section#preguntas");
  const primera = section.locator("details").first();
  const segunda = section.locator("details").nth(1);
  await primera.locator("summary").click();
  await expect(primera).toHaveAttribute("open", "");
  await segunda.locator("summary").click();
  await expect(segunda).toHaveAttribute("open", "");
  await expect(primera).not.toHaveAttribute("open", "");
});

test("el asistente del cierre arma el mensaje de WhatsApp", async ({ page }) => {
  await page.goto("/#contacto");
  const form = page.getByRole("form", { name: "Datos para tu turno" });
  await form.getByLabel("Motivo de consulta").selectOption("Espalda");
  await form.getByText("Primera vez").click();
  const link = form.getByRole("link", { name: "Pedir turno por WhatsApp" });
  await expect(link).toHaveAttribute("href", /molestias%20en%20la%20espalda%20y%20ser%C3%ADa%20mi%20primera%20consulta/);
});

test("la respuesta incluye los headers de seguridad", async ({ page }) => {
  const response = await page.goto("/");
  const headers = response!.headers();
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["strict-transport-security"]).toContain("max-age=");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["permissions-policy"]).toContain("camera=()");
  expect(headers["x-powered-by"]).toBeUndefined();
});

test("la política de seguridad no bloquea recursos de la página", async ({ page }) => {
  const violations: string[] = [];
  page.on("console", (message) => {
    if (message.text().includes("Content Security Policy")) violations.push(message.text());
  });
  await page.goto("/");
  await page.locator("#contacto iframe").scrollIntoViewIfNeeded();
  await page.waitForLoadState("networkidle");
  expect(violations).toEqual([]);
});
