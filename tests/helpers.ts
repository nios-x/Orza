import AxeBuilder from "@axe-core/playwright"
import { expect, type Page } from "@playwright/test"

import { componentDocs } from "../lib/docs/components"
import type { DemoDoc } from "../lib/docs/types"

export type Theme = "dark" | "light"
export const themes: Theme[] = ["dark", "light"]

/** Every documented demo, flattened. */
export const allDemos = componentDocs.flatMap((doc) => doc.demos.map((demo) => ({ doc, demo })))

/** Sets the stored theme before any page script runs (see lib/theme.ts). */
export async function useTheme(page: Page, theme: Theme) {
  if (theme === "light") {
    await page.addInitScript(() => localStorage.setItem("orza-theme", "light"))
  }
}

export async function gotoDemo(page: Page, component: string, demo: string, theme: Theme) {
  await useTheme(page, theme)
  await page.goto(`/preview/${component}/${demo}`)
  await page.locator("[data-preview]").waitFor()
  if (theme === "light") await expect(page.locator("html")).toHaveClass(/\blight\b/)
}

/** Puts a demo into the state its docs describe, such as an open tooltip. */
export async function interact(page: Page, demo: DemoDoc) {
  if (!demo.interact) return
  const target = page.locator(`[data-preview] ${demo.interact.selector}`).first()
  if (demo.interact.action === "focus") {
    await page.keyboard.press("Tab")
    await expect(target).toBeFocused()
  } else if (demo.interact.action === "click") {
    await target.click()
  } else {
    await target.hover()
  }
  // Let enter animations settle.
  await page.waitForTimeout(400)
}

/** WCAG 2.2 A and AA. */
export async function expectNoAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze()
  const summary = results.violations.map(
    (v) => `${v.id} (${v.impact}): ${v.help}\n    ${v.nodes.map((n) => n.target.join(" ")).join("\n    ")}`
  )
  expect(summary, summary.join("\n")).toEqual([])
}
