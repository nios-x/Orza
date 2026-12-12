import type { ReactNode } from "react"

import { CodeBlock } from "@/components/docs/code-block"
import { InstallCommand } from "@/components/docs/install-command"
import { JsonLd } from "@/components/site/json-ld"
import { readTokens } from "@/lib/docs/tokens"
import { cn } from "@/lib/orza-utils"
import { breadcrumbSchema, pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Theming: design tokens for light and dark mode",
  description:
    "orza's Tailwind CSS v4 design tokens in light and dark mode: colour roles, type scale, radius, elevation and motion, and how to change the accent colour.",
  path: "/docs/theming",
})

function Section({ id, title, lead, children }: { id: string; title: string; lead: ReactNode; children?: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-20 flex-col gap-5">
      <h2 id={`${id}-title`} className="text-headline-sm text-primary">
        {title}
      </h2>
      <p className="max-w-[65ch] text-body-md text-secondary">{lead}</p>
      {children}
    </section>
  )
}

const inlineCode = "font-mono text-mono-md text-primary"

const colourGroups: { name: string; tokens: [token: string, use: string][] }[] = [
  {
    name: "Paper",
    tokens: [
      ["background", "The page"],
      ["surface", "Stages, wells and inputs"],
      ["surface-raised", "Hovered rows and focused fields"],
      ["surface-overlay", "Menus, dialogs and cards on a stage"],
      ["border", "Hairlines"],
      ["border-strong", "Hover outlines and control edges"],
    ],
  },
  {
    name: "Ink",
    tokens: [
      ["primary", "Headings, body text and the primary fill"],
      ["on-primary", "Text on an ink fill"],
      ["secondary", "Supporting copy"],
      ["tertiary", "Metadata, placeholders and group labels"],
      ["flare", "The focus ring"],
      ["flare-muted", "Selected rows and soft tints"],
    ],
  },
  {
    name: "Orange",
    tokens: [
      ["sail", "Heat: hot metal and small solid marks"],
      ["on-sail", "Ink on solid orange, never white"],
      ["sail-text", "Orange text and icons on the page"],
      ["sail-inverse", "Orange on an ink fill"],
      ["sail-muted", "A ghost hover and the halo"],
    ],
  },
  {
    name: "Status",
    tokens: [
      ["info", "State only, never decoration"],
      ["success", "A deploy that is ready"],
      ["warning", "Something to check"],
      ["danger", "A build that failed"],
    ],
  },
]

/** Literal class names, so Tailwind generates each one. */
const typeScale: [token: string, className: string, use: string][] = [
  ["display-xl", "text-display-xl", "The landing-page hero, once"],
  ["display-lg", "text-display-lg", "Marketing section openers"],
  ["headline-lg", "text-headline-lg", "Page titles"],
  ["headline-md", "text-headline-md", "Docs headings"],
  ["headline-sm", "text-headline-sm", "Section and card titles"],
  ["title-md", "text-title-md", "Dialog titles, gallery names"],
  ["body-lg", "text-body-lg", "Lead paragraphs"],
  ["body-md", "text-body-md", "Paragraphs and table cells"],
  ["body-sm", "text-body-sm", "Help text and metadata"],
  ["label-md", "text-label-md", "Buttons, tabs and menus"],
  ["label-sm", "text-label-sm", "Form labels and badges"],
  ["mono-md", "font-mono text-mono-md", "Code, commands and keys"],
]

const radii: [token: string, className: string, use: string][] = [
  ["xs", "rounded-xs", "Keys, tags, checkboxes"],
  ["sm", "rounded-sm", "Tooltips, menu rows"],
  ["md", "rounded-md", "Buttons and inputs"],
  ["lg", "rounded-lg", "Cards and code blocks"],
  ["xl", "rounded-xl", "Tiles, dialogs, the palette"],
]

const shadows: [token: string, className: string, use: string][] = [
  ["hairline", "shadow-hairline", "Cards, inputs and tiles"],
  ["raised", "shadow-raised", "Hovered cards and dropdowns"],
  ["overlay", "shadow-overlay", "Dialogs, the palette and toasts"],
  ["glow", "shadow-glow", "What is live or under the pointer"],
]

const motion: [token: string, use: string][] = [
  ["hover", "Colour, background and border changes"],
  ["press", "Scale to 0.98 on press"],
  ["state-change", "Toggles, tabs and chevrons"],
  ["enter", "Menus, dialogs and toasts coming in"],
  ["exit", "The same going out: always faster"],
  ["reveal", "On-scroll reveals, 60ms apart"],
]

const accentCss = `:root {
  --sail: #2563eb;
  --on-sail: #ffffff;
  --sail-text: #1d4ed8;
  --sail-muted: rgb(37 99 235 / 0.12);
  --sail-inverse: #2563eb;
}

.dark {
  --sail-text: #60a5fa;
  --sail-muted: rgb(37 99 235 / 0.2);
  --sail-inverse: #1d4ed8;
}`

