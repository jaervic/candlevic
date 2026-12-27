import { test, expect } from "@playwright/test";

test.beforeEach(async ({ context }) => {
  await context.addInitScript(() => {
    localStorage.setItem("candlevic:onboarded:v1", "1");
  });
});

test("la portada inglesa carga en inglés y con lang=en", async ({ page }) => {
  await page.goto("/en");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(
    page.getByRole("heading", { level: 1, name: /Learn trading/i }),
  ).toBeVisible();
  await expect(page.getByText("Free and no sign-up")).toBeVisible();
  await expect(page.getByRole("link", { name: /EN — Switch to English/ })).toHaveCount(0);
});

test("el idioma se conserva al navegar y se puede volver al español", async ({
  page,
}) => {
  await page.goto("/en/aprender");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(
    page.getByRole("heading", { level: 1, name: "Learn", exact: true }),
  ).toBeVisible();

  await page.goto("/en/aprender/rutas");
  await expect(
    page.getByRole("heading", { level: 1, name: "Guided paths", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("Start from scratch")).toBeVisible();

  await page
    .getByRole("link", { name: /Cambiar a español/i })
    .click();
  await expect(page).toHaveURL(/\/aprender\/rutas$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(
    page.getByRole("heading", { level: 1, name: "Rutas guiadas", exact: true }),
  ).toBeVisible();
});

test("las lecciones y el contenido editorial están en inglés", async ({
  page,
}) => {
  await page.goto("/en/aprender/que-es-invertir");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(
    page.getByRole("heading", {
      name: "Investing, speculating or gambling?",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByText(/not yet available in English/i),
  ).toHaveCount(0);

  await page.goto("/en/aprender/estrategias/cruce-de-medias");
  await expect(
    page.getByRole("heading", {
      name: "Moving average crossover",
      exact: true,
    }),
  ).toBeVisible();

  await page.goto("/en/aprender/glosario");
  await expect(page.getByText(/terms explained without/i)).toBeVisible();
});

test("el buscador y los ajustes usan inglés", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("button", { name: "Search" }).click();
  await expect(page.getByPlaceholder(/Search lessons/)).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Reading settings" }).click();
  await expect(
    page.getByRole("heading", { name: "Reading settings", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("Saved on this device.")).toBeVisible();
});

test("biblioteca, estudios, test y páginas legales están en inglés", async ({
  page,
}) => {
  await page.goto("/en/aprender/biblioteca");
  await expect(
    page.getByRole("heading", { level: 1, name: "Library", exact: true }),
  ).toBeVisible();
  await expect(page.getByText(/Ten books that explain trading/i)).toBeVisible();

  await page.goto("/en/aprender/estudios");
  await expect(
    page.getByRole("heading", { level: 1, name: "Studies", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("Historical cases").first()).toBeVisible();

  await page.goto("/en/test");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "What kind of trader are you?",
      exact: true,
    }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: /Start the test/ })).toBeVisible();

  for (const [path, heading] of [
    ["/en/sobre", "About Candlevic"],
    ["/en/privacidad", "Privacy"],
    ["/en/terminos", "Terms of use"],
    ["/en/accesibilidad", "Accessibility"],
    ["/en/fuentes", "Sources and attributions"],
  ]) {
    await page.goto(path);
    await expect(
      page.getByRole("heading", { level: 1, name: heading, exact: true }),
    ).toBeVisible();
  }
});

test("el buscador inglés devuelve resultados enlazados a /en", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("button", { name: "Search" }).click();
  await page.getByPlaceholder(/Search lessons/).fill("Moving average crossover");
  const result = page
    .getByRole("option", { name: /Moving average crossover/ })
    .first();
  await expect(result).toBeVisible();
  await result.click();
  await expect(page).toHaveURL(/\/en\/aprender\/estrategias\/cruce-de-medias$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Moving average crossover",
      exact: true,
    }),
  ).toBeVisible();
});

test("el simulador demo funciona en inglés y usa formato en-US", async ({
  page,
}) => {
  await page.goto("/en/demo");
  const qty = page.getByLabel(/Quantity/);
  await expect(qty).toBeVisible({ timeout: 15_000 });
  await expect(page.getByText("$10,000").first()).toBeVisible();
  await expect(
    page
      .getByLabel("Filter history by strategy")
      .locator('option[value="cruce-de-medias"]'),
  ).toHaveText("Moving average crossover");

  await qty.fill("0.01");
  await page.getByLabel(/Strategy/).selectOption("cruce-de-medias");
  await page.getByRole("button", { name: /Buy BTC/ }).click();
  await expect(page.getByText(/Simulated buy: 0\.01 BTC\/USD/)).toBeVisible();
});
