import { expect, test } from "@playwright/test"

import { gotoDemo } from "./helpers"
import { kebab, startRecording, stopRecording, sweep } from "./motion"

// Current family, definition of done checks 3-4: keyboard, reduced motion,
// pausing, and gallery playback. Frame-time tests live in perf.spec.ts.

test("tide-text: reduced motion cross-fades without moving", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await gotoDemo(page, "tide-text", "loop", "dark")
  await startRecording(page)
  await page.waitForTimeout(2800)
  const { props, animated } = await stopRecording(page)
  const changed = [...props, ...animated.map(kebab)]
  expect(changed).not.toContain("transform")
  expect(changed).not.toContain("filter")
  await expect(page.locator("[data-slot=tide-text] .sr-only")).toHaveText("a preview URL")
})

test("tide-text: holds still while an ancestor is paused", async ({ page }) => {
  await gotoDemo(page, "tide-text", "loop", "dark")
  await page.locator("[data-preview]").evaluate((el) => el.setAttribute("data-orza-paused", ""))
  await page.waitForTimeout(2800)
  await expect(page.locator("[data-slot=tide-text] > span[aria-hidden]:not(.invisible)")).toHaveText("a preview URL")
})

test("marquee: pauses on hover, stops with reduced motion, hides the copy", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await gotoDemo(page, "marquee", "default", "dark")
  const track = page.locator("[data-slot=marquee-track]").first()
  await expect(track).toHaveCSS("animation-name", "orza-marquee")
  await page.locator("[data-slot=marquee]").hover()
  await expect(track).toHaveCSS("animation-play-state", "paused")
  await expect(page.locator("[data-slot=marquee-track]").nth(1)).toHaveAttribute("aria-hidden", "true")

  await page.emulateMedia({ reducedMotion: "reduce" })
  await expect(track).toHaveCSS("animation-name", "none")
  await expect(page.locator("[data-slot=marquee-track]").nth(1)).toBeHidden()
})

test("number-ticker: screen readers get the formatted value", async ({ page }) => {
  await gotoDemo(page, "number-ticker", "default", "dark")
  await expect(page.locator("[data-slot=number-ticker] .sr-only").first()).toHaveText("12,480")
  await expect(page.locator("[data-slot=number-ticker] .sr-only").nth(1)).toHaveText("99.98%")
})

test("number-ticker: reduced motion shows the value at once", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await gotoDemo(page, "number-ticker", "live", "dark")
  await page.getByRole("button", { name: "Add builds" }).click()
  await expect(page.locator("[data-slot=number-ticker] .sr-only")).toHaveText("1,301")
})

test("wake-trail: no trail with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await gotoDemo(page, "wake-trail", "default", "dark")
  await sweep(page)
  await expect(page.locator("[data-slot=wake-trail]")).not.toHaveAttribute("data-wet")
  await expect(page.locator("[data-slot=wake-trail] canvas")).toBeHidden()
})

for (const slug of ["tide-text", "flip-text", "marquee", "reveal", "number-ticker", "wake-trail", "spotlight-card"]) {
  test(`${slug}: hydrates cleanly with reduced motion`, async ({ page }) => {
    const errors: string[] = []
    page.on("console", (message) => message.type() === "error" && errors.push(message.text()))
    page.on("pageerror", (error) => errors.push(error.message))
    await page.emulateMedia({ reducedMotion: "reduce" })
    await gotoDemo(page, slug, "default", "dark")
    await page.waitForTimeout(500)
    expect(errors).toEqual([])
  })
}

test("wake-trail: the drop follows the mouse, and goes when it leaves", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await gotoDemo(page, "wake-trail", "default", "light")
  const area = page.locator("[data-slot=wake-trail]")
  await page.waitForTimeout(500)
  await page.mouse.move(0, 0)
  const dry = await area.screenshot()
  await sweep(page)
  await expect(area).toHaveAttribute("data-wet", "")
  expect((await area.screenshot()).equals(dry)).toBe(false)
  await page.mouse.move(0, 0)
  await expect(area).not.toHaveAttribute("data-wet")
  await expect.poll(async () => (await area.screenshot()).equals(dry)).toBe(true)
})

test("spotlight-card: light shows on keyboard focus inside the card", async ({ page }) => {
  await gotoDemo(page, "spotlight-card", "default", "dark")
  await page.keyboard.press("Tab")
  const light = page.locator("[data-slot=spotlight]").first()
  await expect(light).toHaveCSS("opacity", "1")
})

test("reveal and flip-text: content is readable with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await gotoDemo(page, "reveal", "default", "dark")
  await expect(page.locator("[data-slot=reveal-item]").first()).toHaveCSS("opacity", "1")
  await gotoDemo(page, "flip-text", "default", "dark")
  await expect(page.locator("[data-slot=flip-text] .sr-only")).toHaveText("Built to move")
  await expect(page.locator("[data-slot=flip-text] [aria-hidden] span span").last()).toHaveCSS("opacity", "1")
  // The letters keep their word gaps (innerText follows the rendered spaces).
  expect(await page.locator("[data-slot=flip-text] > [aria-hidden]").evaluate((el) => (el as HTMLElement).innerText)).toBe("Built to move")
})

test("gallery: tiles mount in view, play on hover and pause on leave", async ({ page }) => {
  await page.goto("/components")
  const tile = page.locator("article", { has: page.getByRole("link", { name: "Marquee", exact: true }) })
  await tile.scrollIntoViewIfNeeded()
  const stage = tile.locator("[data-slot=tile-stage]")
  // The tile loads its demo's code once in view; with many workers that can take a few seconds.
  await expect(stage.locator("[data-slot=marquee]")).toBeAttached({ timeout: 15_000 })
  await expect(stage).toHaveAttribute("data-orza-paused", "")
  await expect(stage.locator("[data-slot=marquee-track]").first()).toHaveCSS("animation-play-state", "paused")
  await tile.hover()
  await expect(stage).not.toHaveAttribute("data-orza-paused")
  await page.mouse.move(0, 0)
  await expect(stage).toHaveAttribute("data-orza-paused", "")
})
