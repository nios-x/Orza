import { test } from "@playwright/test"

import { componentDocs } from "../lib/docs/components"
import { allDemos, expectNoAxeViolations, gotoDemo, interact, themes, setTheme } from "./helpers"

// Definition of done, check 3: axe finds no violations, in both themes,
// including the open state of overlays.
for (const { doc, demo } of allDemos) {
  for (const theme of themes) {
    test(`axe: ${doc.slug}/${demo.slug} (${theme})`, async ({ page }) => {
      await gotoDemo(page, doc.slug, demo.slug, theme)
      await interact(page, demo)
      await expectNoAxeViolations(page)
    })
  }
}

const pages = ["/", "/docs", "/docs/theming", "/components", "/blocks", ...componentDocs.map((doc) => `/components/${doc.slug}`)]

for (const path of pages) {
  for (const theme of themes) {
    test(`axe: page ${path} (${theme})`, async ({ page }) => {
      await setTheme(page, theme)
      await page.goto(path)
      await expectNoAxeViolations(page)
    })
  }
}
