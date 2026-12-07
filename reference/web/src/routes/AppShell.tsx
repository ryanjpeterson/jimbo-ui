/**
 * The app shell: a sticky, solid top bar (the app's name, tabs as text links on
 * desktop, round action buttons), the page frame, pull to refresh, the
 * floating tab dock on phones, and where toasts appear (Toaster).
 *
 * jimbo-ui reference: an app passes its tabs (five at most), its top-bar
 * actions and its routes as children. Left to the theme (`bar="theme"`, the
 * default), the top bar takes the theme's `nav` fill (C13): the page colour,
 * the deep colour or a deep gradient — on light pages, deep by default — with
 * the name, links and actions in white and the brand mark. `bar="accent"`
 * fills it with the accent (S6): the name, links and actions in the accent's
 * foreground, the current tab underlined in it.
 */

import { createContext, useContext, useSyncExternalStore, type ComponentProps, type CSSProperties, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Link, NavLink, useLocation } from "react-router-dom";
import { HeaderTitle } from "@/components/HeaderTitle";
import { Toaster } from "@/components/ui/feedback";
import { useRememberPages } from "@/components/ui/kit";
import { usePullToRefresh } from "@/lib/gestures";
import { cn } from "@/lib/cn";
import { BRAND } from "@/lib/brand.config";
import { NAV_EVENT, navFill, navFillNow } from "@/lib/theme";

export interface ShellTab {
  to: string;
  /** One word. */
  label: string;
  /** The icon's SVG shapes (paths, circles…) on a 24×24 grid; the dock draws the frame. */
  icon: ReactNode;
  /** Other paths that belong to this tab. */
  also?: string[];
}

/**
 * The top bar's fill: the theme's (default: its `nav` — page, deep or a deep
 * gradient), always the page colour (`plain`), or the accent with everything
 * on it in the accent's foreground.
 */
export type ShellBar = "theme" | "plain" | "accent";
/** The fill as drawn: the page colour, a deep fill (solid or gradient), or the accent. */
export type ShellFill = "plain" | "deep" | "accent";
const BarContext = createContext<ShellFill>("plain");
/** Which fill the top bar has, for anything drawn on it (TopBarButton, HeaderTitle). */
/** The theme's top-bar fill as the page shows it now (a look being edited too). */
function useNavFill() {
  return useSyncExternalStore(
    (on) => { addEventListener(NAV_EVENT, on); return () => removeEventListener(NAV_EVENT, on); },
    () => navFillNow(navFill(BRAND.defaultTheme)),
    () => navFill(BRAND.defaultTheme),
  );
}
export const useShellBar = () => useContext(BarContext);

const WIDTHS = { column: "max-w-5xl", wide: "max-w-7xl", full: "max-w-none" } as const;
/** The same widths as a CSS value: full-width heroes (FullBleed) line their content up with the page column. */
const PAGE_MAX = { column: "64rem", wide: "80rem", full: "none" } as const;

