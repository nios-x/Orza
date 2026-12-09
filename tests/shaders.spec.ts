import { expect, test } from "@playwright/test"

import { gotoDemo } from "./helpers"

// Shader components: WebGL runs, text stays real, reduced motion holds still.

test("quicksilver-button: the chrome shader runs and the button still works", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await gotoDemo(page, "quicksilver-button", "default", "light")
  const button = page.getByRole("button", { name: "Start building" })
  await expect(button).toHaveAttribute("data-running", "")
  await button.focus()
  await expect(button).toBeFocused()
})

test("quicksilver-button: with href it is a real link", async ({ page }) => {
  await page.goto("/")
  const link = page.getByRole("link", { name: "Browse components" })
  await expect(link).toHaveAttribute("href", "/components")
  await expect(link).toHaveAttribute("data-slot", "quicksilver-button")
})

test("ripple-text: the canvas draws it, the text stays readable", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await gotoDemo(page, "ripple-text", "default", "light")
  const ripple = page.locator("[data-slot=ripple-text]")
  await expect(ripple).toHaveAttribute("data-running", "")
  await expect(page.getByRole("heading", { name: "Make waves" })).toBeVisible()
  await ripple.hover()
  await page.mouse.move(400, 260, { steps: 8 })
  await expect(page.getByText("Make waves")).toHaveCount(1)
})

test("ripple-text: plain text with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await gotoDemo(page, "ripple-text", "default", "dark")
  const ripple = page.locator("[data-slot=ripple-text]")
  await page.waitForTimeout(500)
  await expect(ripple).not.toHaveAttribute("data-running", "")
  await expect(ripple.locator("span").first()).not.toHaveCSS("color", "rgba(0, 0, 0, 0)")
})

test("bioluminescence: decorative, and runs behind its content", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await gotoDemo(page, "bioluminescence", "default", "dark")
  const backdrop = page.locator("[data-slot=bioluminescence]")
  await expect(backdrop).toHaveAttribute("aria-hidden", "true")
  await expect(backdrop).toHaveAttribute("data-running", "")
  await expect(page.getByText("Light under water")).toBeVisible()
})
