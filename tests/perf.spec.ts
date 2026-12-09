import { expect, test } from "@playwright/test"

import { gotoDemo } from "./helpers"
import { ALLOWED, effects, kebab, startRecording, stopRecording } from "./motion"

// Phase 3 gate: every Current effect (and the Horizon Hero rays) stays smooth at 4× CPU throttling and
// animates only transform and opacity (plus filter for reveals).
//
// Runs as its own Playwright project after every other test, one at a time,
// so frame times measure the effect and not other workers.

for (const effect of effects) {
  test(`${effect.slug}: smooth at 4× CPU throttle, transform and opacity only`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" })
    const cdp = await page.context().newCDPSession(page)
    await gotoDemo(page, effect.slug, effect.demo, "dark")
    await page.waitForTimeout(300)
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 })
    await startRecording(page)
    await effect.drive(page)
    const { frames, props, animated } = await stopRecording(page)
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 })

    const changed = [...props, ...animated.map(kebab)].filter((name) => !name.startsWith("--"))
    expect(changed.filter((name) => !ALLOWED.has(name)), `animated: ${changed.join(", ")}`).toEqual([])

    const sorted = [...frames].sort((a, b) => a - b)
    const average = frames.reduce((sum, value) => sum + value, 0) / frames.length
    const p95 = sorted[Math.floor(sorted.length * 0.95)]
    const summary = `avg ${average.toFixed(1)}ms, p95 ${p95.toFixed(1)}ms, max ${sorted.at(-1)?.toFixed(1)}ms over ${frames.length} frames`
    test.info().annotations.push({ type: "frames", description: summary })
    // Smooth: about 50fps on average with 4× less CPU, and no stalls.
    expect(average, summary).toBeLessThan(20)
    expect(p95, summary).toBeLessThan(40)
  })
}
