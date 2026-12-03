// llms.txt: a plain-text map of the site for language-model crawlers, built
// from src/families.ts so it follows the site without a second list to edit.
import { families } from "../families";
import { suite } from "../data/suite";

const site = "https://exuber.kvasilopoulos.com";

export function GET() {
  const lines = [
    "# exuber",
    "",
    "> Recursive right-tailed unit root tests (ADF, SADF, GSADF, BSADF; Phillips, Shi and Yu 2015) for detecting explosive dynamics and bubbles in time series, in R, Python and C++. Each method is replicated against its source paper.",
    "",
    "## Packages",
    "",
    ...suite.map((s) => `- [${s.name}](${s.href}): ${s.lang}. ${s.description}`),
    "",
    "## Method families",
    "",
    ...families.map((f) => `- [${f.label}](${site}/${f.slug}): ${f.question} ${f.blurb}`),
    "",
    "## Reference",
    "",
    `- [Function reference](${site}/reference): every exported function with usage, arguments and examples.`,
    `- [Replication record](${site}/replication): the source paper's numbers, ours, and the script behind each.`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
