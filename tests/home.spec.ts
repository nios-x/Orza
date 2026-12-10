import { expect, test } from "@playwright/test"

import { docsByFamily } from "../lib/docs/components"

// The homepage: the stage is wired together, the index covers the library,
// and the tuner's code matches its sliders.

test("homepage: one h1, every component and family listed, one footer", async ({ page }) => {
  await page.goto("/")
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1)
  const index = page.getByRole("region", { name: /pieces, and each installs on its own/ })
  await expect(index.locator('a[href^="/components#family-"]')).toHaveCount(6)
  const links = await index.locator("li a").evaluateAll((nodes) => nodes.map((node) => [node.textContent, node.getAttribute("href")]))
  expect(links).toEqual(docsByFamily().flatMap(({ docs }) => docs.map((doc) => [doc.name, `/components/${doc.slug}`])))
  await expect(page.getByRole("navigation", { name: "Footer" })).toBeVisible()
})

test("homepage: Deploy streams a build with the branch you typed, and says when it is done", async ({ page }) => {
  await page.goto("/")
  const stage = page.getByRole("region", { name: "orza components working together" })
  const deploy = stage.getByRole("button", { name: "Deploy" })
  // A build runs on load; the button is busy until it ends.
  await expect(deploy).not.toHaveAttribute("aria-busy", "true", { timeout: 10_000 })
  await expect(page.getByText("Deployed to", { exact: false })).toHaveCount(0)

  await stage.getByLabel("Branch").fill("fix/nav-blur")
  await stage.getByLabel("Branch").press("Enter")
  await expect(stage.getByText("branch: fix/nav-blur")).toBeVisible()
  await expect(stage.locator("[data-slot=deploy-status]")).toHaveAttribute("data-state", "ready", { timeout: 10_000 })
  await expect(page.getByText("Deployed to production").first()).toBeVisible()
})

test("homepage: choosing a backdrop swaps the shader and the install command", async ({ page }) => {
  await page.goto("/")
  const stage = page.getByRole("region", { name: "orza components working together" })
  await expect(stage.locator("[data-slot=silk]")).toHaveCount(1)
  await stage.getByRole("radio", { name: "Silk" }).focus()
  await page.keyboard.press("ArrowRight")
  await expect(stage.locator("[data-slot=aurora]")).toHaveCount(1)
  await expect(stage.locator("[data-slot=silk]")).toHaveCount(0)
  await expect(stage.getByText("npx shadcn@latest add @orza/aurora")).toBeVisible()
})

test("homepage: the index preview follows the pointer and keyboard focus", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/")
  const preview = page.getByRole("complementary", { name: "Preview" })
  const index = page.getByRole("region", { name: /pieces, and each installs on its own/ })
  await expect(async () => {
    await page.mouse.move(0, 0)
    await index.getByRole("link", { name: "Progress", exact: true }).hover()
    await expect(preview.getByText("@orza/progress")).toBeVisible({ timeout: 1000 })
  }).toPass()
  await index.getByRole("link", { name: "Beacon", exact: true }).focus()
  await expect(preview.getByText("@orza/beacon")).toBeVisible()
})

test("homepage: the tuner writes the code its sliders describe", async ({ page }) => {
  await page.goto("/")
  const tuner = page.getByRole("region", { name: "Tune the effect, then copy the code" })
  const code = tuner.getByLabel("Code for these settings")
  await expect(async () => {
    await tuner.getByRole("slider", { name: "Scale" }).focus()
    await page.keyboard.press("End")
    await expect(code).toContainText("scale={3}", { timeout: 1000 })
  }).toPass()
  await tuner.getByText("Dusk").click()
  await expect(code).toContainText('colors={["--aurora-1"')
  await tuner.getByRole("button", { name: "Reset" }).click()
  await expect(code).toContainText("scale={1.3}")
  await expect(code).not.toContainText("colors")
})
