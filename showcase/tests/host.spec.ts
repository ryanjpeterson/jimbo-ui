/**
 * A host that styles body itself (an artifact viewer, an embed) must not
 * change the app: every style guide section, in a light, a mid and a dark
 * look, with body given a text colour and background no theme would use.
 * Fails on any visible text that takes the host's colour (text without a
 * colour of its own, inheriting from body) and if the page shows the host's
 * background instead of the theme's.
 */
import { expect, test } from "@playwright/test";

const TONES = ["light", "mid", "dark"] as const;
const SECTIONS = ["brand", "controls", "forms", "overlays", "feedback", "data", "lists", "numbers", "states"] as const;
const HOST_TEXT = "rgb(255, 0, 1)";
const HOST_PAGE = "rgb(0, 255, 1)";

for (const tone of TONES) {
  test(`host styles don't reach the app (${tone})`, async ({ page }) => {
    await page.goto("/");
    await page.evaluate(async (tone) => {
      const { ALL_FAMILIES } = await import(/* @vite-ignore */ "/.jimbo/lib/themes.ts");
      const f = ALL_FAMILIES.find((x: { authored: Record<string, unknown> }) => x.authored[tone])!;
      localStorage.setItem("jimbo-showcase.saved", JSON.stringify({ theme: f.authored[tone].theme }));
    }, tone);
    const problems: string[] = [];
    for (const section of SECTIONS) {
      await page.goto(`/#/?section=${section}`);
      await page.reload();
      // Unlayered, like a host's own stylesheet: it beats jimbo's layered rules on body.
      await page.addStyleTag({ content: `body { color: ${HOST_TEXT}; background: ${HOST_PAGE}; }` });
      const found = await page.evaluate(([text, bg]) => {
        const out: string[] = [];
        for (const el of document.querySelectorAll<HTMLElement>("#root *")) {
          const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim());
          if (own && el.getClientRects().length && getComputedStyle(el).color === text) out.push(`text "${el.textContent!.trim().slice(0, 40)}"`);
        }
        if (getComputedStyle(document.body, "::before").backgroundColor === bg || getComputedStyle(document.body, "::before").backgroundColor === "rgba(0, 0, 0, 0)") out.push("page shows the host's background");
        return out;
      }, [HOST_TEXT, HOST_PAGE] as const);
      problems.push(...found.map((f) => `${section}: ${f}`));
    }
    expect(problems).toEqual([]);
  });
}
