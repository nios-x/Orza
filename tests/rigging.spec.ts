import { expect, test, type Page } from "@playwright/test"

import { gotoDemo } from "./helpers"

/** Presses the shortcut until the page has hydrated and the palette opens. */
async function openSiteCompass(page: Page) {
  await expect(async () => {
    await page.keyboard.press("ControlOrMeta+k")
    await expect(page.getByRole("dialog", { name: "Search orza" })).toBeVisible({ timeout: 1000 })
  }).toPass()
}

// Definition of done, checks 2-4, for Rigging: keyboard use, visible focus
// and reduced motion. The site's own header runs on Navbar and Compass, so
// those are also tested where they live.

test("navbar: hairline appears once the page scrolls", async ({ page }) => {
  await page.goto("/components/button")
  const navbar = page.locator("[data-slot=navbar]")
  await expect(navbar).not.toHaveAttribute("data-scrolled")
  await page.mouse.wheel(0, 600)
  await expect(navbar).toHaveAttribute("data-scrolled", "")
})

test("navbar: small-screen menu opens with the toggle and closes on Escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto("/docs")
  const toggle = page.getByRole("button", { name: "Open menu" })
  await toggle.click()
  const menu = page.locator("[data-slot=navbar-menu]")
  await expect(menu).toBeVisible()
  await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true")
  await page.keyboard.press("Escape")
  await expect(menu).toBeHidden()
})

test("tabs: arrow keys move and open tabs, underline follows", async ({ page }) => {
  await gotoDemo(page, "tabs", "default", "dark")
  await page.keyboard.press("Tab")
  const overview = page.getByRole("tab", { name: "Overview" })
  await expect(overview).toBeFocused()
  await page.keyboard.press("ArrowRight")
  const deployments = page.getByRole("tab", { name: "Deployments" })
  await expect(deployments).toBeFocused()
  await expect(deployments).toHaveAttribute("aria-selected", "true")
  await expect(page.getByRole("tabpanel")).toHaveText(/12 deployments/)
  await expect(page.locator("[data-slot=tabs-trigger] > span[aria-hidden]")).toHaveCount(1)
  await expect(deployments.locator("span[aria-hidden]")).toHaveCount(1)
})

test("tabs: disabled tab is skipped", async ({ page }) => {
  await gotoDemo(page, "tabs", "icons", "dark")
  await page.keyboard.press("Tab")
  // Radix moves focus on a timer after each key, so wait for it before the next one.
  await expect(page.getByRole("tab", { name: "Deployments" })).toBeFocused()
  await page.keyboard.press("ArrowRight")
  await expect(page.getByRole("tab", { name: "Domains" })).toBeFocused()
  await page.keyboard.press("ArrowRight")
  await expect(page.getByRole("tab", { name: "Settings" })).toBeFocused()
})

test("dock: pointer magnifies the nearest item", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await gotoDemo(page, "dock", "default", "dark")
  const item = page.locator("[data-slot=dock-item]").nth(2)
  await item.hover()
  await expect
    .poll(async () => item.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).a))
    .toBeGreaterThan(1.2)
})

test("dock: reduced motion never scales", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await gotoDemo(page, "dock", "default", "dark")
  const item = page.locator("[data-slot=dock-item]").nth(2)
  await item.hover()
  await page.waitForTimeout(300)
  const scale = await item.evaluate((el) => getComputedStyle(el).transform)
  expect(["none", "matrix(1, 0, 0, 1, 0, 0)"]).toContain(scale)
})

test("dock: Tab reaches each item with the Flare ring and its label", async ({ page }) => {
  await gotoDemo(page, "dock", "default", "dark")
  await page.keyboard.press("Tab")
  const first = page.getByRole("link", { name: "Overview" })
  await expect(first).toBeFocused()
  await expect(first).toHaveAttribute("aria-current", "page")
  await expect(first).toHaveCSS("outline-style", "solid")
})

test("sidebar: links are reachable and the current page is marked", async ({ page }) => {
  await gotoDemo(page, "sidebar", "default", "dark")
  await page.keyboard.press("Tab")
  await expect(page.getByRole("link", { name: "Overview" })).toBeFocused()
  await expect(page.getByRole("link", { name: "Overview" })).toHaveAttribute("aria-current", "page")
  await expect(page.getByRole("group", { name: "Settings" })).toBeVisible()
})

test("compass: opens from its trigger, filters, and selects with the keyboard", async ({ page }) => {
  await gotoDemo(page, "compass", "default", "dark")
  await page.locator("[data-preview] [data-slot=compass-trigger]").click()
  const dialog = page.getByRole("dialog", { name: "Search orza" })
  await expect(dialog).toBeVisible()
  const input = page.getByRole("combobox")
  await expect(input).toBeFocused()
  await input.fill("tab")
  await expect(page.getByRole("option")).toHaveCount(1)
  await expect(page.getByRole("option", { name: /Tabs/ })).toHaveAttribute("aria-selected", "true")
  await page.keyboard.press("Enter")
  await expect(dialog).toBeHidden()
  await expect(page.locator("[data-preview] [data-slot=compass-trigger]")).toBeFocused()
})

test("compass: the site's ⌘K / Ctrl K opens it and Enter navigates", async ({ page }) => {
  await page.goto("/docs")
  await openSiteCompass(page)
  await page.getByRole("combobox").fill("sonar")
  await page.keyboard.press("Enter")
  await expect(page).toHaveURL(/\/components\/sonar-button$/)
  await expect(page.getByRole("heading", { level: 1, name: "Sonar Button" })).toBeVisible()
})

test("compass: arrow keys move the selection and Escape closes", async ({ page }) => {
  await page.goto("/components")
  await openSiteCompass(page)
  await expect(page.getByRole("option").first()).toHaveAttribute("aria-selected", "true")
  await page.keyboard.press("ArrowDown")
  await expect(page.getByRole("option").nth(1)).toHaveAttribute("aria-selected", "true")
  await page.keyboard.press("Escape")
  await expect(page.getByRole("dialog")).toBeHidden()
})

test("site: preview and code tabs are orza Tabs", async ({ page }) => {
  await page.goto("/components/button")
  await expect(page.locator("[data-slot=tabs]").first()).toBeVisible()
  await page.getByRole("tab", { name: "Code" }).first().click()
  await expect(page.getByRole("tabpanel").first()).toContainText("Button")
})
