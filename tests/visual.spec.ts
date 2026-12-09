import { expect, test } from "@playwright/test"

import { allDemos, gotoDemo, interact, themes } from "./helpers"

// Definition of done, checks 5 and 8: every demo, in both themes.
test.use({ viewport: { width: 800, height: 520 }, reducedMotion: "reduce" })

for (const { doc, demo } of allDemos) {
  for (const theme of themes) {
    test(`${doc.slug}/${demo.slug} (${theme})`, async ({ page }) => {
      // Deck blocks are full-width sections: shoot them at desktop width,
      // with the viewport as tall as the block so on-scroll reveals run.
      if (doc.kind === "block") await page.setViewportSize({ width: 1280, height: 800 })
      await gotoDemo(page, doc.slug, demo.slug, theme)
      if (doc.kind === "block") {
        const height = await page.locator("[data-preview]").evaluate((el) => Math.ceil(el.getBoundingClientRect().height))
        await page.setViewportSize({ width: 1280, height })
        await page.waitForTimeout(400)
      }
      await interact(page, demo)
      await expect(page).toHaveScreenshot(`${doc.slug}-${demo.slug}-${theme}.png`)
    })
  }
}
