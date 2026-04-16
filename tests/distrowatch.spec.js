// @ts-check
import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  await page.goto("https://distrowatch.com/");
  await page.getByRole("link", { name: "Titulares" }).click();
  await page.getByRole("columnheader", { name: "RSS Headlines" }).click();
  await page.getByRole("link", { name: "Semanario DW" }).click();
  await page.getByRole("link", { name: "Comentarios" }).click();
});
