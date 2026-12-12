import { expect, test } from "@playwright/test"

import { gotoDemo } from "./helpers"

// Shader components: WebGL runs, text stays real, reduced motion holds still.

test("quicksilver-button: the metal runs and the button still works", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await gotoDemo(page, "quicksilver-button", "default", "light")
  const button = page.getByRole("button", { name: "Start building" })
  await expect(button.locator("[data-slot=quicksilver]")).toHaveAttribute("data-running", "")
  await button.focus()
  await expect(button).toBeFocused()
})

test("quicksilver: many surfaces share one WebGL context", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    const counter = window as unknown as { __webgl: number }
    counter.__webgl = 0
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...rest: unknown[]) {
      if (type === "webgl") counter.__webgl++
      return original.call(this, type as "2d", ...(rest as []))
    } as typeof original
  })
  await gotoDemo(page, "beacon", "solid", "light")
  await expect(page.locator("[data-slot=quicksilver][data-running]")).toHaveCount(6)
  expect(await page.evaluate(() => (window as unknown as { __webgl: number }).__webgl)).toBe(1)
})

test("quicksilver: holds one still frame with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await gotoDemo(page, "quicksilver", "default", "light")
  await expect(page.locator("[data-slot=quicksilver][data-running]")).toHaveCount(2)
  const stage = page.locator("[data-preview]")
  const first = await stage.screenshot()
  await page.waitForTimeout(700)
  expect((await stage.screenshot()).equals(first)).toBe(true)
})

test("quicksilver: plain colour without WebGL", async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...rest: unknown[]) {
      return type === "webgl" ? null : original.call(this, type as "2d", ...(rest as []))
    } as typeof original
  })
  await gotoDemo(page, "quicksilver", "default", "light")
  const edge = page.locator("[data-slot=quicksilver]").first()
  await expect(edge).not.toHaveAttribute("data-running")
  await expect(edge).toHaveCSS("background-color", "rgb(255, 84, 23)")
})

test("ripple-text: the canvas draws it, the text stays readable", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await gotoDemo(page, "ripple-text", "default", "light")
  const ripple = page.locator("[data-slot=ripple-text]")
  await expect(ripple).toHaveAttribute("data-running", "")
  await expect(page.getByRole("heading", { name: "Make waves" })).toBeVisible()
  // The canvas prints orange where a ring is passing, and only then.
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

for (const slug of ["silk", "aurora", "sail"]) {
  test(`${slug}: decorative, draws, and comes back after the context is lost`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" })
    await gotoDemo(page, slug, "default", "light")
    const backdrop = page.locator(`[data-slot=${slug}]`)
    await expect(backdrop).toHaveAttribute("aria-hidden", "true")
    await expect(backdrop).toHaveAttribute("data-running", "")

    const canvas = backdrop.locator("canvas")
    await canvas.evaluate((element: HTMLCanvasElement) => {
      const extension = element.getContext("webgl")!.getExtension("WEBGL_lose_context")!
      ;(window as unknown as { __lost: WEBGL_lose_context }).__lost = extension
      extension.loseContext()
    })
    await expect(backdrop).not.toHaveAttribute("data-running", "")
    await page.evaluate(() => (window as unknown as { __lost: WEBGL_lose_context }).__lost.restoreContext())
    await expect(backdrop).toHaveAttribute("data-running", "")
  })

  test(`${slug}: holds one still frame with reduced motion`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" })
    await gotoDemo(page, slug, "default", "light")
    const stage = page.locator("[data-preview]")
    await expect(page.locator(`[data-slot=${slug}]`)).toHaveAttribute("data-running", "")
    await page.waitForTimeout(1000)
    const first = await stage.screenshot()
    await page.waitForTimeout(600)
    expect((await stage.screenshot()).equals(first)).toBe(true)
  })
}
