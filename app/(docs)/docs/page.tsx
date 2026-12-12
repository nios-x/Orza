import Link from "next/link"
import type { ReactNode } from "react"

import { CodeBlock } from "@/components/docs/code-block"
import { InstallCommand } from "@/components/docs/install-command"
import { JsonLd } from "@/components/site/json-ld"
import { componentDocs } from "@/lib/docs/components"
import { registryConfig, site } from "@/lib/docs/site"
import { breadcrumbSchema, pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Get started: install orza with the shadcn CLI",
  description:
    "Add orza's free React components to any Next.js or Vite project with Tailwind CSS v4: set up the shadcn registry once, then install any component by name.",
  path: "/docs",
})

/** Questions people search for, answered in plain words. Also sent as FAQPage data. */
const questions: { question: string; answer: string }[] = [
  {
    question: "Is orza free?",
    answer:
      "Yes. orza is open source under the MIT licence, free for personal and commercial projects. There is no account, no runtime package and nothing to pay for.",
  },
  {
    question: "How is orza different from shadcn/ui?",
    answer:
      "orza is a shadcn registry: it uses the same CLI and the same copy-the-source model, and its components sit next to shadcn/ui's. It brings its own design system (ink, paper and one orange, with thin edges of liquid metal), motion and WebGL effects, landing-page blocks and deploy UI.",
  },
  {
    question: "Which frameworks does orza work with?",
    answer:
      "Any React 19 project with Tailwind CSS v4 and a components.json, such as Next.js, Vite, React Router or Astro. Every change is tested by installing every component into fresh Next.js and Vite apps.",
  },
  {
    question: "Does orza support dark mode?",
    answer:
      "Yes. orza is light by default, and the dark class on <html>, or on any element, switches to the dark theme. Every component is tested in both.",
  },
  {
    question: "Are the components accessible?",
    answer:
      "They are built on Radix primitives where they exist, work with the keyboard and show a visible focus ring. axe checks every demo against WCAG 2.2 AA in both themes, and every animation has a reduced-motion version.",
  },
  {
    question: "Can AI coding agents use orza?",
    answer:
      "Yes. Every component page has a Copy prompt button for Claude Code, Cursor and other agents, the site publishes llms.txt, and an MCP server lists, searches and returns components.",
  },
]

const faqSchema = {
  "@type": "FAQPage",
  mainEntity: questions.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
}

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
      <JsonLd data={[breadcrumbSchema([["Docs", "/docs"]]), faqSchema]} />
      <header className="flex flex-col gap-4">
        <h1 className="text-headline-lg text-primary">Introduction</h1>
        <p className="max-w-[65ch] text-body-lg text-secondary">
          orza is a free, open-source library of {componentDocs.length} React components and landing-page blocks for Tailwind CSS
          v4 and shadcn/ui, from buttons, dialogs and tables to WebGL shader backdrops. You install them with the shadcn CLI,
          and once a component is in your project, it is your code.
        </p>
      </header>

      <Section id="installation" title="Installation">
        <p className={prose}>
          You need React 19, Tailwind CSS v4 and a project set up with shadcn. Next.js and Vite are tested on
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
          palette is ink, paper and one orange, which is heat: it shows where something is on, live or under the pointer. To use your own colour,
          change <code className={inlineCode}>--sail</code>, <code className={inlineCode}>--on-sail</code> (what sits on it),{" "}
          <code className={inlineCode}>--sail-text</code> and <code className={inlineCode}>--sail-muted</code>. Type, radius, shadows
          and easing are CSS variables too, so you can retune orza in one place.
        </p>
        <p className={prose}>
          Some token names, such as <code className={inlineCode}>primary</code> and{" "}
          <code className={inlineCode}>secondary</code>, match shadcn&apos;s default theme but mean different things.
          <Link href="/docs/theming" className={textLink}>
            Theming
          </Link>{" "}
          lists every token in both themes and explains what changes in a project that already ran{" "}
          <code className={inlineCode}>shadcn init</code>.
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

      <Section id="questions" title="Questions">
        <dl className="flex flex-col gap-6">
          {questions.map(({ question, answer }) => (
            <div key={question} className="flex flex-col gap-1.5">
              <dt className="text-title-md text-primary">{question}</dt>
              <dd className={prose}>{answer}</dd>
            </div>
          ))}
        </dl>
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
