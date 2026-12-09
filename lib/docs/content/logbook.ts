import type { ComponentDoc } from "../types"

const author = "nios-x"

const statusRules = [
  "Status colours (success, warning, danger, info) mark state only: a deploy that is ready, a build that failed. Never decoration.",
  "State changes are announced: the status sits in a role=status live region.",
  "Error text says what happened and what to do: \"Build failed at step 3. Check the log.\"",
]

export const logbook: ComponentDoc[] = [
  {
    slug: "build-log",
    name: "Live Build Log",
    family: "logbook",
    description:
      "Logbook's signature piece: a terminal that streams a build over Server-Sent Events or a WebSocket, colours ANSI output and follows new lines until you scroll up.",
    registry: "build-log",
    files: ["build-log.tsx"],
    exports: ["BuildLog", "useLogStream", "parseAnsi", "stripAnsi", "type LogStatus"],
    usage: `const { lines, status } = useLogStream("/api/deployments/123/log")

<BuildLog lines={lines} status={status} title="Production build" />`,
    demos: [
      {
        slug: "stream",
        title: "Streaming over SSE",
        description: "A sample build streams from this site's /api/build-log route. Scroll up while it runs: the log stops following and Jump down brings you back.",
        ready: "[data-slot=build-log][data-status=done]",
      },
      { slug: "failed", title: "A failed build", description: "ANSI red and bold map to orza's danger token and weight, in both themes." },
    ],
    props: [
      {
        component: "BuildLog",
        description: "A <section> named by its title. The output is a focusable log region.",
        props: [
          { name: "lines", type: "string[]", description: "Raw lines, ANSI escape codes included." },
          { name: "status", type: '"connecting" | "streaming" | "done" | "error"', default: '"streaming"', description: "Drives the Beacon: live while streaming." },
          { name: "title", type: "ReactNode", default: '"Build log"', description: "The heading, which also names the region." },
          { name: "actions", type: "ReactNode", description: "Extra header buttons, before Copy." },
        ],
      },
      {
        component: "useLogStream(url, options)",
        description: "Returns { lines, status }. Pass null as the URL to wait.",
        props: [
          { name: "transport", type: '"sse" | "websocket"', default: '"sse"', description: "SSE: each data message is a line; send event: done to finish. WebSocket: a normal close (1000) finishes." },
          { name: "maxLines", type: "number", default: "5000", description: "Older lines drop off the top past this." },
        ],
      },
    ],
    keyboard: [
      { keys: "Tab", action: "Focuses the log, so arrow keys and Page Up/Down scroll it." },
      { keys: "Enter", action: "On Jump down, returns to the end and follows again." },
    ],
    rules: [
      ...statusRules,
      "ANSI colours map to tokens: red to danger, green to success, yellow to warning, blue and cyan to info, magenta to flare, black, grey and dim to tertiary. No hex and no opacity tricks, so every colour keeps AA contrast.",
      "The log region does not announce every line (aria-live off); the status Beacon announces Streaming, Done or Failed.",
      "Following the end is instant, so it reads the same with reduced motion. Only the live Beacon pulses, and it stops with reduced motion.",
    ],
    tags: ["logs", "terminal", "streaming"],
    signature: true,
    tile: { width: 640, scale: 0.42 },
    author,
  },
  {
    slug: "deploy-status",
    name: "Deploy Status",
    family: "logbook",
    description: "One deployment at a glance: queued, building, ready, error or canceled, with a live Beacon and a running timer while it builds.",
    registry: "deploy-status",
    files: ["deploy-status.tsx"],
    exports: ["DeployStatus", "DeployStatusBadge", "formatDuration", "type DeployState"],
    usage: `<DeployStatus
  state="building"
  title="Add yearly billing"
  branch="feat/pricing"
  commit="3f9a2c1"
  startedAt={deployment.startedAt}
  actions={<Button variant="secondary" size="sm">View log</Button>}
/>`,
    demos: [
      { slug: "default", title: "Building, ready and failed", description: "The building row counts up each second. Finished rows keep their duration." },
      { slug: "badge", title: "Badge only", description: "DeployStatusBadge for tables and lists: every state as a Beacon and a word." },
    ],
    props: [
      {
        component: "DeployStatus",
        description: "An <article>. Also accepts its attributes.",
        props: [
          { name: "state", type: '"queued" | "building" | "ready" | "error" | "canceled"', description: "Building gets the live Beacon." },
          { name: "title", type: "ReactNode", description: "Usually the commit message." },
          { name: "branch", type: "string", description: "Shown with a branch icon." },
          { name: "commit", type: "string", description: "A short SHA." },
          { name: "url", type: "string", description: "Linked once the state is ready." },
          { name: "startedAt", type: "Date | number", description: "Starts the timer while building." },
          { name: "finishedAt", type: "Date | number", description: "Freezes the timer at the build's duration." },
          { name: "error", type: "ReactNode", description: "Shown in danger under the title when the state is error." },
          { name: "actions", type: "ReactNode", description: "Buttons on the right." },
        ],
      },
      {
        component: "DeployStatusBadge",
        description: "A <span role=status>.",
        props: [{ name: "state", type: "DeployState", description: "The state to show." }],
      },
    ],
    rules: [
      ...statusRules,
      "Only a building deploy pulses. Queued and canceled are idle grey; ready is success; error is danger.",
      "Times use Geist Mono with tabular numbers so the timer does not jitter. It renders after hydration, so server and client markup match.",
    ],
    tags: ["deploy", "status", "beacon"],
    tile: { width: 640, scale: 0.42 },
    author,
  },
  {
    slug: "domain-card",
    name: "Domain Card",
    family: "logbook",
    description: "A custom domain with the DNS records to add, its verification status and a copy button on every name and value.",
    registry: "domain-card",
    files: ["domain-card.tsx"],
    exports: ["DomainCard", "type DnsRecord", "type DomainStatus"],
    usage: `<DomainCard
  domain="docs.halyard.dev"
  status="pending"
  records={[{ type: "CNAME", name: "docs", value: "cname.rwaft.live" }]}
  onVerify={() => api.verifyDomain(id)}
/>`,
    demos: [
      { slug: "default", title: "Pending", description: "Check again shows a spinner while the check runs. This demo's check passes, and the records fold away." },
      { slug: "error", title: "Invalid configuration", description: "The status turns danger and the advice changes. TTL shows when a record sets one." },
    ],
    props: [
      {
        component: "DomainCard",
        description: "An <article> named by the domain.",
        props: [
          { name: "domain", type: "string", description: "Linked once verified." },
          { name: "status", type: '"pending" | "verified" | "error"', description: "Checking shows on its own while onVerify runs." },
          { name: "records", type: "DnsRecord[]", description: "{ type, name, value, ttl? }. Hidden once verified." },
          { name: "description", type: "ReactNode", description: "Replaces the advice line, which otherwise fits the status." },
          { name: "onVerify", type: "() => void | Promise<void>", description: "Shows Check again; the button spins until the promise settles." },
          { name: "actions", type: "ReactNode", description: "Extra header buttons, such as Remove." },
        ],
      },
    ],
    keyboard: [{ keys: "Tab", action: "Moves through Check again and each copy button; the records table scrolls with arrow keys when focused." }],
    rules: [
      ...statusRules,
      "Pending is warning, Checking is the live Beacon, Verified is success, Invalid configuration is danger.",
      "Copy buttons name what they copy, such as \"Copy value of CNAME record docs\", and show a check for 1.5s.",
    ],
    tags: ["domains", "dns", "copy"],
    tile: { width: 640, scale: 0.42 },
    author,
  },
  {
    slug: "env-table",
    name: "Env Table",
    family: "logbook",
    description: "Environment variables with masked values: reveal one at a time, copy without revealing, add and delete rows.",
    registry: "env-table",
    files: ["env-table.tsx"],
    exports: ["EnvTable", "type EnvVar"],
    usage: `<EnvTable
  label="Production variables"
  value={vars}
  onValueChange={setVars}
/>`,
    demos: [{ slug: "default", title: "Default", description: "Every value starts hidden behind the same twelve dots, so its length gives nothing away." }],
    props: [
      {
        component: "EnvTable",
        description: "A <div> holding a table and an add form.",
        props: [
          { name: "value", type: "EnvVar[]", description: "Controlled rows: { key, value }." },
          { name: "defaultValue", type: "EnvVar[]", default: "[]", description: "Uncontrolled starting rows." },
          { name: "onValueChange", type: "(value: EnvVar[]) => void", description: "Called after an add or a delete." },
          { name: "label", type: "string", default: '"Environment variables"', description: "Names the table for screen readers." },
          { name: "readOnly", type: "boolean", default: "false", description: "Hides the add form and delete buttons." },
        ],
      },
    ],
    keyboard: [
      { keys: "Enter", action: "In the add form, adds the row and returns focus to Key." },
      { keys: "Space", action: "On the eye button, shows or hides that value (aria-pressed)." },
    ],
    rules: [
      "Values are hidden by default and revealed one row at a time. Copy works without revealing.",
      "Keys use letters, digits and underscores and do not start with a digit; errors say what to fix.",
      "After a delete, focus moves to the next row's delete button, or to the Key field when the table is empty.",
      "Delete buttons name their row (\"Delete DATABASE_URL\") and turn danger on hover.",
    ],
    tags: ["env", "secrets", "table"],
    tile: { width: 640, scale: 0.42 },
    author,
  },
]
