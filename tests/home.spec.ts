import { expect, test, type Page } from "@playwright/test"

import { componentDocs } from "../lib/docs/components"

// The homepage: one install command printed on a sail, a bench of real
// components wired together, and every name.

const hero = (page: Page) => page.getByRole("region", { name: "React components with the motion worked out" })
const names = (page: Page) => hero(page).getByRole("group", { name: "Print another name on the sail" })
const printed = (page: Page) => hero(page).locator("[data-slot=printed-word]")
const bench = (page: Page) => page.getByRole("region", { name: "Components at work" })
const panel = (page: Page, name: string) => bench(page).getByRole("article").filter({ has: page.getByRole("heading", { name: `@orza/${name}`, exact: true }) })

/** Chooses a name on the sail, once the page is hydrated. */
async function choose(page: Page, name: string) {
  const button = names(page).getByRole("button", { name, exact: true })
  await expect(async () => {
    await button.click()
    await expect(button).toHaveAttribute("aria-pressed", "true", { timeout: 500 })
  }).toPass()
}

test("homepage: one h1, every component listed, one footer, and it opens at the top", async ({ page }) => {
  await page.goto("/")
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1)
  const all = page.getByRole("region", { name: `All ${componentDocs.length}` })
  const links = await all.locator("li a").evaluateAll((nodes) => nodes.map((node) => [node.textContent, node.getAttribute("href")]))
  expect(links).toEqual(componentDocs.map((doc) => [doc.registry, `/components/${doc.slug}`]))
  await expect(page.getByRole("navigation", { name: "Footer" })).toBeVisible()
  // The open palette further down must not pull the page to itself.
  await page.waitForTimeout(500)
  expect(await page.evaluate(() => window.scrollY)).toBe(0)
})

test("homepage: choosing a name prints it, and Copy command copies that command", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/")
  await choose(page, "dock")
  await expect(printed(page)).toHaveText("dock")
  await hero(page).getByRole("button", { name: "Copy command" }).click()
  await expect(hero(page).getByRole("status").filter({ hasText: "Copied" })).toHaveText("Copied npx shadcn@latest add @orza/dock")
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("npx shadcn@latest add @orza/dock")
})

test("homepage: the word is real text until the sail has printed it", async ({ page }) => {
  await page.goto("/")
  await expect(hero(page).locator("[data-slot=sail]")).toHaveAttribute("data-printed", "")
  await expect(printed(page)).toHaveCSS("color", "rgba(0, 0, 0, 0)")
})

test("homepage: without WebGL the word stays visible", async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...rest: unknown[]) {
      return type === "webgl" ? null : original.call(this, type as "2d", ...(rest as []))
    } as typeof original
  })
  await page.goto("/")
  await choose(page, "toast")
  await expect(printed(page)).toHaveText("toast")
  await expect(hero(page).locator("[data-slot=sail]")).not.toHaveAttribute("data-printed")
  await expect(printed(page)).toHaveCSS("color", "rgb(14, 10, 8)")
})

test("homepage: the tour moves by itself, and stops for good when someone takes over", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.goto("/")
  await expect(printed(page)).toHaveText("dock", { timeout: 10_000 })
  await choose(page, "pricing")
  await expect(hero(page).getByRole("button", { name: "Play the tour" })).toBeVisible()
  await page.waitForTimeout(4000)
  await expect(printed(page)).toHaveText("pricing")
})

test("homepage: with reduced motion the tour waits to be asked", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  await expect(hero(page).getByRole("button", { name: "Play the tour" })).toBeVisible()
  await page.waitForTimeout(4000)
  await expect(printed(page)).toHaveText("sail")
})

test("homepage: Deploy now runs the build log, then says it is done", async ({ page }) => {
  await page.goto("/")
  const log = panel(page, "build-log")
  // A build runs on load, and ends without a toast.
  await expect(log.getByText("Done", { exact: true })).toBeVisible({ timeout: 10_000 })
  await expect(page.getByText("Deployed to production")).toHaveCount(0)
  await panel(page, "sonar-button").getByRole("button", { name: "Deploy now" }).click()
  await expect(log.getByText("Streaming", { exact: true })).toBeVisible()
  await expect(page.getByText("Deployed to production").first()).toBeVisible({ timeout: 10_000 })
})

test("homepage: the switch rolls the price, and the slider sets the wind", async ({ page }) => {
  await page.goto("/")
  const price = panel(page, "number-ticker")
  await expect(price.locator("[data-slot=number-ticker] .sr-only")).toHaveText("$16")
  await expect(async () => {
    await price.getByRole("switch", { name: "Bill yearly" }).click()
    await expect(price.locator("[data-slot=number-ticker] .sr-only")).toHaveText("$20", { timeout: 500 })
  }).toPass()

  const wind = panel(page, "slider").getByRole("slider", { name: "Wind" })
  await wind.focus()
  await page.keyboard.press("End")
  await expect(wind).toHaveAttribute("aria-valuetext", "30 kn")
})

test("homepage: the open palette searches, and Enter prints the name", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  const palette = panel(page, "compass")
  const search = palette.getByPlaceholder("Search components")
  await expect(async () => {
    await search.fill("bento")
    await expect(palette.getByRole("option", { selected: true })).toContainText("bento-grid", { timeout: 500 })
  }).toPass()
  await page.keyboard.press("Enter")
  await expect(printed(page)).toHaveText("bento-grid")
  await expect(hero(page)).toBeInViewport()
})
