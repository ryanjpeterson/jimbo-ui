# jimbo.ui

Ryan's shared brand and UI system for his web apps. The display name is
**jimbo.ui**; the repo, plugin, skill and folder are named `jimbo-ui`
(plugin names can't contain a dot). It's a private GitHub repo,
`ryanjpeterson/jimbo-ui`, and also a Claude Code plugin that apps' sessions
install (`jimbo-ui@jimbo-ui`).

The rules themselves live in `skills/jimbo-ui/guide.md`, and the workflows
(start an app, preview an update, update an app, release) in
`skills/jimbo-ui/SKILL.md`. Read the relevant parts before changing anything.

## The one hard rule: stay generic

No app's code, names, artwork, sample content or domain terms go in this repo.
Ideas often come from an app; bring back only the pattern, rewritten with
neutral names and examples. Before every commit, scan for the first app's
name and domain words:

```bash
git ls-files | grep -v "package-lock\|CLAUDE.md\|CHANGELOG\|^registry/apps.json" | xargs grep -il "tinnitus\|tagg\b\|concert\|festival\|venue\|attended\|immich\|jimbo\.backup\|jimbobackup\|jimbo-backup\|servarr\|gluetun\|qbittorrent\|prowlarr\|sonarr\|radarr\|slskd\|mullvad\|wireguard\|tailscale\|navidrome\|plex-dj\|plexdj\|traqfreq\|scrobbl\|musicbrainz\|last\.fm"
```

It must print nothing. Add an app's words to it when a new app adopts jimbo.ui.
`registry/apps.json` is the one exception: it names the apps (names and
repos only, never code), so the scan skips it.

## Layout

| Path | What | Rule |
| --- | --- | --- |
| `foundation/` | Theme engine, templates, `globals.css` (the Tailwind 4 theme and the one token mapping onto shadcn's variables), the shadcn/ui primitives in `src/components/ui/` (with jimbo's edits), `ColorPicker`, `cn`, gestures | Copied verbatim into apps on every update — never holds app values, never edited in apps |
| `starter/` | `brand.config.ts`, `tokens.css`, `favicon.svg` | Copied once into a new app, then app-owned |
| `reference/` | Generic kit composed from the primitives (`kit.tsx` plus `forms`, `overlays`, `feedback`, `data`), `AppShell`, `HeaderTitle`, `MapView`, the jimbo-ui config section (`JimboConfigPage` + `routes/config/`), the archetypes (`archetypes/catalogue.tsx`, `dashboard.tsx`, `status.tsx`), `useBrand`, `index.html` | Apps adapt wiring only (J3); new things come by PR (J4) |
| `registry/` | `apps.json` (the apps: name, repo, registered) and `components.json` (jimbo-ui's catalogue: shared components and generic candidates) | An app's details live only in its own `jimbo-ui.json`; `scripts/inventory.mjs` puts them together |
| `showcase/` | Demo app assembled from reference → foundation → starter → `showcase/overrides/`; holds shadcn's `components.json` (never shipped) | Published as a private page each release |
| `scripts/` | `inventory.mjs` (registry report), `tokens.mjs` (an app's `tokens.css`), `contrast.mjs` (template contrast report), `versions.mjs` (versions agree), `releases.mjs` (`releases.json` from the changelog), `build-zip.sh` (claude.ai upload), `shadcn-add.mjs` (add a primitive to foundation), `migrate-0.18.mjs` (apps' codemod for the shadcn update) | |
| `hooks/` | `hooks.json` + `check-version.mjs`: tells an app's session when it's behind the installed release | |
| `skills/jimbo-ui/` | `rulebook.md` (every rule, numbered — it decides), `SKILL.md` (core rules + workflows), `guide.md` (each rule explained) | New rules go in the rulebook first, next number in their group |
| `.claude-plugin/` | `plugin.json` and `marketplace.json` | Versions must match |

jimbo.ui is binding for apps: they use its shadcn components and tokens
only, never restyle them, and get anything new by PR to this repo (rules
J1–J6, guide section 14). Every app has the jimbo-ui config page.

Brand decisions so far: two to four source colours (accent and background
always; highlight and support set or inferred), each with lighter and darker
shades; coloured shapes flat (no gloss or glows); built on shadcn/ui (Radix,
Tailwind 4) with one token mapping (the theme's accent is `primary`);
flat and modern — solid surfaces, hairline borders, no shadows or blur on
components (overlays get one `shadow-md`), depth from surface steps and the
backdrop; circles
always flat, side by side, at fixed sizes — no orbs; softly rounded corners, not pills; sans, mono or serif type
for headings and body;
circles of the theme colours as a motif (or another flat shape the theme
picks: triforce, sparkles, stars…); backdrops still or slowly moving; the
URL holds the view (route plus tabs, filters and searches as params); each look once, in light, mid and
dark (made from its own colours where it wasn't written); templates in
Everyday, Holidays, Countries, Provinces, Games, Brands and Sports categories
(team, flag, game and company themes from real colours, via `scripts/template-from-colours.mjs`);
backdrops in Abstract, Geo, Vintage and Texture groups; no brand colour white or grey;
the page is a light, mid or dark neutral with a faint accent tint (theme colours on the nav, controls, data, badges and the backdrop);
buttons, the active tab and the dock in a deep colour with white text, heroes in a style the theme picks (blur, plain, card, band), the top bar deep on light pages (or page, deep or a deep gradient, as the theme picks), the bright accent for small marks; body copy sans or mono, no overly wide faces; coloured text in each colour's ink (4.5:1);
no logo — the brand is the app's name as header text (`HeaderTitle`), with a
dot in the accent; the favicon is the only graphic (one motif shape in the
accent on the page colour); a theme has up to four colours, often fewer —
brand looks use only the colours on that brand's own site.

## Running and checking

- Showcase: `npm --prefix showcase install` once, then the **jimbo-ui-showcase**
  launch config (port 4455) or `npm --prefix showcase run dev`. It has Home (looks to
  step through and every component) and Settings tabs, with the
  jimbo-ui config section under Settings; theme changes are saved in the browser. With
  Docker: `docker compose up --build` (built app, port 4460) or
  `docker compose --profile dev up` (live reload, port 4461). It doubles as a
  playground: Settings → jimbo-ui config → Theme → *Share this look* exports a theme file, brand.config
  line or tokens.css for an app.
- Screens: `npm --prefix showcase run test:screens` (Playwright: every Style
  guide section at 375 px in a light, a mid and a dark look; the first run
  writes local baselines in `showcase/tests/__screens__/`, not committed —
  run on main first, then on a change, to see what moved). `npx playwright
  install chromium` once.
- Backdrops: `npm --prefix showcase run test:backdrops` (slow: every look under every
  pattern; body, muted and subtle text ≥ 4.5:1 over the backdrop's brightest
  and darkest 5%). Run after changing `backdropCss` or the text colours.
  `test:screens` also runs `tests/host.spec.ts` (a host's body styles must
  not reach the app).
- Typecheck: `npm --prefix showcase run typecheck` (assembles `.jimbo/` and
  checks the showcase plus all reference and foundation code).
- Contrast: `node scripts/contrast.mjs --check` must pass for every template
  after any change to `theme.ts` or `themes.ts`.
- Plugin manifests: `claude plugin validate --strict .`
- Versions: `node scripts/versions.mjs` (manifests, `foundation/src/lib/jimbo.ts`, SKILL.md, CHANGELOG agree; each release's number fits its **Update** type; `releases.json` current — `node scripts/releases.mjs` rewrites it). `--next` gives the next version.
- Registry: `node scripts/inventory.mjs` (each app's pushed `jimbo-ui.json` via `gh`, checkouts in `~/Development` or `JIMBO_APPS_DIRS` for code checks; `--json` for the assembled registry)
- Check UI at phone width (375 px) in a dark, a mid and a light template.

## Releasing

Follow "change and release the guidelines" in `skills/jimbo-ui/SKILL.md`. In short:

1. Update `skills/jimbo-ui/guide.md` (and its "Change log of this guide") and
   `SKILL.md` if a rule or workflow changed.
2. Add a `CHANGELOG.md` entry (Keep a Changelog sections and **Apps must**)
   with an **Update:** line — breaking, feature or fix. The number follows
   Semantic Versioning read for 0.x and says what an update takes:
   breaking (apps change their own code) = next 0.MINOR, feature or fix
   (drop-in) = next 0.x.PATCH; `node scripts/versions.mjs --next` gives it.
   1.0.0 only when Ryan calls it stable (then MAJOR / MINOR / PATCH). Record
   work under "Unreleased" as you go; don't number or tag anything until
   Ryan asks for a release, and never change a released number.
3. Bump `version` in both `.claude-plugin` files, `foundation/src/lib/jimbo.ts` and the "This is jimbo.ui"
   line in `SKILL.md`. Start the changelog entry with a one-line summary (the
   session-start check shows it to apps).
4. Run the checks above, commit, `claude plugin tag .` (creates
   `jimbo-ui--v<version>`).
5. Push (`git push --follow-tags`) **only when Ryan asks**.
6. `scripts/build-zip.sh` for claude.ai.
7. Republish the showcase: `npm --prefix showcase run build`, then publish
   `showcase/dist/page.html` with the Artifact tool to the existing page —
   pass `url: https://claude.ai/artifact/F4KAFYCkxZGZB7zKdaWjWC` (never create
   a second page), `files` mapping each `assets/<file>` to
   `showcase/dist/assets/<file>`, and `null` for the previous asset files
   (list them with the Artifact tool's `scope: "files"`). Copy the files to the
   session's scratchpad first if the publisher refuses paths outside it.
8. Tell Ryan to refresh the plugin (`claude plugin marketplace update jimbo-ui`,
   then `claude plugin update jimbo-ui@jimbo-ui`, restart) and re-upload the
   zip to claude.ai if he uses it there.

## Working style

- The pilot app is **Tinnitus A Go Go** (the first app on jimbo.ui, which it
  was split out of). Try new patterns there first, then bring them back
  generic. Its name stays out of everything but this file and the changelog.
  Its colours are two templates: **Volt** (its current default) and **Pilot**
  (its original palette from its first commit: lime `#A8FF3E`, hot pink
  `#FF3D6E`, cyan `#3DFFE8` on `#141416`; it also had orange `#FF8C3A`, a
  fifth colour a theme can't hold).
- When starting an app, ask which archetype fits; when building UI in an
  app, ask which existing component to use for each feature or section (the
  archetypes and component menu, guide section 9) before building.

- Plain, short copy; sentence case; the guide's voice rules apply to docs too.
- Keep `CHANGELOG.md`, `guide.md`'s change log and `README.md` in step with
  every meaningful change, in the same commit.
- Commit when work is done; push only when asked.
- Apps that use jimbo.ui each have a `jimbo-ui.json` at their repo root.
  Updating an app happens in that app's own session, not here.

This repo's docs and roadmap live in the Obsidian vault, `/Volumes/jimbos-sloppydrive/obsidian/vaults/jimbo` (on the Mac mini's drive):
the note `Plugins and standards/jimbo-ui.md` (Features, User guide, Upkeep, Roadmap, Key decisions, Related) and the detail in `Reference/jimbo-ui/`.
When a change affects a feature, how something is used, how it's deployed, the roadmap or a key decision, update the note in the same
piece of work and set its `reviewed` date; put the full reasoning, architecture and integrations in the reference docs. Write the note
for the person using it, not as a changelog. If the drive isn't mounted, say the note still needs updating; never create the path.
`jimbo-explain.json` is left over from the retired jimbo-explain: don't update it, and don't recreate `docs/explain/`.
