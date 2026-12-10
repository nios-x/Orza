import { expect, test } from "@playwright/test"

import { gotoDemo } from "./helpers"

// Logbook, definition of done checks 2-4: states, keyboard, live regions.
// Screenshots and axe run for every demo in visual and a11y specs.

test("build-log: streams over SSE, colours ANSI, finishes", async ({ page }) => {
  await gotoDemo(page, "build-log", "stream", "dark")
  const log = page.locator("[data-slot=build-log]")
  await expect(log).toHaveAttribute("data-status", "done", { timeout: 15_000 })
  await expect(log.getByRole("status")).toHaveText("Done")
  await expect(log.locator("[data-slot=build-log-line]")).toHaveCount(20)
  // ANSI green maps to the success token; no raw escape codes reach the DOM.
  await expect(log.locator(".text-success").first()).toBeVisible()
  expect(await log.getByRole("log").textContent()).not.toContain("\x1b")
})

test("build-log: follows the end until you scroll up, then Jump down returns", async ({ page }) => {
  await gotoDemo(page, "build-log", "stream", "dark")
  const scroller = page.getByRole("log")
  const atEnd = () => scroller.evaluate((el) => el.scrollHeight - el.scrollTop - el.clientHeight < 8)

  await expect(page.locator("[data-slot=build-log]")).toHaveAttribute("data-status", "done", { timeout: 15_000 })
  expect(await atEnd()).toBe(true)
  await expect(page.getByRole("button", { name: /Jump down/ })).toHaveCount(0)

  await scroller.evaluate((el) => el.scrollTo({ top: 0 }))
  const jump = page.getByRole("button", { name: /Jump down/ })
  await expect(jump).toBeVisible()
  await jump.click()
  await expect.poll(atEnd).toBe(true)
  await expect(jump).toHaveCount(0)
  await expect(scroller).toBeFocused()
})

test("build-log: copy gives plain text without escape codes", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await gotoDemo(page, "build-log", "failed", "dark")
  await expect(page.getByRole("status")).toHaveText("Failed")
  await page.getByRole("button", { name: "Copy log" }).click()
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible()
  const text = await page.evaluate(() => navigator.clipboard.readText())
  expect(text).toContain("Build failed at step 3")
  expect(text).not.toContain("\x1b")
})

test("build-log: stays ink in the light theme, and failed rows stand out", async ({ page }) => {
  await gotoDemo(page, "build-log", "failed", "light")
  await expect(page.locator("[data-slot=build-log]")).toHaveCSS("background-color", "rgb(10, 10, 11)")
  await expect(page.locator("[data-slot=build-log-line][data-tone=danger]")).toHaveCount(2)
})

test("deploy-status: the building timer counts up after hydration", async ({ page }) => {
  await gotoDemo(page, "deploy-status", "default", "dark")
  const building = page.locator("[data-slot=deploy-status][data-state=building]")
  await expect(building.getByRole("status")).toHaveText("Building")
  const time = building.locator("[data-slot=deploy-status-time]")
  await expect(time).toHaveText(/^\d+s$/)
  const first = await time.textContent()
  await expect(time).not.toHaveText(first ?? "", { timeout: 3000 })

  const ready = page.locator("[data-slot=deploy-status][data-state=ready]")
  await expect(ready.locator("[data-slot=deploy-status-time]")).toHaveText("22s")
  await expect(ready.getByRole("link", { name: "orza.rwaft.live" })).toBeVisible()
  await expect(page.getByText("Build failed at step 3. Check the log.")).toBeVisible()
})

