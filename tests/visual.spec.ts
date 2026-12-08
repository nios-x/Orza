import { expect, test } from "@playwright/test"

import { allDemos, gotoDemo, interact, themes } from "./helpers"

// Definition of done, checks 5 and 8: every demo, in both themes.
test.use({ viewport: { width: 800, height: 520 }, reducedMotion: "reduce" })

for (const { doc, demo } of allDemos) {
  for (const theme of themes) {
    test(`${doc.slug}/${demo.slug} (${theme})`, async ({ page }) => {
      await gotoDemo(page, doc.slug, demo.slug, theme)
      await interact(page, demo)
      await expect(page).toHaveScreenshot(`${doc.slug}-${demo.slug}-${theme}.png`)
    })
  }
}
