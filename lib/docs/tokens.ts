import fs from "node:fs"
import path from "node:path"

/**
 * orza's token values, read from app/globals.css at build time, so the
 * Theming page always shows what ships.
 */
function readBlock(css: string, selector: string) {
  const start = css.indexOf(`\n${selector} {`)
  if (start === -1) throw new Error(`globals.css has no top-level ${selector} block`)
  const body = css.slice(css.indexOf("{", start) + 1, css.indexOf("\n}", start))
  return Object.fromEntries(
    [...body.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((match) => [match[1], match[2].trim()])
  )
}

export function readTokens() {
  const css = fs.readFileSync(path.join(process.cwd(), "app", "globals.css"), "utf8").replace(/\r\n/g, "\n")
  const light = readBlock(css, ":root")
  const dark = { ...light, ...readBlock(css, ".dark") }
  return { light, dark, theme: readBlock(css, "@theme inline") }
}
