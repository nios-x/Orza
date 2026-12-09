import { getFamily } from "./families"
import { site } from "./site"
import type { ComponentDoc } from "./types"

/** Rules every orza component prompt carries, condensed from DESIGN.md. */
const designRules = [
  "Use orza tokens only (bg-background, bg-surface, text-primary, text-secondary, text-tertiary, bg-flare, shadow-hairline, rounded-md, text-label-md and so on). No hex values and no Tailwind palette colours.",
  "Flare (bg-flare / text-flare) marks the single most important action or highlight on a screen. Count Flare elements: more than two means demote the extras to primary or secondary.",
  "Structure comes from 1px hairlines (shadow-hairline) and the grid, not heavy fills or drop shadows.",
  "UI copy is sentence case, short and direct. Buttons start with a verb and use two words at most. No exclamation marks and no emoji.",
  "Keep the 2px Flare focus ring (focus-visible:outline-flare). Never remove focus styles.",
  "Respect prefers-reduced-motion: no transforms, only opacity fades of 150ms or less.",
  "The theme is dark by default; the `light` class on <html> switches to light. Check both.",
]

export function installCommand(doc: Pick<ComponentDoc, "registry">) {
  return `npx shadcn@latest add @orza/${doc.registry}`
}

/** Where an item's files live in this repo, and where the CLI installs them. */
export function itemDirs(doc: Pick<ComponentDoc, "kind">) {
  return doc.kind === "block"
    ? { source: "registry/orza/components/blocks", installed: "@/components/blocks" }
    : { source: "registry/orza/ui", installed: "@/components/ui" }
}

export function importLine(doc: Pick<ComponentDoc, "exports" | "files" | "kind">) {
  const file = doc.files[0].replace(/\.tsx?$/, "")
  return `import { ${doc.exports.join(", ")} } from "${itemDirs(doc).installed}/${file}"`
}

/** The text behind every Copy prompt button. */
export function buildPrompt(doc: ComponentDoc) {
  const family = getFamily(doc.family)
  const props = doc.props
    .map(
      (group) =>
        `${group.component}: ` +
        group.props.map((prop) => `${prop.name} (${prop.type}${prop.default ? `, default ${prop.default}` : ""})`).join("; ")
    )
    .join("\n")

  return [
    `Add the orza ${doc.name} ${doc.kind === "block" ? "block" : "component"} to this project and use it.`,
    "",
    `${doc.name} is part of orza's ${family.name} family (${family.summary.toLowerCase()}). ${doc.description}`,
    "",
    "1. Install it with the shadcn CLI:",
    `   ${installCommand(doc)}`,
    `   If components.json has no "@orza" registry, add "registries": { "@orza": "${site.url}/r/{name}.json" } first.`,
    "   This also installs orza's theme tokens and lib/orza-utils.ts (a cn() that knows orza's token names).",
    "",
    "2. Import it:",
    `   ${importLine(doc)}`,
    "",
    "3. Basic usage:",
    doc.usage
      .split("\n")
      .map((line) => `   ${line}`)
      .join("\n"),
    "",
    "Props:",
    props,
    "",
    `Rules for ${doc.name}:`,
    ...doc.rules.map((rule) => `- ${rule}`),
    "",
    "orza design rules (from DESIGN.md):",
    ...designRules.map((rule) => `- ${rule}`),
    "",
    `Docs: ${site.url}/components/${doc.slug}`,
  ].join("\n")
}
