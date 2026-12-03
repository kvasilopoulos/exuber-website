// The site is organised by method family. Each family page has three tabs:
// Guide (how to run the methods), Functions (the reference entries) and
// Replication (the validation note). This file is the only place that says
// which guide page, replication note and pkgdown groups belong to a family;
// the header, the home page and the family routes all read it.
import reference from "./data/reference.json";

export type Tab = "guide" | "methodology" | "functions" | "replication";

export interface Family {
  slug: string;
  label: string;
  question: string;
  blurb: string;
  /** Guide pages in reading order. The first one is the family's landing page. */
  guide: { href: string; label: string; id?: string }[];
  /** Page of a Methodology tab, for a family whose theory needs more than the guide. */
  methodology?: string;
  /** Id of the note in src/content/methodology, when the tab is generated rather than hand-written. */
  methodologyNote?: string;
  /** Id of the note in src/content/replication. */
  replication: string;
  /** pkgdown groups, or one subtitle of a group, whose functions belong here. */
  groups: { title: string; subtitle?: string }[];
}

export const families: Family[] = [
  {
    slug: "detect",
    label: "Detect",
    question: "Is there a bubble at all?",
    blurb: "Test a series for explosive behaviour with ADF, SADF, GSADF and BSADF, and simulate the critical values for your sample.",
    guide: [
      { href: "/detect", label: "Getting started" },
      { href: "/detect/critical-values", label: "Settings and critical values" },
      { href: "/detect/pipeline", label: "Results, tidying and plotting", id: "pipeline" },
    ],
    methodology: "/detect/methodology",
    replication: "speed",
    groups: [
      { title: "Recursive Augmented Dickey-Fuller" },
      { title: "Analysis", subtitle: "diagnostics()" },
      { title: "Helpers" },
    ],
  },
  {
    slug: "date",
    label: "Date",
    question: "When did it start, and when did it end?",
    blurb: "Date a bubble you already believe is there, and estimate how fast it grows.",
    guide: [{ href: "/date", label: "Dating and root inference", id: "dating" }],
    replication: "dating-and-root-inference",
    groups: [
      { title: "Analysis", subtitle: "datestamp()" },
      { title: "Analysis", subtitle: "rootstamp()" },
      { title: "Dating procedures" },
    ],
  },
  {
    slug: "volatility",
    label: "Volatility",
    question: "Is it a bubble, or only volatility?",
    blurb: "What to do when the variance of your series changes over time and the standard critical values over-reject.",
    guide: [{ href: "/volatility", label: "Volatility-robustness tests", id: "volatility-robustness" }],
    methodology: "/volatility/methodology",
    methodologyNote: "volatility-robustness",
    replication: "volatility-robustness",
    groups: [
      { title: "Heteroskedasticity-robust (time-transformed)" },
      { title: "Volatility-robust (other routes)" },
    ],
  },
  {
    slug: "monitor",
    label: "Monitor",
    question: "Is it happening right now?",
    blurb: "Watch new observations arrive and raise an alarm the first time a boundary is crossed.",
    guide: [{ href: "/monitor", label: "Real-time monitoring", id: "monitoring" }],
    replication: "monitoring",
    groups: [{ title: "Real-time monitoring" }],
  },
  {
    slug: "panel",
    label: "Panel",
    question: "Is it one market, or many?",
    blurb: "Test whether two series bubble together, and whether a bubble in one spills into another.",
    guide: [{ href: "/panel", label: "Multivariate bubble tests", id: "multivariate" }],
    replication: "multivariate",
    groups: [{ title: "Multivariate / panel bubble tests" }],
  },
  {
    slug: "alternatives",
    label: "Alternatives",
    question: "Is there a test that does not rely on the recursive ADF?",
    blurb: "Tests built on different ideas: locally best invariant, stochastic-coefficient and quantile tests.",
    guide: [{ href: "/alternatives", label: "Alternative paradigms", id: "alternatives" }],
    replication: "alternative-paradigms",
    groups: [
      { title: "Real-time monitoring", subtitle: "monitor_lbi()" },
      { title: "Real-time monitoring", subtitle: "monitor_quantile()" },
      { title: "Volatility-robust (other routes)", subtitle: "ssu_test()" },
    ],
  },
  {
    slug: "simulate",
    label: "Simulate",
    question: "What would a bubble look like?",
    blurb: "Generate bubble data to study size, power and detection delay.",
    guide: [{ href: "/simulate", label: "Simulating bubbles", id: "simulation" }],
    replication: "simulation-dgps",
    groups: [{ title: "Simulation" }],
  },
];

export const bySlug = (slug: string) => families.find((f) => f.slug === slug)!;

/** The family whose Replication tab shows this note, if any. */
export const familyOfReplication = (id: string | null | undefined) =>
  id ? families.find((f) => f.replication === id) : undefined;

type Entry = { name: string; topic: string; title: string };
type Section = { subtitle: string | null; desc: string; entries: Entry[] };

/** The family's reference entries, section by section, in pkgdown order. */
export function familySections(f: Family): { title: string; desc: string; entries: Entry[] }[] {
  return f.groups.flatMap(({ title, subtitle }) => {
    const group = reference.r.find((g) => g.title === title);
    if (!group) throw new Error(`families.ts: no pkgdown group "${title}"`);
    const sections = (group.sections as Section[]).filter((s) => !subtitle || s.subtitle === subtitle);
    if (subtitle && sections.length === 0) throw new Error(`families.ts: no subtitle "${subtitle}" in "${title}"`);
    return sections.map((s) => ({
      title: s.subtitle ?? group.title,
      desc: s.desc || (subtitle ? "" : group.desc),
      entries: s.entries,
    }));
  });
}

/** Exported functions only (no S3 methods such as tidy.radf_obj), for the short list in the rail. */
export const mainFunctions = (f: Family) =>
  familySections(f)
    .flatMap((s) => s.entries)
    .filter((e) => !e.name.includes("."));

/** Where a replication note lives: its family's Replication tab, or /replication/<id>. */
export const noteHref = (id: string) => {
  const f = familyOfReplication(id);
  return f ? `/${f.slug}/replication` : `/replication/${id}`;
};
