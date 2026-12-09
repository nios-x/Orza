import type { ComponentDoc } from "../types"

const author = "nios-x"

const blockRules = [
  "Blocks are full-width bands on the visible page grid: a 1px hairline on top, dashed lines down the 1200px container edges and a + crosshair where they cross. Full-width sections keep square edges.",
  "Sections are 96px apart on desktop and 64px on mobile. Every section opens with a mono eyebrow such as 02 / Features.",
  "One Flare action per page. If the hero has it, demote the other blocks' main buttons to primary or secondary.",
  "Replace the sample copy with your own. Keep it short, in sentence case, with no exclamation marks.",
]

const blockProps = (component: string, element: string, extra: ComponentDoc["props"][number]["props"] = []) => ({
  component,
  description: `A <${element}>. Every prop is optional and has sample content.`,
  props: [
    { name: "eyebrow", type: "ReactNode", description: "The mono line above the heading." },
    { name: "title", type: "ReactNode", description: "The section heading." },
    ...extra,
  ],
})

export const deck: ComponentDoc[] = [
  {
    slug: "horizon-hero",
    name: "Horizon Hero",
    family: "deck",
    kind: "block",
    description:
      "Deck's signature hero: the page grid made visible, slow light rays falling from above and one Flare line on the horizon.",
    registry: "horizon-hero",
    files: ["horizon-hero.tsx"],
    exports: ["HorizonHero", "HorizonHeroEyebrow", "HorizonHeroTitle", "HorizonHeroDescription", "HorizonHeroActions"],
    usage: `<HorizonHero>
  <HorizonHeroEyebrow>Deploy platform</HorizonHeroEyebrow>
  <HorizonHeroTitle>
    Ship it <TideText words={["calmly", "daily"]} className="font-serif font-normal text-flare italic" />
  </HorizonHeroTitle>
  <HorizonHeroDescription>Push a branch and get a preview URL.</HorizonHeroDescription>
  <HorizonHeroActions>
    <SonarButton variant="flare" size="lg">Start deploying</SonarButton>
  </HorizonHeroActions>
</HorizonHero>`,
    demos: [
      {
        slug: "default",
        title: "With Tide Text",
        description: "The rays rise in once over 2.4s. The headline's one Flare word is a Tide Text.",
      },
    ],
    props: [
      {
        component: "HorizonHero",
        description: "A <section>. Children sit centred in the 1200px container.",
        props: [
          { name: "drift", type: "boolean", default: "false", description: "Adds an 18-second sway to the rays after they rise in." },
        ],
      },
      { component: "HorizonHeroTitle", description: "The page's one <h1>, display-xl on desktop.", props: [] },
      { component: "HorizonHeroEyebrow, HorizonHeroDescription, HorizonHeroActions", description: "A <p>, a <p> and a <div>.", props: [] },
    ],
    rules: [
      ...blockRules,
      "The rays and the cursor spotlight are the only gradients orza allows. Rays are primary at 12% (5% in light) fading to nothing, blurred, rotated from the top centre.",
      "The rays animate only transform and opacity, and stand still with reduced motion.",
      "display-xl appears once per page, here.",
    ],
    tags: ["hero", "grid", "motion"],
    signature: true,
    author,
  },
  {
    slug: "features",
    name: "Features",
    family: "deck",
    kind: "block",
    description: "Features on a bento grid. Each cell carries a small live visual built from orza parts, and the grid reveals on scroll.",
    registry: "features",
    files: ["features.tsx"],
    exports: ["Features", "type Feature"],
    usage: `<Features
  eyebrow="02 / Features"
  title="Everything between push and production"
  features={[
    { icon: GitBranchIcon, eyebrow: "01 / Preview", title: "A URL for every branch", description: "…", span: 8 },
    { icon: UndoIcon, eyebrow: "02 / Rollback", title: "Undo in one click", description: "…", span: 4 },
  ]}
/>`,
    demos: [{ slug: "default", title: "Default", description: "Cells span 8 and 4 columns and share a 1px gap, so the grid reads as one cut sheet." }],
    props: [
      blockProps("Features", "section", [
        { name: "description", type: "ReactNode", description: "One line of lead text." },
        {
          name: "features",
          type: "Feature[]",
          description: "{ icon, eyebrow, title, description, span: 4 | 6 | 8 | 12, visual? }. A row's spans add up to 12.",
        },
      ]),
    ],
    rules: [
      ...blockRules,
      "Bento cells span 4, 6 or 8 columns and share a 1px gap that shows the border colour.",
      "Cell visuals are illustrations: inert and hidden from assistive tech, so the text carries the meaning.",
      "The grid reveals once on scroll: 12px up and a fade over 700ms.",
    ],
    tags: ["features", "bento", "grid"],
    author,
  },
  {
    slug: "pricing",
    name: "Pricing",
    family: "deck",
    kind: "block",
    description: "Three plans on Spotlight Cards with a monthly or yearly switch. Prices roll to the new value with Number Ticker.",
    registry: "pricing",
    files: ["pricing.tsx"],
    exports: ["Pricing", "type Plan"],
    usage: `<Pricing
  plans={[
    { name: "Hobby", description: "…", price: { monthly: 0, yearly: 0 }, features: ["1 project"], cta: "Start free" },
    { name: "Pro", description: "…", price: { monthly: 20, yearly: 16 }, features: ["Custom domains"], cta: "Upgrade", featured: true },
  ]}
/>`,
    demos: [{ slug: "default", title: "Default", description: "Yearly billing is on. The featured plan gets the Flare button and the Popular badge." }],
    props: [
      blockProps("Pricing", "section", [
        { name: "description", type: "ReactNode", description: "One line of lead text." },
        {
          name: "plans",
          type: "Plan[]",
          description: "{ name, description, price: { monthly, yearly }, features, cta, featured? }. Prices are per month.",
        },
        { name: "currency", type: "string", default: '"USD"', description: "ISO currency code for Intl.NumberFormat." },
      ]),
    ],
    keyboard: [{ keys: "Space", action: "On the switch, toggles yearly billing." }],
    rules: [
      ...blockRules,
      "Only the featured plan uses the Flare button; the others are secondary.",
      "Pricing cards carry the cursor spotlight; it fades in on hover and on focus inside the card.",
    ],
    tags: ["pricing", "plans", "cards"],
    author,
  },
  {
    slug: "testimonials",
    name: "Testimonials",
    family: "deck",
    kind: "block",
    description: "Two rails of quotes moving in opposite directions on Marquee. They pause on hover and stop with reduced motion.",
    registry: "testimonials",
    files: ["testimonials.tsx"],
    exports: ["Testimonials", "type Testimonial"],
    usage: `<Testimonials
  testimonials={[
    { quote: "Deploys went from a ritual to a non-event.", name: "Asha Rao", role: "Platform lead, Halyard" },
  ]}
/>`,
    demos: [
      {
        slug: "default",
        title: "Default",
        description: "Each rail takes 40s per loop. The sample quotes are placeholders: use real ones from real people.",
      },
    ],
    props: [
      blockProps("Testimonials", "section", [
        { name: "testimonials", type: "Testimonial[]", description: "{ quote, name, role }. Both rails show every quote; use six or more so a rail is wider than the page." },
      ]),
    ],
    rules: [
      ...blockRules,
      "Rails loop every 40s, linear, and pause on hover and on focus inside.",
      "With reduced motion the rails stand still and scroll by hand.",
      "Only publish quotes people actually gave you, with their permission.",
    ],
    tags: ["testimonials", "marquee", "quotes"],
    author,
  },
  {
    slug: "cta",
    name: "CTA",
    family: "deck",
    kind: "block",
    description: "The closing call to action: a headline, the install command with a copy button, and the page's main action.",
    registry: "cta",
    files: ["cta.tsx"],
    exports: ["CTA"],
    usage: `<CTA
  command="npx shadcn@latest add @orza/horizon-hero"
  actions={
    <>
      <SonarButton variant="flare" size="lg">Start building</SonarButton>
      <Button variant="ghost" size="lg" asChild><a href="/docs">Read the docs</a></Button>
    </>
  }
/>`,
    demos: [{ slug: "default", title: "Default", description: "Copy shows a check for 1.5s. The Sonar Button is the page's one Flare action." }],
    props: [
      blockProps("CTA", "section", [
        { name: "description", type: "ReactNode", description: "One line under the heading." },
        { name: "command", type: "string", description: "The command in the copy line." },
        { name: "actions", type: "ReactNode", description: "The buttons. Defaults to a Flare Sonar Button and a ghost link." },
      ]),
    ],
    rules: [
      ...blockRules,
      "If the CTA holds the page's Flare action, the hero above it uses a primary button instead.",
      "The copy button's label says what it copies, and changes to Copied for 1.5s.",
    ],
    tags: ["cta", "install", "sonar"],
    author,
  },
  {
    slug: "footer",
    name: "Footer",
    family: "deck",
    kind: "block",
    description: "The page footer on the grid: brand, tagline and a live status Beacon, then link columns and a mono line along the bottom.",
    registry: "footer",
    files: ["footer.tsx"],
    exports: ["Footer", "type FooterColumn"],
    usage: `<Footer
  status="All systems normal"
  columns={[{ title: "Docs", links: [{ label: "Installation", href: "/docs" }] }]}
/>`,
    demos: [{ slug: "default", title: "Default", description: "Three link columns. The Beacon shows the platform's status." }],
    props: [
      {
        component: "Footer",
        description: "A <footer>. Every prop is optional and has sample content.",
        props: [
          { name: "brand", type: "ReactNode", description: "Your name or logo." },
          { name: "tagline", type: "ReactNode", description: "One short line under the brand." },
          { name: "status", type: "string", description: "The Beacon's text. Point it at your status page." },
          { name: "columns", type: "FooterColumn[]", description: "{ title, links: { label, href }[] }." },
          { name: "note", type: "ReactNode", description: "The small line on the bottom left, such as the licence." },
        ],
      },
    ],
    rules: [
      ...blockRules,
      "Link columns sit in a nav labelled Footer. Links are body-sm in secondary, primary on hover.",
    ],
    tags: ["footer", "links", "status"],
    author,
  },
  {
    slug: "deck-section",
    name: "Deck Section",
    family: "deck",
    kind: "block",
    description:
      "The band every Deck block sits in: a hairline across the top, dashed lines down the container edges and a crosshair where they meet. Use it for your own sections.",
    registry: "deck-section",
    files: ["deck-section.tsx"],
    exports: ["DeckSection", "DeckHeader"],
    usage: `<DeckSection>
  <DeckHeader eyebrow="06 / FAQ" title="Questions people ask" />
  {/* your content */}
</DeckSection>`,
    demos: [{ slug: "default", title: "Default", description: "A band with a header. The other blocks install it for you." }],
    props: [
      {
        component: "DeckSection",
        description: "A <section>. Also accepts its attributes.",
        props: [{ name: "bleed", type: "ReactNode", description: "Content that spans the whole band, behind the container." }],
      },
      {
        component: "DeckHeader",
        description: "A <div>.",
        props: [
          { name: "eyebrow", type: "ReactNode", description: "The mono line above the heading." },
          { name: "title", type: "ReactNode", description: "An <h2>." },
          { name: "description", type: "ReactNode", description: "One line of lead text." },
          { name: "align", type: '"start" | "center"', default: '"start"', description: "Left-aligned or centred." },
        ],
      },
    ],
    rules: blockRules,
    tags: ["section", "grid", "layout"],
    author,
  },
]
