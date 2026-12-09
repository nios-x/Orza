# Launch checklist

What is left before orza v1.0 is live. Each step needs a person: an account,
a deploy, or a post under your name.

## 1. Deploy orza.rwaft.live

Deploy this app on Rwaft (`pnpm build`, then `pnpm start`) and point
orza.rwaft.live at it. Then check:

- `https://orza.rwaft.live/r/registry.json` returns the index.
- `npx shadcn@latest add https://orza.rwaft.live/r/button.json` works in a fresh app.
- `https://orza.rwaft.live/llms.txt` and `https://orza.rwaft.live/mcp` respond.
- PageSpeed Insights (mobile) on the homepage scores 90 or more (ROADMAP Phase 4).
- An uptime monitor watches `/r/registry.json`: the directory marks a registry
  Degraded after three failed checks in a row.

## 2. Submit @orza to the shadcn directory

Only after step 1, because review fetches the live registry.

1. Fork `shadcn-ui/ui` and add the entry in
   [`shadcn-directory-entry.json`](./shadcn-directory-entry.json) to
   `apps/v4/registry/directory.json`.
2. Run `pnpm validate:registries`.
3. Open a pull request to `shadcn-ui/ui`.

The registry already meets the listed requirements: open source and public,
valid against the registry schema, flat (`/r/registry.json` and
`/r/<name>.json` in one folder), and no `content` in the index's `files`.

## 3. Launch posts

A 30-second demo video, a "how I built orza" post, and posts on X, LinkedIn,
Peerlist, dev.to and r/reactjs.
