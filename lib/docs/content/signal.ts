import type { ComponentDoc } from "../types"

const author = "nios-x"

const radixHref = (name: string) => `https://www.radix-ui.com/primitives/docs/components/${name}`

export const signal: ComponentDoc[] = [
  {
    slug: "toast",
    name: "Toast",
    family: "signal",
    description: "Short notices in the bottom-right corner. Call toast() from anywhere; swipe right or press Close to dismiss.",
    registry: "toast",
    files: ["toast.tsx"],
    exports: ["Toaster", "toast", "dismiss"],
    usage: `// Once, near the root of your app:
<Toaster />

// Anywhere:
toast.success("Deployed to production", {
  description: "orza-docs is live.",
})
toast.danger("Build failed at step 3", {
  action: { label: "Retry", onClick: retry },
})`,
    demos: [
      {
        slug: "default",
        title: "Default",
        description: "A success toast with a description. It closes after 5 seconds, and pauses while hovered or focused.",
        interact: { action: "click", selector: "button" },
      },
      {
        slug: "variants",
        title: "Variants and actions",
        description: "Danger, warning, info and plain. Danger toasts are announced at once; the others wait for a pause.",
        interact: { action: "click", selector: "button" },
      },
    ],
    props: [
      {
        component: "toast(title, options)",
        description: "Also toast.info, toast.success, toast.warning and toast.danger. Returns the id.",
        props: [
          { name: "description", type: "ReactNode", description: "One line under the title." },
          { name: "variant", type: '"default" | "info" | "success" | "warning" | "danger"', default: '"default"', description: "Adds a status icon in the matching colour." },
          { name: "action", type: "{ label, onClick, altText? }", description: "One button, such as Retry. altText says how to do it without the toast." },
          { name: "duration", type: "number", description: "Milliseconds before it closes." },
          { name: "id", type: "string", description: "Reuse an id to update a toast in place." },
        ],
      },
      {
        component: "Toaster",
        description: "Mount one. A second one renders nothing.",
        props: [
          { name: "duration", type: "number", default: "5000", description: "Default time before a toast closes." },
          { name: "label", type: "string", default: '"Notifications"', description: "Names the region for screen readers." },
        ],
      },
    ],
    keyboard: [
      { keys: "F8", action: "Moves focus to the toasts." },
      { keys: "Tab", action: "Moves between the action and Close." },
      { keys: "Esc", action: "Closes the focused toast." },
    ],
    rules: [
      "Toasts sit on the overlay surface with overlay elevation and radius lg.",
      "Status colours mark state only: success for deployed, danger for failed.",
      "Error toasts say what happened and what to do: \"Build failed at step 3. Check the log.\"",
      "Enter is 240ms, exit 160ms; with reduced motion, opacity fades only.",
    ],
    tags: ["feedback", "notification"],
    primitive: { name: "Radix Toast", href: radixHref("toast") },
    author,
  },
  {
    slug: "progress",
    name: "Progress",
    family: "signal",
    description: "A 4px bar for uploads and builds. Determinate fills smoothly; indeterminate slides a segment across.",
    registry: "progress",
    files: ["progress.tsx"],
    exports: ["Progress"],
    usage: `<Progress value={64} label="Uploading build output" showValue />
<Progress label="Installing dependencies" />`,
    demos: [
      { slug: "default", title: "Default", description: "A label above the bar and the percentage in tabular mono." },
      { slug: "variants", title: "Variants", description: "Indeterminate, flare for a live build, success and danger, and the 2px size." },
    ],
    props: [
      {
        component: "Progress",
        description: "Radix Progress root.",
        props: [
          { name: "value", type: "number | null", description: "Leave out while the amount is unknown." },
          { name: "max", type: "number", default: "100", description: "The value that means done." },
          { name: "variant", type: '"default" | "flare" | "success" | "danger"', default: '"default"', description: "Indicator colour." },
          { name: "size", type: '"sm" | "md"', default: '"md"', description: "2px or 4px tall." },
          { name: "label", type: "ReactNode", description: "Visible label, also used as the accessible name. Without it, pass aria-label." },
          { name: "showValue", type: "boolean", default: "false", description: "Shows the percentage at the end of the label row." },
        ],
      },
    ],
    rules: [
      "The indicator moves with translate (transform), never by animating width.",
      "Use variant flare only for the one live build on screen.",
      "With reduced motion the indeterminate bar stops and shows the full track dimmed.",
      "Percentages use tabular numbers.",
    ],
    tags: ["feedback", "loading"],
    primitive: { name: "Radix Progress", href: radixHref("progress") },
    author,
  },
  {
    slug: "skeleton",
    name: "Skeleton",
    family: "signal",
    description: "Placeholder blocks in the shape of loading content, with a slow opacity pulse.",
    registry: "skeleton",
    files: ["skeleton.tsx"],
    exports: ["Skeleton", "SkeletonText"],
    usage: `<div role="status" aria-busy="true" aria-label="Loading project">
  <Skeleton className="size-9 rounded-full" />
  <SkeletonText lines={3} />
</div>`,
    demos: [{ slug: "default", title: "Card", description: "An avatar, two short lines and a paragraph. The wrapper carries aria-busy." }],
    props: [
      { component: "Skeleton", description: "A <div>. Size it with className.", props: [] },
      {
        component: "SkeletonText",
        props: [{ name: "lines", type: "number", default: "3", description: "Number of lines. The last one is shorter." }],
      },
    ],
    rules: [
      "Skeletons are hidden from screen readers; give the loading region role=\"status\", aria-busy and an aria-label.",
      "Match the shape of the real content so nothing jumps when it arrives.",
      "The pulse is opacity only and stops with reduced motion.",
    ],
    tags: ["feedback", "loading"],
    author,
  },
  {
    slug: "empty-state",
    name: "Empty State",
    family: "signal",
    description: "What a list or page shows before it has anything in it: an icon, what is missing, how to fix it.",
    registry: "empty-state",
    files: ["empty-state.tsx"],
    exports: ["EmptyState", "EmptyStateIcon", "EmptyStateTitle", "EmptyStateDescription", "EmptyStateActions"],
    usage: `<EmptyState>
  <EmptyStateIcon><RocketIcon strokeWidth={1.5} /></EmptyStateIcon>
  <EmptyStateTitle>No deployments yet</EmptyStateTitle>
  <EmptyStateDescription>Push to main to create the first one.</EmptyStateDescription>
  <EmptyStateActions>
    <Button size="sm">Deploy</Button>
  </EmptyStateActions>
</EmptyState>`,
    demos: [
      { slug: "default", title: "First run", description: "Dashed hairline, like the site grid, with a primary and a ghost action." },
      { slug: "search", title: "No results", description: "The plain variant, for empty search results inside a panel." },
    ],
    props: [
      {
        component: "EmptyState",
        props: [{ name: "variant", type: '"dashed" | "plain"', default: '"dashed"', description: "Dashed hairline border, or none." }],
      },
      { component: "EmptyStateTitle", description: "An <h3>. Change the level with your own heading if the page needs it.", props: [] },
    ],
    keyboard: [{ keys: "Tab", action: "Moves to the actions." }],
    rules: [
      "The title says what is missing; the description says what to do, in one line.",
      "At most two actions, and the first starts with a verb.",
      "No exclamation marks and no illustrations beyond one Lucide icon.",
    ],
    tags: ["feedback"],
    author,
  },
  {
    slug: "beacon",
    name: "Beacon",
    family: "signal",
    description: "Signal's signature piece: a live-status dot that sends out a fading ring while something is happening.",
    registry: "beacon",
    files: ["beacon.tsx"],
    exports: ["Beacon"],
    usage: `<Beacon status="live">Building</Beacon>
<Beacon status="success">Ready</Beacon>
<Beacon status="live" label="Live" />`,
    demos: [
      { slug: "default", title: "Statuses", description: "Only live pulses by default. The others are steady dots." },
      { slug: "inline", title: "Without a label", description: "Pass label for screen readers when the dot stands alone." },
    ],
    props: [
      {
        component: "Beacon",
        description: "A <span>. Children become the visible label.",
        props: [
          { name: "status", type: '"live" | "success" | "warning" | "danger" | "info" | "idle"', default: '"live"', description: "Dot colour. Live is Flare." },
          { name: "pulse", type: "boolean", description: "Sends out the ring. Defaults to true for live only." },
          { name: "label", type: "string", description: "Screen-reader text when there are no children." },
          { name: "size", type: '"sm" | "md"', default: '"md"', description: "6px or 8px dot." },
        ],
      },
    ],
    rules: [
      "Only pulse for something live, such as a build in progress; loops are not decoration.",
      "The ring animates transform and opacity only, and is not drawn with reduced motion.",
      "Live is Flare; status colours mark state only.",
    ],
    tags: ["feedback", "status", "motion"],
    signature: true,
    author,
  },
]
