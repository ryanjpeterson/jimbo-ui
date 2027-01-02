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

// S7: the current tab and dock item say where you are, in a neutral fill, so the page's button stays the only bright control.
test("the current tab and dock item are not the button's colour", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 });
  await page.goto("/#/?section=controls");
  await page.reload();
  const fills = await page.evaluate(() => {
    const probe = document.body.appendChild(document.createElement("i"));
    const colour = (v: string) => { probe.style.background = `var(${v})`; return getComputedStyle(probe).backgroundColor; };
    const now = [...document.querySelectorAll<HTMLElement>("[data-slot=tabs-trigger][data-state=active], nav[aria-label=Main] [aria-current=page]")];
    return { want: colour("--border"), button: colour("--deep"), got: [...new Set(now.map((e) => getComputedStyle(e).backgroundColor))] };
  });
  expect(fills.got).toEqual([fills.want]);
  expect(fills.want).not.toBe(fills.button);
});

test("a pressed tab has no focus ring, one reached by keyboard does", async ({ page }) => {
  await page.goto("/#/?section=controls");
  await page.reload();
  const tabs = page.locator("[data-slot=tabs-list]").first().locator("[data-slot=tabs-trigger]");
  // The ring's width: the widest spread among the layered shadows.
  const ring = (i: number) => tabs.nth(i).evaluate(async (e) => {
    await Promise.all(e.getAnimations().map((a) => a.finished));
    return Math.max(0, ...[...getComputedStyle(e).boxShadow.matchAll(/0px 0px 0px ([\d.]+)px/g)].map((m) => +m[1]!));
  });
  await tabs.nth(1).click();
  expect(await ring(1)).toBe(0);
  await page.keyboard.press("ArrowLeft");
  await expect(tabs.nth(0)).toBeFocused();
  expect(await ring(0)).toBe(3);
});
