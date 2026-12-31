/**
 * Phones are compact, and text that doesn't fit ends in an ellipsis (L5, L15): nothing in the style guide's
 * sections runs past a 375 px screen, or past the box it's drawn in.
 */
import { expect, test } from "@playwright/test";

for (const section of ["controls", "forms", "feedback", "data", "lists", "numbers", "states"]) {
  test(`no text spills in ${section}`, async ({ page }) => {
    await page.goto(`/#/?section=${section}`);
    await page.reload();
    await page.evaluate(() => document.fonts.ready);
    await page.locator("#kit").scrollIntoViewIfNeeded();
    const spills = await page.evaluate(() => {
      const out: string[] = [];
      for (const e of document.querySelectorAll<HTMLElement>("#kit *")) {
        if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim())) continue;
        if (e.closest("svg, .sr-only, [inert], [aria-hidden=true], .scroll-area-x") || !e.getClientRects().length) continue;
        const range = document.createRange();
        range.selectNodeContents(e);
        const right = range.getBoundingClientRect().right;
        for (let p: HTMLElement | null = e; p && p.id !== "kit"; p = p.parentElement) {
          const c = getComputedStyle(p);
          if ((c.textOverflow === "ellipsis" && c.overflowX !== "visible") || c.webkitLineClamp !== "none" || ["auto", "scroll"].includes(c.overflowX)) break;
          if ((parseFloat(c.borderLeftWidth) > 0 || c.overflowX === "hidden") && right > p.getBoundingClientRect().right + 1) {
            out.push(e.textContent!.trim().slice(0, 40));
            break;
          }
        }
      }
      return out;
    });
    expect(spills).toEqual([]);
  });
}