/** A colour as the theme has it, on that theme's own page colour. */
function Swatch({ value, page, ink }: { value: string; page: string; ink: string }) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-md p-1 pr-2.5 shadow-hairline"
      style={{ backgroundColor: page, color: ink }}
    >
      <span aria-hidden className="size-6 shrink-0 rounded-sm shadow-[inset_0_0_0_1px_rgb(128_128_128_/_0.25)]" style={{ backgroundColor: value }} />
      <code className="font-mono text-mono-md whitespace-nowrap">{value}</code>
    </span>
  )
}

const cell = "px-4 py-3 align-middle"
const head = "px-4 py-2.5 text-label-sm text-tertiary"

export default function ThemingPage() {
  const { light, dark, theme } = readTokens()

  return (
    <article className="flex max-w-3xl flex-col gap-14">
      <JsonLd data={breadcrumbSchema([["Docs", "/docs"], ["Theming", "/docs/theming"]])} />
      <header className="flex flex-col gap-4">
        <h1 className="text-headline-lg text-primary">Theming</h1>
        <p className="max-w-[65ch] text-body-lg text-secondary">
          orza reads every colour, type size, radius, shadow and curve from CSS variables, so you can retune it in one place. The
          first <code className={inlineCode}>shadcn add @orza/...</code> writes them into your global CSS. To add only the tokens:
        </p>
        <InstallCommand command="npx shadcn@latest add @orza/theme" />
      </header>

      <Section
        id="themes"
        title="Light and dark"
        lead={
          <>
            Light is the default. The <code className={inlineCode}>dark</code> class switches to dark, on{" "}
            <code className={inlineCode}>&lt;html&gt;</code> or on any element, so one card or band can be dark on a light page.
            It is the same class shadcn uses, so one toggle switches both.
          </>
        }
      >
        <CodeBlock code={`<html lang="en" className="dark">`} />
      </Section>

      <Section
        id="colour"
        title="Colour"
        lead={
          <>
            Ink and paper do the work. Orange is heat: it shows in small places where something is on, live, chosen or under the
            pointer. Use the role, such as <code className={inlineCode}>bg-surface</code> or{" "}
            <code className={inlineCode}>text-secondary</code>, never a hex value.
          </>
        }
      >
        <div role="region" aria-label="Colour tokens" tabIndex={0} className="overflow-x-auto rounded-lg shadow-hairline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare">
          <table className="w-full min-w-2xl border-collapse text-left">
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className={head}>Token</th>
                <th scope="col" className={head}>Use</th>
                <th scope="col" className={head}>Light</th>
                <th scope="col" className={head}>Dark</th>
              </tr>
            </thead>
            {colourGroups.map((group) => (
              <tbody key={group.name}>
                <tr className="border-b border-border bg-surface">
                  <th scope="rowgroup" colSpan={4} className="px-4 py-2 text-label-sm text-secondary">
                    {group.name}
                  </th>
                </tr>
                {group.tokens.map(([token, use]) => (
                  <tr key={token} className="border-b border-border last:border-0">
                    <th scope="row" className={cn(cell, "font-mono text-mono-md font-normal whitespace-nowrap text-primary")}>
                      {token}
                    </th>
                    <td className={cn(cell, "text-body-sm text-secondary")}>{use}</td>
                    <td className={cell}>
                      <Swatch value={light[`--${token}`]} page={light["--background"]} ink={light["--secondary"]} />
                    </td>
                    <td className={cell}>
                      <Swatch value={dark[`--${token}`]} page={dark["--background"]} ink={dark["--secondary"]} />
                    </td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </Section>

      <Section
        id="accent"
        title="Changing the orange"
        lead={
          <>
            Set the five <code className={inlineCode}>sail</code> tokens after orza&apos;s. Keep{" "}
            <code className={inlineCode}>on-sail</code> on <code className={inlineCode}>sail</code>, and{" "}
            <code className={inlineCode}>sail-text</code> on the page, at a contrast of at least 4.5:1. Quicksilver reads the
            token, so the metal turns your colour too.
          </>
        }
      >
        <CodeBlock code={accentCss} lang="css" title="globals.css" />
      </Section>

      <Section
        id="type"
        title="Type"
        lead={
          <>
            Geist Sans for everything people read and Geist Mono for code and keys. Each size carries its own line height, weight
            and tracking, so <code className={inlineCode}>text-headline-sm</code> needs no weight class. Headings use{" "}
            <code className={inlineCode}>--font-display</code>, which you can point at another face.
          </>
        }
      >
        <ul className="flex flex-col divide-y divide-border rounded-lg shadow-hairline">
          {typeScale.map(([token, className, use]) => (
            <li key={token} className="flex flex-col gap-1 px-4 py-4 sm:flex-row sm:items-baseline sm:gap-6">
              <div className="flex shrink-0 flex-col sm:w-44">
                <code className="font-mono text-mono-md text-primary">text-{token}</code>
                <span className="text-body-sm text-tertiary">
                  {theme[`--text-${token}`]} · {use}
                </span>
              </div>
              <p className={cn("min-w-0 truncate text-primary", className)}>Ship it calmly</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="shape"
        title="Radius and elevation"
        lead={
          <>
            Inner radius is the outer radius minus the padding. Buttons are never pills: <code className={inlineCode}>rounded-full</code>{" "}
            is for badges, avatars and dots. Depth comes from 1px hairlines drawn as shadows, so they never shift layout.
          </>
        }
      >
        <div className="grid gap-px overflow-hidden rounded-lg bg-border shadow-hairline sm:grid-cols-5">
          {radii.map(([token, className, use]) => (
            <div key={token} className="flex flex-col gap-3 bg-background p-4">
              <span aria-hidden className={cn("size-12 bg-surface-raised shadow-[inset_0_0_0_1px_var(--border-strong)]", className)} />
              <div className="flex flex-col">
                <code className="font-mono text-mono-md text-primary">{className}</code>
                <span className="text-body-sm text-tertiary">
                  {theme[`--radius-${token}`]} · {use}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="grid gap-6 rounded-lg bg-surface p-6 shadow-hairline sm:grid-cols-4">
          {shadows.map(([token, className, use]) => (
            <div key={token} className="flex flex-col gap-3">
              <span aria-hidden className={cn("h-16 rounded-lg bg-surface-overlay", className)} />
              <div className="flex flex-col">
                <code className="font-mono text-mono-md text-primary">{className}</code>
                <span className="text-body-sm text-tertiary">{use}</span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="motion"
        title="Motion"
        lead={
          <>
            Durations are plain variables and curves are <code className={inlineCode}>ease-*</code> utilities. Animate transform and
            opacity only. With reduced motion, components keep opacity fades of 150ms or less.
          </>
        }
      >
        <div role="region" aria-label="Motion tokens" tabIndex={0} className="overflow-x-auto rounded-lg shadow-hairline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare">
          <table className="w-full min-w-xl border-collapse text-left">
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className={head}>Token</th>
                <th scope="col" className={head}>Duration</th>
                <th scope="col" className={head}>Use</th>
              </tr>
            </thead>
            <tbody>
              {motion.map(([token, use]) => (
                <tr key={token} className="border-b border-border last:border-0">
                  <th scope="row" className={cn(cell, "font-mono text-mono-md font-normal whitespace-nowrap text-primary")}>
                    --duration-{token}
                  </th>
                  <td className={cn(cell, "font-mono text-mono-md text-secondary")}>{light[`--duration-${token}`]}</td>
                  <td className={cn(cell, "text-body-sm text-secondary")}>{use}</td>
                </tr>
              ))}
              {(["standard", "enter", "exit", "reveal"] as const).map((curve) => (
                <tr key={curve} className="border-b border-border last:border-0">
                  <th scope="row" className={cn(cell, "font-mono text-mono-md font-normal whitespace-nowrap text-primary")}>
                    ease-{curve}
                  </th>
                  <td className={cn(cell, "font-mono text-mono-md text-secondary")}>{theme[`--ease-${curve}`]}</td>
                  <td className={cn(cell, "text-body-sm text-secondary")}>
                    {curve === "standard" ? "Hover and state changes" : curve === "reveal" ? "Reveals" : `Things that ${curve}`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        id="shadcn"
        title="Next to shadcn's theme"
        lead={
          <>
            Some names match shadcn&apos;s default theme but mean something else. In a project that already ran{" "}
            <code className={inlineCode}>shadcn init</code>, orza&apos;s values win for these in{" "}
            <code className={inlineCode}>:root</code> and <code className={inlineCode}>.dark</code>, so check stock components that
            use them.
          </>
        }
      >
        <div role="region" aria-label="Shared token names" tabIndex={0} className="overflow-x-auto rounded-lg shadow-hairline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare">
          <table className="w-full min-w-xl border-collapse text-left">
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className={head}>Name</th>
                <th scope="col" className={head}>orza</th>
                <th scope="col" className={head}>shadcn</th>
              </tr>
            </thead>
            <tbody className="text-body-sm text-secondary">
              <tr className="border-b border-border">
                <th scope="row" className={cn(cell, "font-mono text-mono-md font-normal text-primary")}>primary</th>
                <td className={cell}>Text ink and the primary button fill</td>
                <td className={cell}>Button fill, paired with primary-foreground</td>
              </tr>
              <tr className="border-b border-border">
                <th scope="row" className={cn(cell, "font-mono text-mono-md font-normal text-primary")}>secondary</th>
                <td className={cell}>Muted grey text</td>
                <td className={cell}>Secondary button fill</td>
              </tr>
              <tr>
                <th scope="row" className={cn(cell, "font-mono text-mono-md font-normal text-primary")}>background, border</th>
                <td className={cell}>orza&apos;s page and hairline</td>
                <td className={cell}>Your existing values</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="max-w-[65ch] text-body-md text-secondary">
          Your own <code className={inlineCode}>@theme</code> entries win where both define one, such as{" "}
          <code className={inlineCode}>--radius-md</code> or <code className={inlineCode}>--font-sans</code>. Class merging uses{" "}
          <code className={inlineCode}>lib/orza-utils.ts</code>, which knows orza&apos;s token names; a stock{" "}
          <code className={inlineCode}>cn</code> reads <code className={inlineCode}>text-label-md</code> as a colour and drops it.
        </p>
      </Section>
    </article>
  )
}
