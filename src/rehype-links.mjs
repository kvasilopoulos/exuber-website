// Rewrites old internal links in rendered markdown to their current paths,
// so the vendored content (do not hand-edit) needs no change when routes move.
import { currentHref } from "./redirects.mjs";

export default function rehypeLinks() {
  const walk = (node) => {
    if (node.type === "element" && node.tagName === "a" && typeof node.properties?.href === "string") {
      node.properties.href = currentHref(node.properties.href);
    }
    node.children?.forEach(walk);
  };
  return walk;
}
