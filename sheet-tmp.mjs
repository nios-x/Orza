// usage: node sheet.mjs <out.png> <theme> <path>...   one contact sheet of preview pages
import { chromium } from "@playwright/test"
const [out, theme, ...paths] = process.argv.slice(2)
const base = process.env.BASE ?? "http://localhost:3200"
const browser = await chromium.launch()
const context = await browser.newContext({ viewport: { width: 2400, height: 1200 }, reducedMotion: "reduce" })
const page = await context.newPage()
await page.goto(base)
await page.evaluate((t) => localStorage.setItem("orza-theme", t), theme)
const cell = (p) => `<figure><iframe src="${base}${p}"></iframe><figcaption>${p.replace("/preview/", "")}</figcaption></figure>`
await page.setContent(`<style>body{margin:0;background:#888;display:grid;grid-template-columns:repeat(6,400px);gap:8px;padding:8px;font:12px sans-serif}
figure{margin:0;width:400px;height:280px;overflow:hidden;position:relative;background:#fff}
iframe{width:800px;height:520px;border:0;transform:scale(.5);transform-origin:0 0}
figcaption{position:absolute;left:4px;bottom:2px;color:#f0f;font-weight:bold}</style>${paths.map(cell).join("")}`)
await page.waitForTimeout(6000)
await page.screenshot({ path: out, fullPage: true })
await browser.close()
