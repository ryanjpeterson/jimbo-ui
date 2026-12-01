/** The showcase's brand settings (an app's own copy of this file is app-owned). */
import type { Theme } from "./theme";

export const BRAND = {
  name: "jimbo.ui",
  defaultTheme: { accent: "#A8FF3E", highlight: "#FF3D6E", background: "#141416", support: "#2EC5FF" } satisfies Theme,
  storagePrefix: "jimbo-showcase",
  /** Demo section colours (C9): an app whose sections each carry a colour lists them here, up to eight. */
  sections: ["#D7261E", "#1E4FD7", "#0F7A3E", "#6D3FC9", "#B0126E", "#7A5230"],
};
