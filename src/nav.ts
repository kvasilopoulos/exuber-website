// The header lists the method families (src/families.ts) and then the
// reference. Active state is derived from the pathname.
import { families } from "./families";

export const links = [
  ...families.map((f) => ({ href: `/${f.slug}`, label: f.label })),
];

export const utility = [{ href: "/reference", label: "Reference" }];

export const repo = "https://github.com/kvasilopoulos/exuber";

export const isActive = (pathname: string, href: string) => {
  const p = pathname.replace(/\/$/, "") || "/";
  return p === href || p.startsWith(href + "/");
};