export function AppShell({ tabs, actions, onRefresh, width = "column", bar = "theme", children }: {
  tabs: ShellTab[];
  /** The top bar's fill: the theme's (default; C13), the page colour or the accent (S6). The dock is the same either way. */
  bar?: ShellBar;
  /** Page width: the reading column (default), wide (dashboards, galleries) or the full screen. */
  width?: keyof typeof WIDTHS;
  /** Round buttons on the right of the top bar — use TopBarButton. */
  actions?: ReactNode;
  /** Pull to refresh at the top of any page; omit to turn it off. */
  onRefresh?: () => Promise<unknown>;
  children: ReactNode;
}) {
  const location = useLocation();
  useRememberPages(); // so Back lands on a page as it was left (BackButton)
  const { pull, refreshing } = usePullToRefresh(onRefresh ?? (async () => {}));
  const nav = useNavFill();
  const onAccent = bar === "accent";
  const themed = bar === "theme" && nav !== "page";
  const fill: ShellFill = onAccent ? "accent" : themed ? "deep" : "plain";
  const inTab = (t: ShellTab) =>
    [t.to, ...(t.also ?? [])].some((p) => (p === "/" ? location.pathname === "/" : location.pathname.startsWith(p)));

  return (
    // A column at least the screen's height, so main (and a Page in it) can fill what's left
    <div className="flex min-h-[100dvh] flex-col overflow-x-clip" style={{ "--page-max": PAGE_MAX[width] } as CSSProperties}>
      {/* Keyboard users skip the top bar: the first Tab shows this; Enter moves focus to the page.
          Focus moves in script, not by #main, so hash routes are left alone. */}
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }}
        className="sr-only z-50 rounded-control bg-deep px-4 py-2.5 text-sm font-semibold text-deep-foreground focus:not-sr-only focus:fixed focus:left-3 focus:top-[calc(var(--safe-top)+0.75rem)]">
        Skip to content
      </a>
      {/* Top padding is --safe-top: 0 under the installed app's solid status bar, the notch
          wherever the page is drawn under it, so nothing sits under the status bar. */}
      <header className={cn("sticky top-0 z-40 border-b pt-[var(--safe-top)]",
        onAccent ? "border-transparent bg-primary text-primary-foreground"
          : themed ? cn("on-deep on-bar border-transparent", nav === "gradient" && "bar-gradient")
          : "border-border bg-background")}>
        <BarContext.Provider value={fill}>
        <div className={cn("mx-auto flex h-14 items-center justify-between gap-4 px-4 sm:h-16 sm:px-6", WIDTHS[width])}>
          <div className="flex h-full items-center gap-8">
            <Link to="/" aria-label="Home"><HeaderTitle onAccent={onAccent} onDeep={themed} /></Link>
            {/* Desktop: bold links with an underline on the active one — the accent, or the accent's foreground on an accent bar. */}
            <nav className="hidden h-full items-stretch gap-6 sm:flex">
              {tabs.filter((t) => t.to !== "/").map((t) => (
                <NavLink key={t.to} to={t.to}
                  className={cn(
                    "relative flex items-center text-15 font-semibold transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:rounded-t after:transition-colors",
                    onAccent
                      ? (inTab(t) ? "text-primary-foreground after:bg-primary-foreground" : "text-primary-foreground after:bg-transparent hover:underline hover:underline-offset-4")
                      : (inTab(t) ? cn("text-foreground", themed ? "after:bg-primary-ink" : "after:bg-primary") : "text-muted-foreground hover:text-foreground after:bg-transparent"),
                  )}>
                  {t.label}
                </NavLink>
              ))}
            </nav>
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
        </BarContext.Provider>
      </header>

      {/* Pull-to-refresh indicator, sliding down from under the top bar. */}
      {onRefresh && (pull > 0 || refreshing) && (
        <div aria-hidden className="pointer-events-none fixed inset-x-0 z-30 flex justify-center"
          style={{ top: `calc(var(--top-bar) + ${Math.round(Math.min(pull, 1) * 56)}px - 40px)` }}>
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card" style={{ opacity: Math.min(pull, 1) }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
              className={refreshing ? "animate-spin text-primary-ink" : pull >= 1 ? "text-primary-ink" : "text-muted-foreground"}
              style={refreshing ? undefined : { transform: `rotate(${pull * 270}deg)` }}>
              <path d="M21 12a9 9 0 1 1-3-6.7L21 8" /><path d="M21 3v5h-5" />
            </svg>
          </div>
        </div>
      )}

      <main id="main" tabIndex={-1} className={cn("mx-auto flex w-full flex-1 flex-col outline-none px-4 pt-6 pb-[var(--dock-space)] sm:px-6 sm:pt-8", WIDTHS[width])}>{children}</main>

      {/* Phones: a floating, solid dock above the home indicator; content fades out behind it. */}
      <div aria-hidden className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-[calc(6rem+var(--safe-bottom))] bg-linear-to-t from-background via-background/70 to-transparent sm:hidden" />
      <nav aria-label="Main" className="pointer-events-none fixed inset-x-0 bottom-0 z-40 select-none pb-[calc(0.75rem+var(--safe-bottom))] pl-[calc(0.75rem+var(--safe-left))] pr-[calc(0.75rem+var(--safe-right))] sm:hidden">
        <div className="pointer-events-auto mx-auto grid max-w-md gap-1 rounded-2xl border border-border bg-card p-1.5"
          style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}>
          {tabs.map((t) => {
            const active = inTab(t);
            return (
              <NavLink key={t.to} to={t.to} end={t.to === "/"} aria-current={active ? "page" : undefined}
                onClick={(e) => {
                  // Tapping the tab you're on scrolls back to the top, like a native app.
                  if (location.pathname === t.to) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }
                }}
                className={cn(
                  "relative flex h-14 flex-col items-center justify-center gap-0.5 rounded-xl transition-[background-color,color,transform] duration-200 active:scale-[0.92]",
                  active ? "bg-deep text-deep-foreground" : "text-muted-foreground active:bg-accent",
                )}>
                <DockIcon active={active}>{t.icon}</DockIcon>
                <span className={cn("text-11 tracking-wide", active ? "font-bold" : "font-semibold")}>{t.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      <Toaster />
    </div>
  );
}

/** A 24 px line icon; active ones get a soft fill, like filled tab-bar symbols on iOS. */
export function DockIcon({ active = false, children }: { active?: boolean; children: ReactNode }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} fillOpacity={active ? 0.22 : undefined}
      stroke="currentColor" strokeWidth={active ? 2.2 : 1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

/**
 * A top-bar icon button (shadcn `Button size="icon"`): secondary on the bar,
 * or the primary fill for the main action. Takes a trigger's props (a
 * `JumpMenu`'s ☰), and forwards its ref. On an accent bar it turns itself
 * around: a plain one is a ghost in the accent's foreground, and the main
 * action is filled with the accent's foreground, its icon in the accent.
 */
export function TopBarButton({ label, primary = false, children, ...props }: Omit<ComponentProps<typeof Button>, "variant" | "size"> & {
  label: string;
  primary?: boolean;
  /** An 18 px icon. */
  children: ReactNode;
}) {
  const fill = useShellBar();
  const onAccent = fill === "accent";
  // On a deep bar the default button already inverts (white, deep text; .on-deep); the others are soft white washes.
  const look = onAccent
    ? (primary ? "bg-primary-foreground text-primary hover:bg-primary-foreground" : "text-primary-foreground hover:bg-primary-hover hover:text-primary-foreground")
    : fill === "deep" ? (primary ? undefined : "text-foreground")
    : (primary ? undefined : "bg-card text-muted-foreground hover:text-foreground");
  return (
    <Button variant={primary ? "default" : onAccent ? "ghost" : "secondary"} size="icon" aria-label={label} title={label}
      className={look} {...props}>
      {children}
    </Button>
  );
}
