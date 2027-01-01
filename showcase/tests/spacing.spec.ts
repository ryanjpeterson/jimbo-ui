/**
 * L16 and L17: the space above a titled section is at least twice the space under its title, titles start on
 * their card's left edge, and a toggle with a second line is tall enough for both.
 */
import { expect, test } from "@playwright/test";

const PAGES = ["/#/settings", "/#/?section=lists"];

for (const width of [375, 1280]) for (const path of PAGES) {
  test(`headings belong to what follows on ${path} at ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator("[data-slot=section]").first()).toBeVisible();
    const off = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>("main [data-slot=section]")].flatMap((s) => {
      const prev = s.previousElementSibling, h = s.querySelector("h2"), body = s.children[1];
      if (!h || !body || !s.getClientRects().length) return [];
      const r = s.getBoundingClientRect(), b = body.getBoundingClientRect(), t = h.getBoundingClientRect();
      const above = prev ? r.top - prev.getBoundingClientRect().bottom : null;
      const under = b.top - s.children[0]!.getBoundingClientRect().bottom;
      const bad = (above != null && above > 0 && above < under * 2) || Math.abs(t.left - b.left) > 1;
      return bad ? [`${h.textContent}: ${above} above, ${under} under, ${t.left - b.left} off the edge`] : [];
    }));
    expect(off).toEqual([]);
  });
}

test("a toggle's two lines both fit", async ({ page }) => {
  await page.goto("/#/?section=controls");
  await page.reload();
  const cut = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>("[data-slot=toggle-group-item]")]
    .filter((b) => b.children.length > 1 && b.scrollHeight > b.clientHeight + 1).map((b) => b.textContent));
  expect(cut).toEqual([]);
});
