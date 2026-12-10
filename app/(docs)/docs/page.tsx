import type { Metadata } from "next"
import Link from "next/link"
import type { ReactNode } from "react"

import { CodeBlock } from "@/components/docs/code-block"
import { InstallCommand } from "@/components/docs/install-command"
import { site } from "@/lib/docs/site"

export const metadata: Metadata = {
  title: "Introduction",
  description: "Install orza components with the shadcn CLI and theme them with orza's tokens.",
}

const registryConfig = `{
  "registries": {
    "@orza": "${site.url}/r/{name}.json"
  }
}`

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-20 flex-col gap-4">
      <h2 id={`${id}-title`} className="text-headline-sm text-primary">
        {title}
      </h2>
      {children}
    </section>
  )
}

const prose = "max-w-[65ch] text-body-md text-secondary"
const inlineCode = "font-mono text-mono-md text-primary"
const textLink = "text-primary underline underline-offset-4 hover:text-flare"

export default function DocsPage() {
  return (
    <article className="flex max-w-3xl flex-col gap-14">
      <header className="flex flex-col gap-4">
        <p className="font-mono text-eyebrow text-tertiary uppercase">Docs</p>
        <h1 className="text-headline-lg text-primary">Introduction</h1>
        <p className="max-w-[65ch] text-body-lg text-secondary">
          orza is the component library of Rwaft: monochrome, motion-first React components and landing-page blocks built on
          Tailwind CSS v4 and Motion. You install them with the shadcn CLI, and once a component is in your project, it
          is your code.
        </p>
      </header>

      <Section id="installation" title="Installation">
        <p className={prose}>
          You need React 18 or 19, Tailwind CSS v4 and a project set up with shadcn. Next.js and Vite are tested on
          every change. If your project has no <code className={inlineCode}>components.json</code> yet, run:
        </p>
        <InstallCommand command="npx shadcn@latest init" />
        <p className={prose}>
          Then add the orza registry to <code className={inlineCode}>components.json</code>:
        </p>
        <CodeBlock code={registryConfig} lang="json" title="components.json" />
        <p className={prose}>Now add components by name:</p>
        <InstallCommand command="npx shadcn@latest add @orza/button" />
        <p className={prose}>
          The CLI copies the component into <code className={inlineCode}>components/ui</code>, adds orza&apos;s theme
          tokens to your global CSS and installs what the component needs. Deck blocks such as{" "}
          <code className={inlineCode}>@orza/pricing</code> land in <code className={inlineCode}>components/blocks</code>{" "}
          and bring the components they use with them.
        </p>
      </Section>

      <Section id="theming" title="Theming">
        <p className={prose}>
          orza is light by default. Add the <code className={inlineCode}>dark</code> class to{" "}
          <code className={inlineCode}>&lt;html&gt;</code>, or to any element, for the dark theme, as shadcn does. The
          palette is monochrome: ink and paper, with colour only for status, the shader backdrops (<code className={inlineCode}>silk</code> and{" "}
          <code className={inlineCode}>aurora</code> tokens) and small live signals (
          <code className={inlineCode}>iris</code> tokens). Colours, type, radius, shadows and easing are CSS variables, so
          you can retune orza in one place.
        </p>
        <p className={prose}>
          Some token names, such as <code className={inlineCode}>primary</code> and{" "}
          <code className={inlineCode}>secondary</code>, match shadcn&apos;s default theme but mean different things.
          The{" "}
          <a href={`${site.github}#token-names`} className={textLink}>
            token names table
          </a>{" "}
          explains what changes in a project that already ran <code className={inlineCode}>shadcn init</code>.
        </p>
      </Section>

      <Section id="agents" title="Using orza with AI agents">
        <p className={prose}>
          Every component page has a Copy prompt button. It copies the install command, the import, a usage example,
          the props and the design rules that apply, ready to paste into Claude Code, Cursor or another agent. The full
          design system is in{" "}
          <a href={`${site.github}/blob/main/DESIGN.md`} className={textLink}>
            DESIGN.md
          </a>
          .
        </p>
        <p className={prose}>
          <a href="/llms.txt" className={textLink}>
            llms.txt
          </a>{" "}
          lists every component with its install command. orza also runs an MCP server at{" "}
          <code className={inlineCode}>{site.url}/mcp</code> with three tools: list, search and get a component, which
          returns its prompt and source. Add it to Claude Code with:
        </p>
        <CodeBlock code={`claude mcp add --transport http orza ${site.url}/mcp`} lang="bash" />
      </Section>

      <Section id="next" title="Next">
        <p className={prose}>
          Browse{" "}
          <Link href="/components" className={textLink}>
            all components
          </Link>{" "}
          or start with the{" "}
          <Link href="/components/button" className={textLink}>
            Button
          </Link>
          .
        </p>
      </Section>
    </article>
  )
}
