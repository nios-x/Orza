import { expect, test } from "@playwright/test"

import { gotoDemo } from "./helpers"

// Deck blocks, definition of done checks 2-4: states, keyboard and reduced
// motion. Screenshots and axe run for every block in visual and a11y specs.

test("horizon-hero: rays rise in, and stand still with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await gotoDemo(page, "horizon-hero", "default", "dark")
  const ray = page.locator("[data-slot=horizon-hero] [style*=rotate]").first()
  await expect(ray).toHaveCSS("animation-name", "orza-ray-in")

  await page.emulateMedia({ reducedMotion: "reduce" })
  await expect(ray).toHaveCSS("animation-name", "none")
  await expect(page.getByRole("heading", { level: 1, name: /Ship it/ })).toBeVisible()
})

test("pricing: the billing switch rolls every price", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 1000 })
  await gotoDemo(page, "pricing", "default", "dark")
  const pro = page.getByRole("listitem").filter({ has: page.getByRole("heading", { name: "Pro" }) })
  await expect(pro.locator("[data-slot=number-ticker] .sr-only")).toHaveText("$16")

  const yearly = page.getByRole("switch", { name: "Bill yearly" })
  await yearly.focus()
  await page.keyboard.press("Space")
  await expect(yearly).toHaveAttribute("aria-checked", "false")
  await expect(pro.locator("[data-slot=number-ticker] .sr-only")).toHaveText("$20")
  // One Flare action: only the featured plan's button.
  await expect(page.locator("[data-preview] [data-slot=button][data-variant=flare]")).toHaveCount(1)
})

test("cta: copy puts the command on the clipboard and says so", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await gotoDemo(page, "cta", "default", "dark")
  await page.getByRole("button", { name: "Copy install command" }).click()
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("npx shadcn@latest add @orza/horizon-hero")
  await expect(page.getByRole("button", { name: "Copy install command" })).toBeVisible({ timeout: 3000 })
})

test("testimonials: screen readers get one rail; reduced motion stops both", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await gotoDemo(page, "testimonials", "default", "dark")
  const rails = page.locator("[data-slot=marquee]")
  await expect(rails).toHaveCount(2)
  await expect(rails.nth(0)).toHaveAttribute("aria-label", "Testimonials")
  await expect(rails.nth(1)).toHaveAttribute("aria-hidden", "true")
  await expect(rails.nth(0).locator("[data-slot=marquee-track]").first()).toHaveCSS("animation-name", "orza-marquee")

  await page.emulateMedia({ reducedMotion: "reduce" })
  await expect(rails.nth(0).locator("[data-slot=marquee-track]").first()).toHaveCSS("animation-name", "none")
})

test("block docs: the frame follows the page theme", async ({ page }) => {
  await page.goto("/components/pricing")
  const frame = page.frameLocator("iframe[title^='Pricing']").first()
  await expect(frame.locator("[data-preview]")).toBeVisible()
  await expect(frame.locator("html")).not.toHaveClass(/\bdark\b/)
  await expect(async () => {
    await page.getByRole("button", { name: "Switch to dark theme" }).click({ timeout: 1000 })
  }).toPass()
  await expect(frame.locator("html")).toHaveClass(/\bdark\b/)
})

test("gallery: a block tile pauses its frame until hovered", async ({ page }) => {
  await page.goto("/components")
  const tile = page.locator("article").filter({ has: page.getByRole("link", { name: "Testimonials", exact: true }) })
  await tile.scrollIntoViewIfNeeded()
  const html = tile.frameLocator("iframe").locator("html")
  await expect(html).toHaveAttribute("data-orza-paused", "")
  await tile.hover()
  await expect(html).not.toHaveAttribute("data-orza-paused", "")
  await page.mouse.move(0, 0)
  await expect(html).toHaveAttribute("data-orza-paused", "")
})

test("homepage: built from orza blocks, one h1, every family mapped", async ({ page }) => {
  await page.goto("/")
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1)
  await expect(page.locator("[data-slot=horizon-hero]")).toBeVisible()
  const library = page.getByRole("region", { name: "Build with orza." })
  await expect(library.locator('a[href^="/components#family-"]')).toHaveCount(6)
  await expect(page.getByRole("region", { name: "Why orza?" })).toBeVisible()
  await expect(page.locator("[data-slot=bioluminescence]")).toHaveCount(1)
  await expect(page.getByRole("navigation", { name: "Footer" })).toBeVisible()
  await expect(page.getByText("npx shadcn@latest add @orza/horizon-hero")).toBeVisible()
})
