export type FamilySlug = "hull" | "rigging" | "current" | "deck" | "signal" | "logbook"

export type Family = {
  slug: FamilySlug
  number: string
  name: string
  summary: string
}

export type PropDoc = {
  name: string
  type: string
  default?: string
  description: string
}

export type DemoDoc = {
  slug: string
  title: string
  description?: string
  /** How the screenshot test gets the demo into its interesting state. */
  interact?: { action: "focus" | "click" | "hover"; selector: string }
  /** A selector that appears once the demo has settled, such as a finished stream. */
  ready?: string
}

export type ComponentDoc = {
  slug: string
  name: string
  family: FamilySlug
  description: string
  /** Registry item name: `npx shadcn@latest add @orza/<registry>`. */
  registry: string
  /**
   * Files under registry/orza/ui, or registry/orza/components/blocks for a
   * block, for the source link and Copy prompt.
   */
  files: string[]
  /**
   * A Deck block: a full-width page section. Its previews render the bare
   * preview page in a 1280px frame scaled to fit, and it installs into
   * components/blocks.
   */
  kind?: "block"
  /** Exported names, for the import line. */
  exports: string[]
  usage: string
  demos: DemoDoc[]
  props: { component: string; description?: string; props: PropDoc[] }[]
  keyboard?: { keys: string; action: string }[]
  /** Component-specific rules for the Copy prompt, from DESIGN.md. */
  rules: string[]
  tags: string[]
  /** Built on a third-party primitive. */
  primitive?: { name: string; href: string }
  signature?: boolean
  /**
   * How the gallery tile fits a wide demo: render it `width` px wide, then
   * scale it down. The tile is inert, so scaling is only visual.
   */
  tile?: { width?: number; scale: number }
  author: string
}
