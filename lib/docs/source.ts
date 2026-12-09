import fs from "node:fs"
import path from "node:path"

import { cacheLife } from "next/cache"
import { createCssVariablesTheme, createHighlighterCore, type HighlighterCore } from "shiki/core"
import { createJavaScriptRegexEngine } from "shiki/engine/javascript"

export type CodeLang = "tsx" | "bash" | "json" | "css"

// Colours come from --shiki-* variables, which globals.css maps to orza tokens,
// so code follows the dark and light themes.
const orzaTheme = createCssVariablesTheme({
  name: "orza",
  variablePrefix: "--shiki-",
  fontStyle: true,
})

let highlighter: Promise<HighlighterCore> | undefined

function getHighlighter() {
  highlighter ??= createHighlighterCore({
    themes: [orzaTheme],
    langs: [
      import("shiki/langs/tsx.mjs"),
      import("shiki/langs/bash.mjs"),
      import("shiki/langs/json.mjs"),
      import("shiki/langs/css.mjs"),
    ],
    engine: createJavaScriptRegexEngine(),
  })
  return highlighter
}

/** Rewrite repo import paths to what the CLI writes into a project. */
export function toInstalledImports(code: string) {
  return code.replaceAll("@/registry/orza/ui/", "@/components/ui/").replaceAll("@/registry/orza/components/", "@/components/")
}

/** A demo's source, with imports as an installed project sees them. */
export function readDemoSource(component: string, demo: string) {
  const file = path.join(process.cwd(), "components", "demos", component, `${demo}.tsx`)
  return toInstalledImports(fs.readFileSync(file, "utf8")).trimEnd()
}

/** Highlighted HTML for a code string. Cached for the life of the build. */
export async function highlight(code: string, lang: CodeLang) {
  "use cache"
  cacheLife("max")
  const shiki = await getHighlighter()
  return shiki.codeToHtml(code, { lang, theme: "orza" })
}
