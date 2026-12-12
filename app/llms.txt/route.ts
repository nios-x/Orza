import { componentDocs } from "@/lib/docs/components"
import { families } from "@/lib/docs/families"
import { installCommand } from "@/lib/docs/prompt"
import { site } from "@/lib/docs/site"

// llms.txt (https://llmstxt.org): every orza component with its install
// command, generated from the same docs data as the site, so it cannot drift.
// Prerendered at build time; it reads no request data.

export function GET() {
  const sections = families
    .map((family) => {
      const docs = componentDocs.filter((doc) => doc.family === family.slug)
      if (docs.length === 0) return null
      const lines = docs.map(
        (doc) =>
          `- [${doc.name}](${site.url}/components/${doc.slug}): ${doc.description} Install: \`${installCommand(doc)}\``
      )
      return [`## ${family.number} / ${family.name}: ${family.summary}`, "", ...lines].join("\n")
    })
    .filter(Boolean)

  const body = [
    "# orza",
    "",
    "> Monochrome, motion-first React components and landing-page blocks for Rwaft. Install them with the shadcn CLI; the source lands in your project and is yours to change.",
    "",
    "Setup: add the registry to components.json once, then add anything by name.",
    "",
    "```json",
    `{ "registries": { "@orza": "${site.url}/r/{name}.json" } }`,
    "```",
    "",
    "Every item also installs from its URL with no setup: `npx shadcn@latest add " + site.url + "/r/<name>.json`.",
    "Installing any item brings orza's theme tokens (light by default, `dark` class for dark) and `lib/orza-utils.ts`.",
    `Each component page has a Copy prompt button with usage, props and design rules for coding agents. An MCP server at ${site.url}/mcp lists, searches and returns components.`,
    "",
    ...sections.flatMap((section) => [section as string, ""]),
    "## Docs",
    "",
    `- [Installation](${site.url}/docs#installation): set up the @orza registry.`,
    `- [Theming](${site.url}/docs/theming): every token in both themes, and how to change the accent.`,
    `- [For agents](${site.url}/docs#agents): Copy prompt, llms.txt and the MCP server.`,
    `- [Registry index](${site.url}/r/registry.json): every item as shadcn registry JSON.`,
    `- [Source](${site.github}): MIT licensed.`,
    "",
  ].join("\n")

  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } })
}
