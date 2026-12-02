// Old paths to new ones. The guide and replication sections were folded into
// the method families (see src/families.ts), so every old URL maps to a tab of
// a family page. astro.config.mjs turns this into redirect pages, and
// rehype-links.mjs rewrites the same paths inside the generated markdown, which
// is vendored from docs/ and the vignettes and still links to the old routes.
export const redirects = {
  "/guide": "/detect",
  "/guide/methodology": "/detect/methodology",
  "/guide/critical-values": "/detect/critical-values",
  "/guide/settings": "/detect/critical-values",
  "/guide/pipeline": "/detect/pipeline",
  "/guide/dating": "/date",
  "/guide/volatility-robustness": "/volatility",
  "/guide/monitoring": "/monitor",
  "/guide/multivariate": "/panel",
  "/guide/alternatives": "/alternatives",
  "/guide/simulation": "/simulate",
  "/replication/speed": "/detect/replication",
  "/replication/dating-and-root-inference": "/date/replication",
  "/replication/volatility-robustness": "/volatility/replication",
  "/replication/monitoring": "/monitor/replication",
  "/replication/multivariate": "/panel/replication",
  "/replication/alternative-paradigms": "/alternatives/replication",
  "/replication/simulation-dgps": "/simulate/replication",
  // Older moves, kept so that bookmarks from before 2026 still land.
  "/methodology": "/detect/methodology",
  "/settings": "/detect/critical-values",
  "/critical-values": "/detect/critical-values",
  "/suite": "/#suite",
};

/** Map an internal href to its current path, keeping any #fragment. */
export function currentHref(href) {
  const m = /^(\/[^#?]*?)\/?([?#].*)?$/.exec(href);
  if (!m) return href;
  const to = redirects[m[1]];
  return to ? to + (m[2] ?? "") : href;
}
