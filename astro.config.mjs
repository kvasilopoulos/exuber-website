import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeLinks from "./src/rehype-links.mjs";
import { redirects } from "./src/redirects.mjs";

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
    // Astro ships Shiki; a light theme to sit on the white ground (<Code> in
    // .astro files defaults to github-dark, so each passes theme too). The panel
    // background is overridden in global.css so it matches the palette.
    shikiConfig: { theme: "github-light", wrap: false },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
