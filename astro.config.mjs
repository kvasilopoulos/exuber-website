import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeLinks from "./src/rehype-links.mjs";
import { redirects } from "./src/redirects.mjs";
import { panelTheme } from "./src/shiki-theme.mjs";

export default defineConfig({
  site: "https://exuber.kvasilopoulos.com",
  // The guide and replication sections became family pages; see src/redirects.mjs.
  redirects,
  // Sitemap URLs match the canonical form: no trailing slash (see Base.astro).
  integrations: [
    sitemap({
      filter: (page) => !/\/404\/?$/.test(page),
      serialize: (item) => ({ ...item, url: item.url.replace(/(.)\/$/, "$1") }),
    }),
  ],

  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex, rehypeLinks],
    // Astro ships Shiki. github-light, darkened where its colours fail on the
    // panel background that global.css sets (src/shiki-theme.mjs). <Code> in
    // .astro files defaults to github-dark, so each passes the theme too.
    shikiConfig: { theme: panelTheme, wrap: false },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
