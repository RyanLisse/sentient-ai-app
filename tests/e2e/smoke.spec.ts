import { test, expect } from "@playwright/test";

test("homepage renders meditation call-to-action", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: /begin meditation/i })).toBeVisible();
});
