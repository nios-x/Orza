import { expect, test } from "@playwright/test"

import { componentDocs } from "../lib/docs/components"

// Phase 6: llms.txt and the MCP server at /mcp.

const rpc = (id: number, method: string, params?: object) => ({ jsonrpc: "2.0", id, method, params })

test("llms.txt lists every component with its install command", async ({ request }) => {
  const response = await request.get("/llms.txt")
  expect(response.ok()).toBe(true)
  expect(response.headers()["content-type"]).toContain("text/plain")
  const text = await response.text()
  expect(text.startsWith("# orza\n")).toBe(true)
  for (const doc of componentDocs) {
    expect(text).toContain(`/components/${doc.slug}`)
    expect(text).toContain(`npx shadcn@latest add @orza/${doc.registry}`)
  }
})

test("mcp: initialize, then list the three tools", async ({ request }) => {
  const init = await request.post("/mcp", { data: rpc(1, "initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "test", version: "1" } }) })
  expect(init.ok()).toBe(true)
  const { result } = await init.json()
  expect(result.protocolVersion).toBe("2025-06-18")
  expect(result.capabilities.tools).toBeDefined()
  expect(result.serverInfo.name).toBe("orza")

  const notified = await request.post("/mcp", { data: { jsonrpc: "2.0", method: "notifications/initialized" } })
  expect(notified.status()).toBe(202)

  const list = await (await request.post("/mcp", { data: rpc(2, "tools/list") })).json()
  expect(list.result.tools.map((tool: { name: string }) => tool.name)).toEqual(["list_components", "search_components", "get_component"])
})

test("mcp: list, search and get return useful text", async ({ request }) => {
  const call = async (name: string, args: object) => {
    const body = await (await request.post("/mcp", { data: rpc(3, "tools/call", { name, arguments: args }) })).json()
    return body.result as { content: { type: string; text: string }[]; isError?: boolean }
  }

  const logbook = await call("list_components", { family: "logbook" })
  expect(logbook.content[0].text).toContain("build-log")
  expect(logbook.content[0].text).not.toContain("sonar-button")

  const found = await call("search_components", { query: "toast" })
  expect(found.content[0].text.split("\n")[0]).toContain("toast")

  const sonar = await call("get_component", { name: "@orza/sonar-button" })
  expect(sonar.isError).toBeUndefined()
  expect(sonar.content[0].text).toContain("npx shadcn@latest add @orza/sonar-button")
  expect(sonar.content[0].text).toContain("--- components/ui/sonar-button.tsx")
  expect(sonar.content[0].text).toContain("export function SonarButton")

  const block = await call("get_component", { name: "pricing" })
  expect(block.content[0].text).toContain("--- components/blocks/pricing.tsx")

  const missing = await call("get_component", { name: "carousel" })
  expect(missing.isError).toBe(true)
})

test("mcp: unknown methods and bad JSON get JSON-RPC errors", async ({ request }) => {
  const unknown = await (await request.post("/mcp", { data: rpc(4, "resources/list") })).json()
  expect(unknown.error.code).toBe(-32601)
  const bad = await request.post("/mcp", { data: Buffer.from("{not json"), headers: { "content-type": "application/json" } })
  expect(bad.status()).toBe(400)
  expect((await bad.json()).error.code).toBe(-32700)
  expect((await request.get("/mcp")).status()).toBe(405)
})

test("every Copy prompt matches a registry item, and every item has a prompt", async () => {
  const registry = (await import("../registry.json", { with: { type: "json" } })).default as {
    items: { name: string; type: string; title: string }[]
  }
  const installable = registry.items.filter((item) => ["registry:ui", "registry:block", "registry:component"].includes(item.type))
  for (const doc of componentDocs) {
    const item = registry.items.find((entry) => entry.name === doc.registry)
    expect(item, `${doc.slug} has no registry item`).toBeDefined()
    expect(item?.title).toBe(doc.name)
  }
  for (const item of installable.filter((entry) => entry.name !== "hello")) {
    expect(componentDocs.some((doc) => doc.registry === item.name), `${item.name} has no docs page or prompt`).toBe(true)
  }
})
