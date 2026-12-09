// Copies orza's design tokens from app/globals.css into the `theme` item of
// registry.json, so the CSS file stays the single source of truth.
//
// It also checks that lib/orza-utils.ts registers every text, shadow and ease
// token, because cn() mis-merges any custom token it does not know about.
//
// Run through `pnpm registry:build`.

import { readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const read = (file) => readFileSync(path.join(root, file), "utf8")

/** Top-level CSS blocks keyed by their prelude, e.g. ":root" or "@theme inline". */
function topLevelBlocks(source) {
  const css = source.replace(/\/\*[\s\S]*?\*\//g, "")
  const blocks = new Map()
  let depth = 0
  let preludeStart = 0
  let bodyStart = 0
  let prelude = ""

  for (let i = 0; i < css.length; i++) {
    const ch = css[i]
    if (ch === "{") {
      if (depth === 0) {
        prelude = css.slice(preludeStart, i).trim().split(/;\s*/).pop()
        bodyStart = i + 1
      }
      depth++
    } else if (ch === "}") {
      depth--
      if (depth === 0) {
        if (blocks.has(prelude)) throw new Error(`Duplicate top-level block: ${prelude}`)
        blocks.set(prelude, css.slice(bodyStart, i))
        preludeStart = i + 1
      }
    } else if (ch === ";" && depth === 0) {
      preludeStart = i + 1
    }
  }
  return blocks
}

/** Flat declarations of a block body, in source order. */
function declarations(body) {
  return body
    .split(";")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const colon = line.indexOf(":")
      if (colon === -1) throw new Error(`Cannot parse declaration: ${line}`)
      return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()]
    })
}

function requireBlock(blocks, prelude) {
  const body = blocks.get(prelude)
  if (body === undefined) throw new Error(`app/globals.css has no top-level "${prelude} { }" block`)
  return declarations(body)
}

const blocks = topLevelBlocks(read("app/globals.css"))

// `--color-*: initial` style resets clear Tailwind's defaults on this site;
// never push them into someone else's project.
const themeDecls = requireBlock(blocks, "@theme inline").filter(([name]) => !name.endsWith("-*"))
const rootDecls = requireBlock(blocks, ":root")
const darkDecls = requireBlock(blocks, ".dark")

// --- Check cn() knows every custom token ---------------------------------

const utilsSource = read("lib/orza-utils.ts")
const listIn = (key) => {
  const match = utilsSource.match(new RegExp(`\\b${key}:\\s*\\[([^\\]]*)\\]`))
  if (!match) throw new Error(`lib/orza-utils.ts: no "${key}: [...]" list`)
  return new Set([...match[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]))
}

const problems = []
for (const group of ["text", "shadow", "ease"]) {
  const known = listIn(group)
  const tokens = themeDecls
    .map(([name]) => name.match(new RegExp(`^--${group}-([a-z0-9-]+)$`))?.[1])
    .filter((token) => token && !token.includes("--"))
  for (const token of tokens) {
    if (!known.has(token)) problems.push(`${group}-${token} is in globals.css but not in orzaTokens.${group}`)
  }
  for (const token of known) {
    if (!tokens.includes(token)) problems.push(`orzaTokens.${group} lists "${token}", which globals.css does not define`)
  }
}
if (problems.length > 0) {
  console.error("Token lists are out of step:\n  " + problems.join("\n  "))
  process.exit(1)
}

// --- Write the theme item -------------------------------------------------

const registryPath = path.join(root, "registry.json")
const registry = JSON.parse(readFileSync(registryPath, "utf8"))
const theme = registry.items.find((item) => item.name === "theme")
if (!theme) throw new Error('registry.json has no item named "theme"')

theme.cssVars = {
  theme: Object.fromEntries(themeDecls.map(([name, value]) => [name.replace(/^--/, ""), value])),
}
// @keyframes orza-* → { "@keyframes orza-x": { "from": { "opacity": "0" } } }
const keyframes = Object.fromEntries(
  [...blocks]
    .filter(([prelude]) => /^@keyframes orza-[a-z0-9-]+$/.test(prelude))
    .map(([prelude, body]) => [
      prelude,
      Object.fromEntries([...topLevelBlocks(body)].map(([step, decls]) => [step, Object.fromEntries(declarations(decls))])),
    ])
)

// @utility text-iris { ... } → { "@utility text-iris": { "background-image": "..." } }
const utilities = Object.fromEntries(
  [...blocks].filter(([prelude]) => prelude.startsWith("@utility ")).map(([prelude, body]) => [prelude, Object.fromEntries(declarations(body))])
)

theme.css = {
  ":root": Object.fromEntries(rootDecls),
  ".dark": Object.fromEntries(darkDecls),
  ...utilities,
  ...keyframes,
}

writeFileSync(registryPath, JSON.stringify(registry, null, 2) + "\n")
console.log(
  `Synced ${themeDecls.length} theme, ${rootDecls.length} :root, ${darkDecls.length} .dark declarations, ${Object.keys(utilities).length} utilities and ${Object.keys(keyframes).length} keyframes into registry.json`
)
