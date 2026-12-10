import type { Page } from "@playwright/test"

// Shared by current.spec.ts and perf.spec.ts: effect drivers and recorders.

/** Properties an effect may change while it runs. */
export const ALLOWED = new Set(["transform", "translate", "scale", "rotate", "opacity", "filter", "will-change", "transform-origin"])

export type Driver = (page: Page) => Promise<void>

export const sweep: Driver = async (page) => {
  const box = await page.locator("[data-preview]").boundingBox()
  if (!box) throw new Error("No preview")
  const y = box.y + box.height / 2
  for (let pass = 0; pass < 3; pass++) {
    await page.mouse.move(box.x + 20, y - 40)
    await page.mouse.move(box.x + box.width - 20, y + 40, { steps: 40 })
  }
}

export const wait: Driver = async (page) => {
  await page.waitForTimeout(2600)
}

export const effects: { slug: string; demo: string; drive: Driver }[] = [
  { slug: "tide-text", demo: "loop", drive: wait },
  { slug: "flip-text", demo: "default", drive: wait },
  { slug: "marquee", demo: "default", drive: wait },
  { slug: "reveal", demo: "default", drive: wait },
  {
    slug: "number-ticker",
    demo: "live",
    drive: async (page) => {
      for (let i = 0; i < 4; i++) {
        await page.getByRole("button", { name: "Add builds" }).click()
        await page.waitForTimeout(500)
      }
    },
  },
  { slug: "wake-trail", demo: "default", drive: sweep },
  { slug: "spotlight-card", demo: "default", drive: sweep },
  // Deck: the hero's light rays rise in on load.
  { slug: "horizon-hero", demo: "default", drive: wait },
  // Shaders: main-thread cost of driving WebGL each frame.
  {
    slug: "quicksilver-button",
    demo: "default",
    drive: async (page) => {
      await sweep(page)
      // Its hover shadow is a 150ms state change, not the effect: let it finish.
      await page.waitForTimeout(250)
    },
  },
  { slug: "ripple-text", demo: "default", drive: sweep },
  { slug: "bioluminescence", demo: "default", drive: wait },
  { slug: "silk", demo: "default", drive: sweep },
  { slug: "aurora", demo: "default", drive: wait },
  { slug: "sail", demo: "default", drive: sweep },
  { slug: "quicksilver", demo: "default", drive: sweep },
]

/** Starts recording frame times and every inline style property that changes. */
export async function startRecording(page: Page) {
  await page.evaluate(() => {
    const w = window as unknown as { __frames: number[]; __props: Set<string>; __recording: boolean }
    w.__frames = []
    w.__props = new Set()
    w.__recording = true
    let last = performance.now()
    const tick = (now: number) => {
      w.__frames.push(now - last)
      last = now
      if (w.__recording) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)

    const parse = (css: string) =>
      new Map(
        css
          .split(";")
          .map((part) => part.split(":"))
          .filter((pair) => pair.length >= 2)
          .map(([key, ...value]) => [key.trim(), value.join(":").trim()])
      )
    new MutationObserver((records) => {
      for (const record of records) {
        const before = parse(record.oldValue ?? "")
        const after = parse((record.target as HTMLElement).getAttribute("style") ?? "")
        for (const key of new Set([...before.keys(), ...after.keys()])) {
          if (before.get(key) !== after.get(key)) w.__props.add(key)
        }
      }
    }).observe(document.querySelector("[data-preview]")!, {
      attributes: true,
      attributeFilter: ["style"],
      attributeOldValue: true,
      subtree: true,
    })
  })
}

export async function stopRecording(page: Page) {
  return page.evaluate(() => {
    const w = window as unknown as { __frames: number[]; __props: Set<string>; __recording: boolean }
    w.__recording = false
    // Web Animations (CSS animations and Motion's hardware-accelerated ones).
    const animated = new Set<string>()
    for (const animation of document.getAnimations()) {
      const effect = animation.effect as KeyframeEffect | null
      for (const frame of effect?.getKeyframes() ?? []) {
        for (const key of Object.keys(frame)) {
          if (!["offset", "computedOffset", "easing", "composite"].includes(key)) animated.add(key)
        }
      }
    }
    return { frames: w.__frames.slice(5), props: [...w.__props], animated: [...animated] }
  })
}

export const kebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)

