// github-light, adjusted for the panel colour that global.css puts behind every
// code block (#efede7). The theme was made for white, and five of its token
// colours (orange, red, comment grey, green, teal) fall below 4.5:1 on the
// panel. Each such colour is darkened, keeping its hue, until it passes.
// astro.config.mjs and every <Code> component use this theme.
import { bundledThemes } from "shiki";

const PANEL = "#efede7";
const MIN = 4.6;

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const luminance = (c) =>
  c
    .map((v) => v / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (c) => (luminance(rgb(PANEL)) + 0.05) / (luminance(c) + 0.05);
const hex = (c) => "#" + c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");

function darken(color) {
  if (!/^#[0-9a-f]{6}$/i.test(color)) return color;
  let c = rgb(color);
  while (contrast(c) < MIN) c = c.map((v) => v * 0.97);
  return hex(c);
}

const base = (await bundledThemes["github-light"]()).default;

export const panelTheme = {
  ...base,
  name: "github-light-panel",
  tokenColors: base.tokenColors.map((t) =>
    t.settings?.foreground ? { ...t, settings: { ...t.settings, foreground: darken(t.settings.foreground) } } : t,
  ),
};
