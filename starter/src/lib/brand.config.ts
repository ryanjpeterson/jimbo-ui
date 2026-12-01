/**
 * This app's brand settings — the only theme values that differ between apps
 * built on jimbo-ui. Owned by the app: jimbo-ui updates never overwrite it.
 */

import type { Theme } from "./theme";

export const BRAND = {
  /** The app's name — the header text in the top bar; a dot in it takes the accent ("jimbo.ui"). */
  name: "My app",
  /** The look before an admin changes anything: accent and background, plus highlight and support or leave them inferred.
   *  Keep src/styles/tokens.css in step (jimbo-ui: scripts/tokens.mjs). */
  defaultTheme: { accent: "#A8FF3E", highlight: "#FF3D6E", background: "#141416", support: "#2EC5FF" } satisfies Theme,
  /** localStorage key prefix; index.html's pre-paint script reads `<prefix>.themeVars`. */
  storagePrefix: "myapp",
  /** Optional: a fixed colour for each of the app's sections (up to eight, #RRGGBB), the same in every look (C9).
   *  Leave it out if sections don't carry colours. Pass them to scripts/tokens.mjs with --sections=… too. */
  // sections: ["#D7261E", "#1E4FD7", "#0F7A3E"],
};
