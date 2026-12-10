import type { ComponentDoc } from "../types"

const author = "nios-x"

const blockRules = [
  "Blocks are full-width bands: a 1px hairline on top and a 1200px container with 24px sides (16px on mobile), so their edges line up with Navbar. Full-width sections keep square edges. 96px of vertical padding, 64px on mobile.",
  "Let the heading open the section. Add an eyebrow only when it says something the heading does not.",
  "One Flare action per page. If the hero has it, demote the other blocks' main buttons to primary or secondary.",
  "Replace the sample copy with your own. Keep it short, in sentence case, with no exclamation marks.",
]

const blockProps = (component: string, element: string, extra: ComponentDoc["props"][number]["props"] = []) => ({
  component,
  description: `A <${element}>. Every prop is optional and has sample content.`,
  props: [
    { name: "eyebrow", type: "ReactNode", description: "An optional mono line above the heading." },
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
      "Deck's signature hero: a sun of molten metal comes up over the bottom edge and a small boat sails in across it.",
    registry: "horizon-hero",
    files: ["horizon-hero.tsx"],
    exports: ["HorizonHero", "HorizonHeroEyebrow", "HorizonHeroTitle", "HorizonHeroDescription", "HorizonHeroActions"],
    usage: `<HorizonHero>
  <HorizonHeroEyebrow>Deploy platform</HorizonHeroEyebrow>
  <HorizonHeroTitle>
    Ship it <TideText words={["calmly", "daily"]} className="text-sail" />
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
        description: "The sun rises and the boat comes in once; after that only the metal moves. The headline's one orange word is a Tide Text.",
      },
    ],
    props: [
      {
        component: "HorizonHero",
        description: "A <section>. Children sit centred in the 1200px container.",
        props: [{ name: "backdrop", type: "ReactNode", description: "Replaces the sun and the boat, such as a Bioluminescence shader." }],
      },
      { component: "HorizonHeroTitle", description: "The page's one <h1>, display-xl on desktop.", props: [] },
      { component: "HorizonHeroEyebrow, HorizonHeroDescription, HorizonHeroActions", description: "A <p>, a <p> and a <div>.", props: [] },
    ],
    rules: [
      ...blockRules,
      "The sun is the one large piece of Quicksilver orza allows. Keep text above it, not on it.",
      "The sun and the boat move with transform only, once. With reduced motion they and the metal hold still.",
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
  title="Everything between push and production"
  features={[
    { icon: GitBranchIcon, title: "A URL for every branch", description: "…", span: 8 },
    { icon: UndoIcon, title: "Undo in one click", description: "…", span: 4, tone: "metal" },
  ]}
/>`,
    demos: [{ slug: "default", title: "Default", description: "Cells span 8 and 4 columns and share a 1px gap, so the grid reads as one cut sheet." }],
    props: [
      blockProps("Features", "section", [
        { name: "description", type: "ReactNode", description: "One line of lead text." },
        {
          name: "features",
          type: "Feature[]",
          description: "{ icon, title, description, span: 4 | 6 | 8 | 12, eyebrow?, visual?, tone? }. A row's spans add up to 12. tone makes a cell ink, plain or in an edge of liquid metal.",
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
    demos: [{ slug: "default", title: "Default", description: "Yearly billing is on. The featured plan is an ink card in an edge of liquid metal." }],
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
      "Only the featured plan is ink, lit, and has the Flare button; the others stay plain with secondary buttons.",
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
    demos: [{ slug: "default", title: "Default", description: "An ink band in both themes. The command sits in an edge of liquid metal, and Copy shows a check for 1.5s." }],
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
    description: "The page footer: brand, tagline and an optional status Beacon, then link columns and a small line along the bottom.",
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
          { name: "status", type: "string | null", description: "The Beacon's text. Drive it from your status page, or pass null to leave it out." },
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
      "The band every Deck block sits in: a hairline across the top and a container that lines up with Navbar. Use it for your own sections.",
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
          { name: "eyebrow", type: "ReactNode", description: "An optional mono line above the heading." },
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
