import { expect, test, type Page } from "@playwright/test"

import { componentDocs, docsByFamily } from "../lib/docs/components"

// The homepage: the wheel writes the command and sets the stage, the index
// covers the library, and the tuner's code matches its sliders.

const hero = (page: Page) => page.getByRole("region", { name: "React components with the motion worked out" })
const wheel = (page: Page) => hero(page).getByRole("listbox", { name: "Component" })
const chosen = (page: Page) => wheel(page).getByRole("option", { selected: true })

/** Focuses the wheel once the page is hydrated: focus stops the tour, so its button says Play. */
async function takeWheel(page: Page) {
  await expect(async () => {
    await wheel(page).blur()
    await wheel(page).focus()
    await expect(hero(page).getByRole("button", { name: "Play the tour" })).toBeVisible({ timeout: 500 })
  }).toPass()
}

test("homepage: one h1, every component and family listed, one footer", async ({ page }) => {
  await page.goto("/")
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1)
  const index = page.getByRole("region", { name: `All ${componentDocs.length}, by name` })
  await expect(index.locator('a[href^="/components#family-"]')).toHaveCount(6)
  const links = await index.locator("li a").evaluateAll((nodes) => nodes.map((node) => [node.textContent, node.getAttribute("href")]))
  expect(links).toEqual(docsByFamily().flatMap(({ docs }) => docs.map((doc) => [doc.name, `/components/${doc.slug}`])))
  await expect(page.getByRole("navigation", { name: "Footer" })).toBeVisible()
})

test("homepage: the wheel offers every registry name, and starts on silk", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  expect(await wheel(page).getByRole("option").allTextContents()).toEqual(componentDocs.map((doc) => doc.registry))
  await expect(chosen(page)).toHaveText("silk")
})

test("homepage: arrow keys and typing choose a component, and it comes up on the stage", async ({ page }) => {
  await page.goto("/")
  await takeWheel(page)
  await page.keyboard.press("Home")
  await expect(chosen(page)).toHaveText("button")
  await page.keyboard.press("ArrowDown")
  await expect(chosen(page)).toHaveText("input")

  await page.keyboard.type("dock")
  await expect(chosen(page)).toHaveText("dock")
  await expect(hero(page).locator("[data-slot=hero-sheet]").getByRole("navigation", { name: "Project" })).toBeVisible()
  await expect(hero(page).getByRole("link", { name: "Open docs for Dock" })).toHaveAttribute("href", "/components/dock")
})

test("homepage: a shader takes the whole stage, and the sheet leaves", async ({ page }) => {
  await page.goto("/")
  await takeWheel(page)
  const sheet = hero(page).locator("[data-slot=hero-sheet]")
  await page.keyboard.type("badge")
  await expect(sheet).toBeVisible()
  await page.keyboard.press("End")
  await page.waitForTimeout(900) // a new search starts after a pause
  await page.keyboard.type("aurora")
  await expect(hero(page).locator("[data-slot=aurora]")).toHaveCount(1)
  await expect(sheet).toBeHidden()
  await page.keyboard.press("ArrowUp")
  await expect(chosen(page)).toHaveText("silk")
  await expect(hero(page).locator("[data-slot=aurora]")).toHaveCount(0)
})

test("homepage: clicking a name chooses it, and Copy command copies that command", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/")
  await takeWheel(page)
  await page.keyboard.type("silk")
  await expect(chosen(page)).toHaveText("silk")
  await wheel(page).getByRole("option", { name: "aurora" }).click()
  await expect(chosen(page)).toHaveText("aurora")
  await hero(page).getByRole("button", { name: "Copy command" }).click()
  await expect(hero(page).getByRole("status").filter({ hasText: "Copied" })).toHaveText("Copied npx shadcn@latest add @orza/aurora")
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("npx shadcn@latest add @orza/aurora")
})

test("homepage: the tour moves by itself, and stops for good when someone takes over", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.goto("/")
  await expect(chosen(page)).toHaveText("sonar-button", { timeout: 10_000 })
  await takeWheel(page)
  const name = await chosen(page).textContent()
  await page.waitForTimeout(4200)
  await expect(chosen(page)).toHaveText(name!)
})

test("homepage: with reduced motion the tour waits to be asked", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  await expect(hero(page).getByRole("button", { name: "Play the tour" })).toBeVisible()
  await page.waitForTimeout(4200)
  await expect(chosen(page)).toHaveText("silk")
})

test("homepage: the tuner writes the code its sliders describe", async ({ page }) => {
  await page.goto("/")
  const tuner = page.getByRole("region", { name: "Tune the shader, then copy the code" })
  const code = tuner.getByLabel("Code for these settings")
  await expect(async () => {
    await tuner.getByRole("slider", { name: "Scale" }).focus()
    await page.keyboard.press("End")
    await expect(code).toContainText("scale={3}", { timeout: 1000 })
  }).toPass()
  await tuner.getByTitle("Dusk").click()
  await expect(code).toContainText('colors={["--aurora-1"')
  await tuner.getByRole("button", { name: "Reset" }).click()
  await expect(code).toContainText("scale={1.3}")
  await expect(code).not.toContainText("colors")

  await tuner.getByText("Silk", { exact: true }).first().click()
  await expect(code).toContainText("<Silk")
  await expect(tuner.getByText("npx shadcn@latest add @orza/silk")).toBeVisible()
  await expect(tuner.locator("[data-slot=silk]")).toHaveCount(1)
})
