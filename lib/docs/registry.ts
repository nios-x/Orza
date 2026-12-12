import fs from "node:fs"
import path from "node:path"

import registry from "@/registry.json"

import { toInstalledImports } from "./source"

export type RegistryFile = { path: string; type: string; target?: string }
export type RegistryItem = {
  name: string
  type: string
  title?: string
  dependencies?: string[]
  registryDependencies?: string[]
  files?: RegistryFile[]
}

const items = registry.items as unknown as RegistryItem[]

/** Items that are plumbing rather than components: tokens and helpers every item brings. */
export const foundationItems = ["theme", "utils", "motion", "gl"]

export function getRegistryItem(name: string) {
  return items.find((item) => item.name === name.replace(/^@orza\//, ""))
}

/** An item and every orza item it needs, each once, the item itself first. */
export function registryClosure(name: string): RegistryItem[] {
  const found = new Map<string, RegistryItem>()
  const visit = (next: string) => {
    const item = getRegistryItem(next)
    if (!item || found.has(item.name)) return
    found.set(item.name, item)
    item.registryDependencies?.forEach(visit)
  }
  visit(name)
  return [...found.values()]
}

/** The npm packages an item needs, its orza dependencies' included. */
export function npmDependencies(name: string) {
  return [...new Set(registryClosure(name).flatMap((item) => item.dependencies ?? []))].sort()
}

/** Where the shadcn CLI writes a file in a project. */
export function installTarget(file: RegistryFile) {
  if (file.target) return file.target
  if (file.type === "registry:lib") return `lib/${path.basename(file.path)}`
  return `components/ui/${path.basename(file.path)}`
}

/**
 * A registry file's source, with imports as an installed project sees them.
 * Registry files live under registry/ or lib/; naming the folder keeps the
 * bundler from tracing the whole project into the server output.
 */
export function readRegistryFile(file: RegistryFile) {
  const [folder, ...rest] = file.path.split("/")
  const full = folder === "lib" ? path.join(process.cwd(), "lib", ...rest) : path.join(process.cwd(), "registry", ...rest)
  return toInstalledImports(fs.readFileSync(full, "utf8")).trimEnd()
}
