/**
 * K10 and K11: a page's spare options sit under one ⋯ in sections, and actions too wide to share a line with
 * their heading drop below it and start at its left edge.
 */
import { expect, test } from "@playwright/test";

test("the ⋯ menu groups its options and ticks the one in use", async ({ page }) => {
  await page.goto("/#/?section=overlays");
  await page.reload();
  await page.getByRole("button", { name: "Page options" }).click();
  const menu = page.getByRole("menu");
  await expect(menu.getByText("Order", { exact: true })).toBeVisible();
  await expect(menu.getByText("This page", { exact: true })).toBeVisible();
  await expect(menu.getByRole("menuitem", { name: "Newest first" })).toHaveAttribute("aria-current", "page");
});

test("section actions never sit away from both edges", async ({ page }) => {
  await page.goto("/#/?section=lists");
  await page.reload();
  await page.evaluate(() => document.fonts.ready);
  const off = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>("section > div > .controls")].filter((c) => {
    const head = c.parentElement!.querySelector("h2");
    if (!head || !c.getClientRects().length) return false;
    const h = head.getBoundingClientRect(), a = c.getBoundingClientRect(), row = c.parentElement!.getBoundingClientRect();
    return a.top >= h.bottom ? Math.abs(a.left - h.left) > 2 : Math.abs(a.right - row.right) > 4;
  }).map((c) => c.parentElement!.textContent!.slice(0, 40)));
  expect(off).toEqual([]);
});
