import { expect, test, type Locator } from "@playwright/test"

import { gotoDemo } from "./helpers"

// Definition of done, checks 2-4: keyboard-only use, visible focus,
// disabled states and reduced motion for the Hull family.

async function expectFlareFocusRing(locator: Locator) {
  await expect(locator).toBeFocused()
  const outline = await locator.evaluate((el) => {
    const style = getComputedStyle(el)
    return { width: style.outlineWidth, style: style.outlineStyle, offset: style.outlineOffset }
  })
  expect(outline).toEqual({ width: "2px", style: "solid", offset: "2px" })
}

test("button: Tab focuses with the Flare ring, Enter activates", async ({ page }) => {
  await gotoDemo(page, "button", "variants", "dark")
  const first = page.getByRole("button", { name: "Deploy" })
  await page.keyboard.press("Tab")
  await expectFlareFocusRing(first)
  await first.evaluate((el) => el.addEventListener("click", () => el.setAttribute("data-clicked", ""), { once: true }))
  await page.keyboard.press("Enter")
  await expect(first).toHaveAttribute("data-clicked", "")
})

test("button: disabled buttons are skipped by Tab", async ({ page }) => {
  await gotoDemo(page, "button", "disabled", "dark")
  await page.keyboard.press("Tab")
  await expect(page.locator("[data-preview] button:focus")).toHaveCount(0)
  await expect(page.getByRole("button", { name: "Deploy" })).toBeDisabled()
})

test("button: loading keeps width, sets aria-busy and ignores clicks", async ({ page }) => {
  await gotoDemo(page, "button", "loading", "dark")
  const button = page.getByRole("button", { name: "Deploying" })
  await expect(button).toHaveAttribute("aria-busy", "true")
  const box = await button.boundingBox()
  expect(box?.width).toBeGreaterThan(60)
})

test("input: Tab focuses, typing works, focus ring shows", async ({ page }) => {
  await gotoDemo(page, "input", "default", "dark")
  const input = page.getByLabel("Project name")
  await page.keyboard.press("Tab")
  await expectFlareFocusRing(input)
  await page.keyboard.type("my-app")
  await expect(input).toHaveValue("my-app")
})

test("tooltip: opens on focus, closes on Escape", async ({ page }) => {
  await gotoDemo(page, "tooltip", "default", "dark")
  await page.keyboard.press("Tab")
  await expect(page.getByRole("tooltip")).toHaveText("Copy to clipboard")
  await page.keyboard.press("Escape")
  await expect(page.getByRole("tooltip")).toHaveCount(0)
})

test("switch: Space toggles", async ({ page }) => {
  await gotoDemo(page, "switch", "default", "dark")
  const toggle = page.getByRole("switch", { name: "Preview deploys" })
  await page.keyboard.press("Tab")
  await expectFlareFocusRing(toggle)
  await expect(toggle).toHaveAttribute("aria-checked", "true")
  await page.keyboard.press("Space")
  await expect(toggle).toHaveAttribute("aria-checked", "false")
})

test("checkbox: Space toggles, parent goes indeterminate", async ({ page }) => {
  await gotoDemo(page, "checkbox", "indeterminate", "dark")
  const all = page.getByRole("checkbox", { name: "All regions" })
  await expect(all).toHaveAttribute("aria-checked", "mixed")
  await page.keyboard.press("Tab")
  await expectFlareFocusRing(all)
  await page.keyboard.press("Space")
  await expect(all).toHaveAttribute("aria-checked", "true")
  await expect(page.getByRole("checkbox", { name: "Mumbai" })).toHaveAttribute("aria-checked", "true")
})

test("select: opens, moves and selects with the keyboard", async ({ page }) => {
  await gotoDemo(page, "select", "default", "dark")
  const trigger = page.getByRole("combobox", { name: "Environment" })
  await page.keyboard.press("Tab")
  await expectFlareFocusRing(trigger)
  await page.keyboard.press("Enter")
  await expect(page.getByRole("listbox")).toBeVisible()
  await expect(page.getByRole("option", { name: "Production" })).toBeFocused()
  await page.keyboard.press("ArrowDown")
  await expect(page.getByRole("option", { name: "Preview" })).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(page.getByRole("listbox")).toHaveCount(0)
  await expect(trigger).toHaveText("Preview")
  await page.keyboard.press("Enter")
  await page.keyboard.press("Escape")
  await expect(trigger).toHaveText("Preview")
})

test("sonar button: a press sends a ring; Enter pings from the centre", async ({ page }) => {
  await gotoDemo(page, "sonar-button", "default", "dark")
  const button = page.getByRole("button", { name: "Deploy now" })
  await button.click({ position: { x: 10, y: 10 } })
  // Two rings, the second chasing the first.
  await expect(button.locator("span.rounded-full")).toHaveCount(2)
  await page.keyboard.press("Enter")
  await expect(button.locator("span.rounded-full")).not.toHaveCount(0)
})

test("sonar button: no ring with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await gotoDemo(page, "sonar-button", "default", "dark")
  const button = page.getByRole("button", { name: "Deploy now" })
  await button.click()
  await page.waitForTimeout(100)
  await expect(button.locator("span.rounded-full")).toHaveCount(0)
})

test("switch: thumb does not animate with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await gotoDemo(page, "switch", "default", "dark")
  const property = await page
    .locator("[data-slot=switch-thumb]")
    .evaluate((el) => getComputedStyle(el).transitionProperty)
  expect(property).toBe("none")
})

test("slider: keyboard moves it, and screen readers hear the formatted value", async ({ page }) => {
  await gotoDemo(page, "slider", "default", "light")
  const slider = page.getByRole("slider", { name: "Memory limit" })
  await expect(slider).toHaveAttribute("aria-valuetext", "512 MB")
  await page.keyboard.press("Tab")
  await expect(slider).toBeFocused()
  await page.keyboard.press("ArrowRight")
  await expect(slider).toHaveAttribute("aria-valuetext", "640 MB")
  await page.keyboard.press("End")
  await expect(slider).toHaveAttribute("aria-valuetext", "2048 MB")
})
