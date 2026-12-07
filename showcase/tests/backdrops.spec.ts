/**
 * Text straight on the page reads over every backdrop: each look, in each
 * tone, under every pattern (on the glow base), is drawn the way the browser
 * draws it, and body text, muted and subtle text must reach 4.5:1 against
 * the brightest and darkest 5% of it. Slow (every look × pattern): run with
 * `npm --prefix showcase run test:backdrops`.
 */
import { expect, test } from "@playwright/test";

test.describe.configure({ mode: "parallel" });
const CHUNKS = 6;

for (const tone of ["light", "mid", "dark"] as const) {
  for (let part = 0; part < CHUNKS; part++) {
    test(`text holds on every backdrop (${tone} ${part + 1}/${CHUNKS})`, async ({ page }) => {
      test.setTimeout(15 * 60_000);
      await page.goto("/");
      const misses: string[] = await page.evaluate(async ([tone, part, chunks]) => {
        const T = await import(/* @vite-ignore */ "/.jimbo/lib/theme.ts");
        const TS = await import(/* @vite-ignore */ "/.jimbo/lib/themes.ts");
        const lum = (h: string) => { const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)); return 0.2126 * v[0]! + 0.7152 * v[1]! + 0.0722 * v[2]!; };
        const ratio = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
        const W = 200, H = 140, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
        const g = cv.getContext("2d", { willReadFrequently: true })!;
        /** The 5th and 95th percentile luminance of a backdrop as drawn. */
        const spread = async (theme: object, hex: Record<string, string>) => {
          const css = T.backdropCss(theme, hex);
          const style = `width:${W}px;height:${H}px;background-color:${hex.bg};background-image:${css.image};background-size:${css.size};background-position:${css.position};background-repeat:${css.repeat}`.replace(/"/g, "&quot;");
          const img = new Image();
          img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${W}' height='${H}'><foreignObject width='100%' height='100%'><div xmlns='http://www.w3.org/1999/xhtml' style="${style}"></div></foreignObject></svg>`);
          await img.decode();
          g.clearRect(0, 0, W, H); g.drawImage(img, 0, 0);
          const d = g.getImageData(0, 0, W, H).data, ls: number[] = [];
          const f = (c: number) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
          for (let i = 0; i < d.length; i += 12) ls.push(0.2126 * f(d[i]!) + 0.7152 * f(d[i + 1]!) + 0.0722 * f(d[i + 2]!));
          ls.sort((a, b) => a - b);
          return [ls[Math.floor(ls.length * 0.05)]!, ls[Math.floor(ls.length * 0.95)]!];
        };
        const out: string[] = [];
        const fams = TS.ALL_FAMILIES.filter((_: unknown, i: number) => i % chunks === part);
        for (const fam of fams) {
          const at = TS.familyAt(fam, tone);
          if (!at) continue; // a tone the look doesn't come in
          const look = at.theme;
          const hex = T.themeHex(look);
          for (const p of T.BACKDROPS) {
            if (p.key === "none") continue;
            const [lo, hi] = await spread({ ...look, backdrop: { ...look.backdrop, pattern: p.key, base: "glow" } }, hex);
            for (const k of ["text", "text-muted", "text-subtle"]) {
              const c = Math.min(ratio(lum(hex[k]!), lo!), ratio(lum(hex[k]!), hi!));
              if (c < 4.5) out.push(`${fam.name} ${tone} · ${p.key} · ${k} ${c.toFixed(2)}`);
            }
          }
        }
        return out;
      }, [tone, part, CHUNKS] as const);
      expect(misses).toEqual([]);
    });
  }
}
