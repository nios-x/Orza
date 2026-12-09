import { chromium } from "@playwright/test"
const url = process.argv[2] ?? "http://localhost:3200/"
for (const reduced of ["no-preference", "reduce"]) {
  const browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 412, height: 823 }, reducedMotion: reduced })
  const cdp = await page.context().newCDPSession(page)
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 })
  await page.addInitScript(() => {
    window.__lt = []
    new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lt.push([Math.round(e.startTime), Math.round(e.duration)]) }).observe({ type: "longtask", buffered: true })
  })
  await page.goto(url)
  await page.waitForTimeout(6000)
  const lt = await page.evaluate(() => window.__lt)
  const tbt = lt.reduce((a, [, d]) => a + Math.max(0, d - 50), 0)
  console.log(reduced, "long tasks", lt.length, "blocking", tbt, "ms", JSON.stringify(lt.slice(0, 12)))
  await browser.close()
}
