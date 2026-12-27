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

test("una lección sin traducir avisa y mantiene la interfaz en inglés", async ({
  page,
}) => {
  await page.goto("/en/aprender/que-es-invertir");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(
    page.getByText(/not yet available in English/i),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Aprender|Learn/ }).first(),
  ).toBeVisible();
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
