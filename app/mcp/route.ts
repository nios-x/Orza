import fs from "node:fs/promises"
import path from "node:path"

import { connection } from "next/server"

import { componentDocs } from "@/lib/docs/components"
import { families } from "@/lib/docs/families"
import { buildPrompt, installCommand } from "@/lib/docs/prompt"
import { site } from "@/lib/docs/site"
import type { ComponentDoc } from "@/lib/docs/types"

// orza's MCP server: Streamable HTTP, stateless, JSON responses only.
// Connect with { "type": "http", "url": "https://orza.rwaft.live/mcp" }.
// Tools: list_components, search_components, get_component.

const protocolVersions = ["2025-06-18", "2025-03-26", "2024-11-05"]

type JsonRpcRequest = { jsonrpc: "2.0"; id?: string | number | null; method: string; params?: Record<string, unknown> }

const familySlugs = families.map((family) => family.slug)

const tools = [
  {
    name: "list_components",
    description: "List orza components and blocks with their install commands. Optionally filter by family.",
    inputSchema: {
      type: "object",
      properties: { family: { type: "string", enum: familySlugs, description: "hull, rigging, current, deck, signal or logbook." } },
      additionalProperties: false,
    },
  },
  {
    name: "search_components",
    description: "Search orza components by name, description or tag, such as 'toast', 'pricing' or 'cursor'.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Words to look for." },
        limit: { type: "number", description: "Most results to return. Defaults to 8." },
      },
      required: ["query"],
      additionalProperties: false,
    },
  },
  {
    name: "get_component",
    description:
      "Everything needed to add one orza component: install command, import line, usage, props, design rules, and the source files the CLI installs.",
    inputSchema: {
      type: "object",
      properties: { name: { type: "string", description: "Registry name, such as 'sonar-button' or 'build-log'." } },
      required: ["name"],
      additionalProperties: false,
    },
  },
]

function line(doc: ComponentDoc) {
  return `- ${doc.registry} (${doc.name}, ${doc.family}${doc.kind === "block" ? " block" : ""}): ${doc.description} Install: ${installCommand(doc)}`
}

function findDoc(name: string) {
  const key = name.trim().toLowerCase().replace(/^@orza\//, "")
  return componentDocs.find((doc) => doc.registry === key || doc.slug === key || doc.name.toLowerCase() === key)
}

function search(query: string, limit: number) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  return componentDocs
    .map((doc) => {
      const name = `${doc.registry} ${doc.name}`.toLowerCase()
      const tags = doc.tags.join(" ").toLowerCase()
      const text = doc.description.toLowerCase()
      const score = words.reduce(
        (total, word) => total + (name.includes(word) ? 5 : 0) + (tags.includes(word) ? 3 : 0) + (text.includes(word) ? 1 : 0),
        0
      )
      return { doc, score }
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((result) => result.doc)
}

/** The registry item the CLI would install, read from the built public/r. */
async function registryItem(name: string) {
  const file = path.join(process.cwd(), "public", "r", `${name}.json`)
  try {
    return JSON.parse(await fs.readFile(file, "utf8")) as { files?: { path: string; target?: string; content?: string }[] }
  } catch {
    const response = await fetch(`${site.url}/r/${name}.json`)
    return response.ok ? ((await response.json()) as { files?: { path: string; target?: string; content?: string }[] }) : null
  }
}

async function callTool(name: string, args: Record<string, unknown>) {
  const text = (value: string, isError = false) => ({ content: [{ type: "text", text: value }], ...(isError ? { isError } : {}) })

  if (name === "list_components") {
    const family = typeof args.family === "string" ? args.family : undefined
    const docs = family ? componentDocs.filter((doc) => doc.family === family) : componentDocs
    return text(
      [
        `${docs.length} orza items. Add the registry once: "registries": { "@orza": "${site.url}/r/{name}.json" } in components.json.`,
        ...docs.map(line),
      ].join("\n")
    )
  }

  if (name === "search_components") {
    const query = typeof args.query === "string" ? args.query : ""
    const limit = typeof args.limit === "number" && args.limit > 0 ? Math.min(Math.floor(args.limit), 50) : 8
    const results = search(query, limit)
    return text(results.length > 0 ? results.map(line).join("\n") : `Nothing matches "${query}". Try list_components.`)
  }

  if (name === "get_component") {
    const doc = typeof args.name === "string" ? findDoc(args.name) : undefined
    if (!doc) return text(`No orza component called "${String(args.name)}". Use search_components to find one.`, true)
    const item = await registryItem(doc.registry)
    const files = (item?.files ?? [])
      .map((file) => {
        const installed = file.target ?? `components/ui/${path.basename(file.path)}`
        return `--- ${installed}\n${file.content ?? ""}`
      })
      .join("\n\n")
    return text(`${buildPrompt(doc)}\n\nSource files the CLI installs:\n\n${files}`)
  }

  return null
}

async function handle(message: JsonRpcRequest) {
  const reply = (result: unknown) => ({ jsonrpc: "2.0", id: message.id ?? null, result })
  const fail = (code: number, text: string) => ({ jsonrpc: "2.0", id: message.id ?? null, error: { code, message: text } })

  switch (message.method) {
    case "initialize": {
      const requested = typeof message.params?.protocolVersion === "string" ? message.params.protocolVersion : ""
      return reply({
        protocolVersion: protocolVersions.includes(requested) ? requested : protocolVersions[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "orza", title: "orza components", version: "1.0.0" },
        instructions:
          "orza is a shadcn registry of dark-first, motion-first React components. Search or list to find a component, then get_component for its install command, usage, props, design rules and source.",
      })
    }
    case "ping":
      return reply({})
    case "tools/list":
      return reply({ tools })
    case "tools/call": {
      const name = typeof message.params?.name === "string" ? message.params.name : ""
      const args = (message.params?.arguments as Record<string, unknown> | undefined) ?? {}
      const result = await callTool(name, args)
      return result ? reply(result) : fail(-32602, `Unknown tool: ${name}`)
    }
    default:
      return fail(-32601, `Method not found: ${message.method}`)
  }
}

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, { status: 400 })
  }

  const messages = (Array.isArray(body) ? body : [body]) as JsonRpcRequest[]
  // Notifications and responses (no method or no id) need no reply.
  const requests = messages.filter((message) => message && typeof message.method === "string" && message.id !== undefined)
  if (requests.length === 0) return new Response(null, { status: 202 })

  const replies = await Promise.all(requests.map(handle))
  return Response.json(Array.isArray(body) ? replies : replies[0])
}

export async function GET() {
  // No server-sent stream: every reply comes back on its POST.
  await connection()
  return new Response("Method not allowed. Send JSON-RPC requests with POST.", { status: 405, headers: { allow: "POST" } })
}
