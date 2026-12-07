/**
 * The app's name as header text — the brand in the top bar and on the Brand
 * page, instead of a logo. Set in the display face in the text colour; any
 * dot in the name takes the accent ("jimbo.ui").
 */

import { Fragment } from "react";
import { cn } from "@/lib/cn";
import { BRAND } from "@/lib/brand.config";

/** Font size in px. */
const sizes = { sm: 22, md: 30, lg: 44 } as const;

/**
 * `onAccent`: drawn on an accent fill (AppShell `bar="accent"`), so the name and its dot are both in the accent's foreground.
 * `onDeep`: drawn on a deep fill (a deep or gradient top bar, C13), so the dot takes the brand mark that reads on it.
 */
export function HeaderTitle({ size = "sm", onAccent = false, onDeep = false, className }: { size?: keyof typeof sizes; onAccent?: boolean; onDeep?: boolean; className?: string }) {
  const parts = BRAND.name.split(".");
  return (
    <span className={cn("font-display leading-none tracking-[-0.02em]", onAccent ? "text-primary-foreground" : "text-foreground", className)} style={{ fontSize: sizes[size] }}>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i > 0 && <span className={onAccent ? undefined : onDeep ? "text-primary-ink" : "text-primary"}>.</span>}
          {part}
        </Fragment>
      ))}
    </span>
  );
}
