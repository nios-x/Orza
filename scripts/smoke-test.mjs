// Install smoke test (definition of done, check 6).
//
// Scaffolds fresh Next.js and Vite apps with the shadcn CLI, points their
// components.json at a locally served copy of public/r, installs orza items
// with `shadcn add @orza/...`, renders Button and Badge, and builds each app.
//
// Usage:
//   pnpm registry:build
//   node scripts/smoke-test.mjs [--template next|vite] [--items button,badge] [--keep]
//
// The shadcn CLI comes from this repo's devDependencies, so CI is pinned.

import { spawn } from "node:child_process"
import fs from "node:fs"
import http from "node:http"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const args = process.argv.slice(2)
const flag = (name) => {
  const i = args.indexOf(`--${name}`)
  return i === -1 ? undefined : args[i + 1]
}
const keep = args.includes("--keep")
const templates = flag("template") ? [flag("template")] : ["next", "vite"]

const publicDir = path.join(root, "public")
const builtRegistry = path.join(publicDir, "r", "registry.json")
if (!fs.existsSync(builtRegistry)) {
  console.error("public/r is missing. Run `pnpm registry:build` first.")
  process.exit(1)
}

// Every installable item unless --items narrows it. theme and utils arrive
// as registryDependencies.
const registry = JSON.parse(fs.readFileSync(path.join(root, "registry.json"), "utf8"))
const installable = registry.items
  .filter((item) => ["registry:ui", "registry:component", "registry:block"].includes(item.type))
  .map((item) => item.name)
const items = flag("items") ? flag("items").split(",") : installable
for (const item of items) {
  if (!installable.includes(item)) throw new Error(`Unknown registry item: ${item}`)
}

// One colour from the theme, to check that the theme arrived. Read from the
// registry, so changing the colour does not break this test.
const sail = registry.items.find((item) => item.name === "theme").css[":root"]["--sail"]
if (!sail) throw new Error("The theme item in registry.json has no --sail")

// Async on purpose: the registry server runs in this process, so the event
// loop must stay free while the CLI fetches from it.
function run(command, cwd) {
  console.log(`\n$ ${command}\n  (in ${cwd})`)
  return new Promise((resolve, reject) => {
    const child = spawn(command, {
      cwd,
      shell: true,
      stdio: ["ignore", "inherit", "inherit"],
      env: { ...process.env, CI: "1" },
    })
    child.on("error", reject)
    child.on("exit", (code) => (code === 0 ? resolve() : reject(new Error(`Command failed (${code}): ${command}`))))
  })
}

function serve(dir) {
  const server = http.createServer((req, res) => {
    const file = path.join(dir, decodeURIComponent(new URL(req.url, "http://localhost").pathname))
    if (!file.startsWith(dir) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404)
      res.end("not found")
      return
    }
    res.writeHead(200, { "content-type": "application/json" })
    fs.createReadStream(file).pipe(res)
  })
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve(server)))
}

function assertFile(file, pattern) {
  if (!fs.existsSync(file)) throw new Error(`Expected file: ${file}`)
  if (pattern && !pattern.test(fs.readFileSync(file, "utf8"))) {
    throw new Error(`${file} does not match ${pattern}`)
  }
}

const shadcn = "pnpm exec shadcn"
const server = await serve(publicDir)
const registryUrl = `http://127.0.0.1:${server.address().port}/r/{name}.json`
const workDir = fs.mkdtempSync(path.join(os.tmpdir(), "orza-smoke-"))
const failures = []

for (const template of templates) {
  const name = `smoke-${template}`
  const app = path.join(workDir, name)
  try {
    // Next uses shadcn's default Base UI preset and Vite the Radix preset, so
    // both component bases are covered.
    const base = template === "vite" ? "-b radix " : ""
    await run(`${shadcn} init -t ${template} -n ${name} ${base}-d --no-monorepo -c "${workDir}"`, root)

    const configPath = path.join(app, "components.json")
    const config = JSON.parse(fs.readFileSync(configPath, "utf8"))
    config.registries = { ...config.registries, "@orza": registryUrl }
    fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n")

    await run(`${shadcn} add ${items.map((item) => `@orza/${item}`).join(" ")} -y -o -c "${app}"`, root)

    const src = template === "next" ? app : path.join(app, "src")
    const css = template === "next" ? path.join(app, "app", "globals.css") : path.join(src, "index.css")
    assertFile(path.join(src, "lib", "orza-utils.ts"), /createCn/)
    assertFile(css, new RegExp(`--sail:\\s*${sail}`))
    assertFile(css, /\.dark\s*\{/)
    // UI files land in components/ui; block files name their target
    // (components/blocks/x.tsx), which matches the imports the CLI rewrites.
    for (const item of items) {
      for (const file of registry.items.find((entry) => entry.name === item).files) {
        const target = file.target ?? path.join("components", "ui", path.basename(file.path))
        assertFile(path.join(src, target))
      }
    }

    // Render real components on orza tokens, so the build has to compile and
    // style them. With a narrowed --items, only the tokens are checked.
    const withButton = items.includes("button")
    const withBadge = items.includes("badge")
    const page = [
      ...(withButton ? ['import { Button } from "@/components/ui/button"'] : []),
      ...(withBadge ? ['import { Badge } from "@/components/ui/badge"'] : []),
      "",
      `export default function ${template === "next" ? "Page" : "App"}() {`,
      "  return (",
      '    <main className="flex items-center gap-3 bg-background p-6 text-primary">',
      '      <p className="text-label-md text-secondary">smoke test</p>',
      withButton ? '      <Button variant="flare">Deploy</Button>' : '      <span className="bg-primary text-on-primary">ok</span>',
      ...(withBadge ? ['      <Badge variant="success" dot>Ready</Badge>'] : []),
      "    </main>",
      "  )",
      "}",
      "",
    ].join("\n")
    fs.writeFileSync(template === "next" ? path.join(app, "app", "page.tsx") : path.join(src, "App.tsx"), page)

    await run("pnpm run build", app)

    const outDir = template === "next" ? path.join(app, ".next") : path.join(app, "dist")
    const cssFiles = fs
      .readdirSync(outDir, { recursive: true })
      .filter((file) => String(file).endsWith(".css"))
      .map((file) => fs.readFileSync(path.join(outDir, String(file)), "utf8"))
      .join("\n")
    for (const rule of [/\.bg-primary\b/, /\.text-label-md\b/]) {
      if (!rule.test(cssFiles)) throw new Error(`Built CSS has no ${rule.source.replace(/\\/g, "")} rule`)
    }

    console.log(`\n✔ ${template}: installed ${items.join(", ")} and built`)
  } catch (error) {
    console.error(`\n✘ ${template}: ${error.message}`)
    failures.push(template)
  }
}

server.close()
if (keep) console.log(`\nKept apps in ${workDir}`)
else fs.rmSync(workDir, { recursive: true, force: true })

if (failures.length > 0) {
  console.error(`\nSmoke test failed for: ${failures.join(", ")}`)
  process.exit(1)
}
console.log("\nSmoke test passed")