test("domain-card: Check again spins, then the domain verifies", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await gotoDemo(page, "domain-card", "default", "dark")
  const card = page.locator("[data-slot=domain-card]")
  await expect(card.getByRole("status")).toHaveText("Pending")

  await card.getByRole("button", { name: "Copy value of CNAME record docs" }).click()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("cname.rwaft.live")

  const check = card.getByRole("button", { name: "Check again" })
  await check.click()
  await expect(check).toHaveAttribute("aria-busy", "true")
  await expect(card.getByRole("status")).toHaveText("Checking")
  await expect(card.getByRole("status")).toHaveText("Verified", { timeout: 5000 })
  await expect(card.getByRole("region", { name: /DNS records/ })).toHaveCount(0)
  await expect(card.getByRole("link", { name: "docs.halyard.dev" })).toBeVisible()
})

test("env-table: pasting a .env file adds every line it can read", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await gotoDemo(page, "env-table", "default", "light")
  const table = page.locator("[data-slot=env-table]")
  const file = ["# cache", "export REDIS_URL='redis://cache:6379'", "", "LOG_LEVEL=debug # noisy", "DATABASE_URL=postgres://other", "not a line"].join("\n")
  await page.evaluate((text) => navigator.clipboard.writeText(text), file)
  await table.getByRole("textbox", { name: "Key", exact: true }).focus()
  await page.keyboard.press("ControlOrMeta+v")

  await expect(table.locator("[data-slot=env-row]")).toHaveCount(5)
  await expect(table.getByText("Added 2. Skipped 1 that already exists.")).toBeVisible()
  await table.getByRole("button", { name: "Show value of REDIS_URL" }).click()
  await expect(table.getByText("redis://cache:6379", { exact: true })).toBeVisible()
  await table.getByRole("button", { name: "Show value of LOG_LEVEL" }).click()
  await expect(table.getByText("debug", { exact: true })).toBeVisible()

  // An ordinary key still pastes as text.
  await page.evaluate(() => navigator.clipboard.writeText("SENTRY_DSN"))
  await table.getByRole("textbox", { name: "Key", exact: true }).focus()
  await page.keyboard.press("ControlOrMeta+v")
  await expect(table.getByRole("textbox", { name: "Key", exact: true })).toHaveValue("SENTRY_DSN")
})

test("env-table: masked values, reveal, copy, add with validation, delete", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await gotoDemo(page, "env-table", "default", "dark")
  const table = page.locator("[data-slot=env-table]")
  await expect(table.getByText("postgres://app@db.internal:5432/app")).toHaveCount(0)

  const reveal = table.getByRole("button", { name: "Show value of DATABASE_URL" })
  await reveal.click()
  await expect(reveal).toHaveAttribute("aria-pressed", "true")
  await expect(table.getByText("postgres://app@db.internal:5432/app")).toBeVisible()
  await reveal.press("Space")
  await expect(reveal).toHaveAttribute("aria-pressed", "false")

  await table.getByRole("button", { name: "Copy value of SESSION_SECRET" }).click()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("example-only-not-a-real-secret")

  const key = table.getByRole("textbox", { name: "Key", exact: true })
  await key.fill("2BAD")
  await key.press("Enter")
  await expect(table.getByRole("alert")).toContainText("do not start with a digit")
  await expect(key).toHaveAttribute("aria-invalid", "true")

  await key.fill("DATABASE_URL")
  await key.press("Enter")
  await expect(table.getByRole("alert")).toContainText("DATABASE_URL already exists")

  await key.fill("REDIS_URL")
  await table.getByRole("textbox", { name: "Value", exact: true }).fill("redis://cache:6379")
  await table.getByRole("textbox", { name: "Value", exact: true }).press("Enter")
  await expect(table.locator("[data-slot=env-row]")).toHaveCount(4)
  await expect(key).toHaveValue("")
  await expect(key).toBeFocused()
  await expect(table.getByRole("alert")).toHaveCount(0)

  await table.getByRole("button", { name: "Delete NEXT_PUBLIC_SITE_URL" }).click()
  await expect(table.locator("[data-slot=env-row]")).toHaveCount(3)
  await expect(table.getByRole("button", { name: "Delete SESSION_SECRET" })).toBeFocused()
})
