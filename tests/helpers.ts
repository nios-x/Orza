import AxeBuilder from "@axe-core/playwright"
import { expect, type Page } from "@playwright/test"

import { componentDocs } from "../lib/docs/components"
import type { DemoDoc } from "../lib/docs/types"

export type Theme = "dark" | "light"
export const themes: Theme[] = ["dark", "light"]

/** Every documented demo, flattened. */
export const allDemos = componentDocs.flatMap((doc) => doc.demos.map((demo) => ({ doc, demo })))

/** Sets the stored theme before any page script runs (see lib/theme.ts). */
export async function setTheme(page: Page, theme: Theme) {
  if (theme === "dark") {
    await page.addInitScript(() => localStorage.setItem("orza-theme", "dark"))
  }
}

export async function gotoDemo(page: Page, component: string, demo: string, theme: Theme) {
  await setTheme(page, theme)
  await page.goto(`/preview/${component}/${demo}`)
  await page.locator("[data-preview]").waitFor()
  if (theme === "dark") await expect(page.locator("html")).toHaveClass(/\bdark\b/)
}

/** Puts a demo into the state its docs describe, such as an open tooltip. */
export async function interact(page: Page, demo: DemoDoc) {
  if (demo.ready) await page.locator(`[data-preview] ${demo.ready}`).first().waitFor({ timeout: 15_000 })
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

/**
 * WCAG 2.2 A and AA. While a modal layer (an open Select or Dialog) traps
 * focus, Radix marks the page behind it aria-hidden; axe's aria-hidden-focus
 * rule does not know focus is trapped, so it is skipped for that state only.
 */
export async function expectNoAxeViolations(page: Page) {
  // Hold orza's own loops, such as Tide Text changing its word, so nothing
  // starts to fade again while axe is reading.
  await page.evaluate(() => document.documentElement.setAttribute("data-orza-paused", ""))
  // Let entrances finish first: mid-fade text has partial opacity, which axe
  // reads as low contrast. Endless loops (Beacon, Marquee) keep running.
  // Motion drives some fades from JS with inline styles, so check those too.
  await page
    .waitForFunction(
      () =>
        document
          .getAnimations()
          .every((animation) => animation.playState !== "running" || animation.effect?.getTiming().iterations === Infinity) &&
        ![...document.querySelectorAll<HTMLElement>("[style*=opacity]")].some((element) => {
          const opacity = Number(getComputedStyle(element).opacity)
          return opacity > 0 && opacity < 1
        }),
      undefined,
      { timeout: 5000, polling: 100 }
    )
    .catch(() => {})
  const modalOpen = (await page.locator("main[aria-hidden=true], body > div[aria-hidden=true]").count()) > 0
  const builder = new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
  if (modalOpen) builder.disableRules(["aria-hidden-focus"])
  const results = await builder.analyze()
  const summary = results.violations.map(
    (v) => `${v.id} (${v.impact}): ${v.help}\n    ${v.nodes.map((n) => n.target.join(" ")).join("\n    ")}`
  )
  expect(summary, summary.join("\n")).toEqual([])
}
