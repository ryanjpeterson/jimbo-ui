# Decisions

## Log

### 2026-12-07 — Neutral pages

- **Decision:** every look's page is a light, mid or dark neutral at the background's lightness, with a faint tint of the accent (C10, `pageColour`); the theme's colours go on the nav, interactive elements, data, badges, coloured text, tinted cards and the backdrop.
- **Why:** coloured pages (navy, deep teal, wine) made every look loud and competed with the accent; a neutral page lets the accent mark what you can do.
- **Alternatives:** pure greys for every look (loses each look's feel); keep coloured pages.
- **Consequences:** a breaking update (apps regenerate `tokens.css`); contrast is unchanged, since the lightness is kept.

### 2026-11-11 — shadcn/ui, flat, and binding

- **Decision:** the component layer is shadcn/ui primitives (copied into foundation with jimbo's edits) and a kit composed from them, themed through one token mapping onto shadcn's variable names; the look goes flat (no shadows or blur on components); the rules are binding, and apps amend jimbo.ui only by PR.
- **Why:** accessible, well-known primitives instead of hand-rolled ones; one mapping means any shadcn component takes any theme; binding rules stop apps drifting apart.
- **Alternatives:** keep the hand-rolled kit; let apps add shadcn components themselves.
- **Consequences:** a breaking update (token class renames — the theme's accent is `primary`, React 19); apps keep a tracked pending version while a PR is open.

### 2026-11-08 — A numbered rulebook decides

- **Decision:** every rule numbered in groups (ten since J); the guide explains, the rulebook wins.
- **Why:** audits and updates can cite rules ("breaks K3").
- **Alternatives:** the guide alone.
- **Consequences:** new rules take the next number; numbers never reused.

### 2026-11-03 — Tailwind 4

- **Decision:** the theme in CSS via `@tailwindcss/vite`; no config files.
- **Why:** current Tailwind; tokens in one place.
- **Alternatives:** stay on 3.
- **Consequences:** a breaking update for every app.

### 2026-11-02 — App details live in each app

- **Decision:** `registry/apps.json` holds names and repos only; everything else is the app's `jimbo-ui.json`.
- **Why:** no drift between two records; keeps this repo generic.
- **Alternatives:** a central registry of everything.
- **Consequences:** the inventory reads apps from GitHub.

### 2026-11-02 — The version number says what an update takes

- **Decision:** breaking = 0.MINOR, drop-in = 0.x.PATCH.
- **Why:** apps can tell from the number how big an update is.
- **Consequences:** many minors while the system is young.

### 2026-10-23 — Copy code, don't publish a package

- **Decision:** foundation copied verbatim, starter once, reference adapted.
- **Why:** apps can bend the reference; no package publishing.
- **Alternatives:** an npm package.
- **Consequences:** every update is a session in each app.
