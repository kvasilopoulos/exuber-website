// The header: Get started, two menus built from the family sections in
// src/families.ts (Methods and Workflow), the replication record, and then the
// reference. Active state is derived from the pathname.
import { families, menuGroups } from "./families";

export const menus = (["Methods", "Workflow"] as const).map((label) => ({ label, groups: menuGroups(label) }));

export const primary = [
  { href: "/start", label: "Get started" },
  { href: "/replication", label: "Replication" },
];

/** Every family as a flat link list, for the footer and the 404 page. */
export const links = families.map((f) => ({ href: `/${f.slug}`, label: f.label }));

export const utility = [{ href: "/reference", label: "Reference" }];

export const repo = "https://github.com/kvasilopoulos/exuber";

export const isActive = (pathname: string, href: string) => {
  const p = pathname.replace(/\/$/, "") || "/";
  return p === href || p.startsWith(href + "/");
};
