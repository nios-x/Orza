import { expect, test } from "@playwright/test"

import { gotoDemo } from "./helpers"

// Definition of done, checks 2-4, for Signal.

test("toast: appears, is announced, and closes from the keyboard", async ({ page }) => {
  await gotoDemo(page, "toast", "default", "dark")
  await page.getByRole("button", { name: "Deploy" }).click()
  const toast = page.locator("[data-slot=toast]")
  await expect(toast).toBeVisible()
  await expect(toast).toContainText("Deployed to production")
  await expect(page.getByRole("region", { name: /Notifications/ })).toBeAttached()
  // F8 jumps to the toast region; Tab reaches the toast, then Close.
  await page.keyboard.press("F8")
  await page.keyboard.press("Tab")
  await expect(toast).toBeFocused()
  await expect(toast).toHaveCSS("outline-style", "solid")
  await page.keyboard.press("Tab")
  await expect(page.getByRole("button", { name: "Close" })).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(toast).toHaveCount(0)
})

test("toast: action runs and danger toasts have a status icon", async ({ page }) => {
  await gotoDemo(page, "toast", "variants", "dark")
  await page.getByRole("button", { name: "Fail" }).click()
  const toast = page.locator("[data-slot=toast]").first()
  await expect(toast).toContainText("Build failed at step 3")
  await expect(toast.locator("svg.text-danger")).toHaveCount(1)
  await page.getByRole("button", { name: "Retry" }).click()
  await expect(page.locator("[data-slot=toast]", { hasText: "Build queued" })).toBeVisible()
})

test("toast: at most three stay open", async ({ page }) => {
  await gotoDemo(page, "toast", "variants", "dark")
  for (const name of ["Fail", "Warn", "Queue", "Copy"]) await page.getByRole("button", { name }).click()
  await expect(page.locator("[data-slot=toast][data-state=open]")).toHaveCount(3)
})

test("progress: values are exposed to assistive tech", async ({ page }) => {
  await gotoDemo(page, "progress", "variants", "dark")
  const building = page.getByRole("progressbar", { name: "Building" })
  await expect(building).toHaveAttribute("aria-valuenow", "42")
  const installing = page.getByRole("progressbar", { name: "Installing dependencies" })
  await expect(installing).not.toHaveAttribute("aria-valuenow")
})

test("progress: indeterminate bar stops with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await gotoDemo(page, "progress", "variants", "dark")
  const indicator = page.getByRole("progressbar", { name: "Installing dependencies" }).locator("[data-slot=progress-indicator]")
  await expect(indicator).toHaveCSS("animation-name", "none")
})

test("progress: indeterminate bar slides without reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await gotoDemo(page, "progress", "variants", "dark")
  const indicator = page.getByRole("progressbar", { name: "Installing dependencies" }).locator("[data-slot=progress-indicator]")
  await expect(indicator).toHaveCSS("animation-name", "orza-progress")
})

test("skeleton: hidden from assistive tech, still with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await gotoDemo(page, "skeleton", "default", "dark")
  await expect(page.getByRole("status", { name: "Loading project" })).toHaveAttribute("aria-busy", "true")
  const block = page.locator("[data-slot=skeleton]").first()
  await expect(block).toHaveAttribute("aria-hidden", "true")
  await expect(block).toHaveCSS("animation-name", "none")
})

test("empty state: actions are reachable with Tab", async ({ page }) => {
  await gotoDemo(page, "empty-state", "default", "dark")
  await expect(page.getByRole("heading", { name: "No deployments yet" })).toBeVisible()
  await page.keyboard.press("Tab")
  await expect(page.getByRole("button", { name: "Deploy" })).toBeFocused()
})

test("beacon: live pulses, others hold, reduced motion stops the ring", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await gotoDemo(page, "beacon", "default", "dark")
  const live = page.locator("[data-slot=beacon][data-status=live] [data-slot=beacon-ping]")
  await expect(live).toHaveCSS("animation-name", "orza-beacon")
  await expect(page.locator("[data-slot=beacon][data-status=success] [data-slot=beacon-ping]")).toHaveCount(0)

  await page.emulateMedia({ reducedMotion: "reduce" })
  await expect(live).toHaveCSS("animation-name", "none")
  await expect(live).toHaveCSS("opacity", "0")
})

test("beacon: every status has a shape of its own", async ({ page }) => {
  await gotoDemo(page, "beacon", "default", "light")
  const shapes = await page.locator("[data-slot=beacon] svg").evaluateAll((marks) => marks.map((mark) => mark.innerHTML))
  expect(shapes).toHaveLength(5)
  expect(new Set(shapes).size).toBe(5)
  // Live has no drawing: it is a bead of metal.
  await expect(page.locator("[data-slot=beacon][data-status=live] [data-slot=beacon-bead] [data-slot=quicksilver]")).toHaveCount(1)
})

test("toast: shows the time left, except with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await gotoDemo(page, "toast", "default", "light")
  await page.getByRole("button", { name: "Deploy" }).click()
  const fuse = page.locator("[data-slot=toast-fuse]")
  await expect(fuse).toHaveCSS("animation-name", "orza-fuse")
  await expect(fuse).toHaveCSS("animation-duration", "5s")
  await page.emulateMedia({ reducedMotion: "reduce" })
  await expect(fuse).toBeHidden()
})

test("beacon: label is read when there is no visible text", async ({ page }) => {
  await gotoDemo(page, "beacon", "inline", "dark")
  await expect(page.locator("[data-slot=beacon]")).toHaveText("Live")
})
