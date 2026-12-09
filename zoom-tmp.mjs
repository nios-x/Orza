import { chromium } from "@playwright/test"
const [out, theme, ...paths] = process.argv.slice(2)
const browser = await chromium.launch()
const context = await browser.newContext({ viewport: { width: 640, height: 300 }, deviceScaleFactor: 2, reducedMotion: "no-preference" })
const page = await context.newPage()
await page.goto("http://localhost:3200/")
await page.evaluate((t) => localStorage.setItem("orza-theme", t), theme)
for (const p of paths) {
  await page.goto("http://localhost:3200" + p.split("@")[0])
  await page.waitForTimeout(700)
  if (p.includes("@hover:")) { await page.locator(p.split("@hover:")[1]).first().hover(); await page.waitForTimeout(500) }
  const box = await page.locator("[data-preview]").boundingBox()
  await page.screenshot({ path: `${out}/${p.replace(/[^a-z0-9]+/gi, "_")}-${theme}.png`, clip: { x: 0, y: Math.max(0, box.y + box.height / 2 - 150), width: 640, height: 300 } })
}
await browser.close()
