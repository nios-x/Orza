import type { ComponentDoc } from "../types"

const author = "nios-x"

const motionRules = [
  "Animate only transform and opacity (plus filter: blur for reveals); it must stay smooth at 4× CPU throttling.",
  "Write the reduced-motion version with the effect: no transforms, opacity fades of 150ms or less.",
]

export const current: ComponentDoc[] = [
  {
    slug: "quicksilver",
    name: "Quicksilver",
    family: "current",
    description: "Liquid metal for any component: a thin edge or a fill of flowing chrome that turns orange with heat. One WebGL context draws every one on the page.",
    registry: "quicksilver",
    files: ["quicksilver.tsx"],
    exports: ["Quicksilver"],
    usage: `<div className="relative rounded-lg bg-surface-overlay p-5">
  …
  <Quicksilver ring={2} heat={deploying ? 0.85 : 0.2} />
</div>`,
    demos: [
      { slug: "default", title: "An edge and a fill", description: "With ring it is an edge that follows the element's own corners; without it, it fills the element." },
      { slug: "heat", title: "Heat", description: "From cool chrome to molten. Tie it to state: live, on, chosen." },
    ],
    props: [
      {
        component: "Quicksilver",
        description: "A <span>, aria-hidden. Its parent must be positioned, such as relative.",
        props: [
          { name: "ring", type: "number", description: "Edge width in pixels. Leave it out to fill the element." },
          { name: "heat", type: "number", default: "0.2", description: "0 is chrome, 1 is molten. Changes ease in." },
          { name: "flow", type: "number", default: "1", description: "Multiplies how fast it flows." },
          { name: "size", type: "number", default: "48", description: "Width of the bands, in pixels. Smaller for small parts." },
          { name: "color", type: "string", default: '"--sail"', description: "What it turns when hot: a CSS colour or token name, such as --danger." },
          { name: "hover", type: '"parent" | string', default: '"parent"', description: "Whose pointer heats it: the parent, or the closest ancestor matching a selector." },
          { name: "onHover", type: "boolean", default: "false", description: "Show it only while that element is hovered or holds keyboard focus." },
        ],
      },
    ],
    rules: [
      "It is an accent: a 1.5 to 3px edge, or a fill on something small, such as a switch or a progress bar. The body it edges stays ink or paper. Never fill a card or a section with it.",
      "Heat means something is live, on, chosen or under the pointer. Keep it near 0.1 to 0.3 at rest and go up to 0.85 for live.",
      "Every surface shares one WebGL context and copies its picture into its own 2D canvas, so a page can hold many. They draw at 30 frames a second, only while on screen.",
      "With reduced motion it is one still frame; without WebGL, plain colour.",
      "Decorative only: say the same thing in text or with aria.",
    ],
    tags: ["webgl", "shader", "border", "cursor"],
    signature: true,
    tile: { width: 500, scale: 0.5 },
    author,
  },
  {
    slug: "tide-text",
    name: "Tide Text",
    family: "current",
    description: "A rotating word: each one rises out of a soft blur as the last drifts away. The slot keeps the longest word's width.",
    registry: "tide-text",
    files: ["tide-text.tsx"],
    exports: ["TideText"],
    usage: `<h1>
  Ship it <TideText words={["calmly", "daily", "anywhere"]} />
</h1>`,
    demos: [
      { slug: "default", title: "In a headline", description: "The one turning word in a headline. It plays through once and settles on the last word." },
      { slug: "loop", title: "Looping", description: "loop keeps it turning. Keep endless loops for things that are live." },
    ],
    props: [
      {
        component: "TideText",
        description: "A <span>.",
        props: [
          { name: "words", type: "string[]", description: "Words in order. Screen readers hear the first one." },
          { name: "interval", type: "number", default: "2400", description: "Milliseconds each word stays." },
          { name: "loop", type: "boolean", default: "false", description: "Start over after the last word." },
        ],
      },
    ],
    rules: [
      ...motionRules,
      "Words enter rising 0.5em out of a 6px blur over 600ms on the reveal curve; with reduced motion they cross-fade in 150ms.",
      "In a headline, turn one word at most, and set it in text-tertiary or text-primary. No gradient fills on text.",
      "It pauses while the tab is hidden or an ancestor has data-orza-paused.",
    ],
    tags: ["text", "motion"],
    tile: { width: 520, scale: 0.55 },
    author,
  },
  {
    slug: "flip-text",
    name: "Flip Text",
    family: "current",
    description: "Letters flip up into place one after another, like a split-flap board. Each lands orange, then dries to ink.",
    registry: "flip-text",
    files: ["flip-text.tsx"],
    exports: ["FlipText"],
    usage: `<h2><FlipText>Built to move</FlipText></h2>
<FlipText trigger="hover">Hover to replay</FlipText>`,
    demos: [
      { slug: "default", title: "Default", description: "Plays once when it scrolls into view, 30ms between letters on the soft spring." },
      { slug: "hover", title: "Replay on hover", description: "trigger=\"hover\" replays it each time the pointer enters." },
    ],
    props: [
      {
        component: "FlipText",
        description: "A <span>. Children must be a string.",
        props: [
          { name: "children", type: "string", description: "The text. Screen readers get it whole." },
          { name: "stagger", type: "number", default: "0.03", description: "Seconds between letters." },
          { name: "trigger", type: '"view" | "hover"', default: '"view"', description: "Play once in view, or also replay on hover." },
        ],
      },
    ],
    rules: [...motionRules, "Letters rotate on the X axis from 90° with a 600px perspective. The orange is a copy on top that fades, so no colour is animated. With reduced motion the text only fades in."],
    tags: ["text", "motion"],
    tile: { width: 520, scale: 0.55 },
    author,
  },
  {
    slug: "marquee",
    name: "Marquee",
    family: "current",
    description: "A rail that scrolls forever, 40 seconds per loop, pausing on hover. For logos and testimonials.",
    registry: "marquee",
    files: ["marquee.tsx"],
    exports: ["Marquee"],
    usage: `<Marquee aria-label="Teams shipping on orza">
  <Logo1 />
  <Logo2 />
  <Logo3 />
</Marquee>`,
    demos: [
      { slug: "default", title: "Logo rail", description: "mark puts an orange pennant between the names. The second copy that makes the loop seamless is hidden from screen readers." },
      { slug: "cards", title: "Testimonials", description: "Rightward, 60 seconds per loop, 16px apart." },
    ],
    props: [
      {
        component: "Marquee",
        description: "A <div>. Give it an aria-label that says what the rail is.",
        props: [
          { name: "direction", type: '"left" | "right"', default: '"left"', description: "Which way the rail moves." },
          { name: "duration", type: "number", default: "40", description: "Seconds per loop." },
          { name: "gap", type: "string", default: '"2rem"', description: "Any CSS length between items." },
          { name: "pauseOnHover", type: "boolean", default: "true", description: "Pause while hovered or while focus is inside." },
          { name: "fade", type: "boolean", default: "true", description: "Fade the rail out at both edges. Turn it off for filled cards." },
          { name: "mark", type: "boolean", default: "false", description: "Put an orange pennant after every item." },
        ],
      },
    ],
    keyboard: [{ keys: "Tab", action: "Focus inside the rail pauses it; the hidden copy is skipped." }],
    rules: [
      ...motionRules,
      "40 seconds per loop, linear, and it pauses on hover.",
      "With reduced motion the rail stops and scrolls by hand instead.",
    ],
    tags: ["marketing", "motion"],
    author,
  },
  {
    slug: "reveal",
    name: "Reveal",
    family: "current",
    description: "Sections and cards fade in and lift 12px as they scroll into view, once, 60ms apart.",
    registry: "reveal",
    files: ["reveal.tsx"],
    exports: ["Reveal", "RevealGroup", "RevealItem"],
    usage: `<Reveal>
  <h2>One section</h2>
</Reveal>

<RevealGroup className="grid grid-cols-3 gap-3">
  <RevealItem>…</RevealItem>
  <RevealItem>…</RevealItem>
</RevealGroup>`,
    demos: [{ slug: "default", title: "Staggered cards", description: "700ms on the reveal curve with a touch of blur, each card 60ms after the last." }],
    props: [
      {
        component: "Reveal",
        description: "A motion.div. Also accepts its props.",
        props: [
          { name: "delay", type: "number", default: "0", description: "Seconds to wait once in view." },
          { name: "sheet", type: "boolean", default: "false", description: "Uncover it from under a solid orange sheet that pulls away to the right. Also on RevealItem." },
        ],
      },
      { component: "RevealGroup", description: "Staggers its RevealItem children by 60ms.", props: [] },
    ],
    rules: [...motionRules, "700ms, 12px up, blur 4px to 0, 60ms stagger, once per element; with reduced motion a 150ms fade only."],
    tags: ["layout", "motion"],
    tile: { width: 640, scale: 0.45 },
    author,
  },
  {
    slug: "number-ticker",
    name: "Number Ticker",
    family: "current",
    description: "A number that rolls into place like an odometer when it scrolls into view, and again when it changes.",
    registry: "number-ticker",
    files: ["number-ticker.tsx"],
    exports: ["NumberTicker"],
    usage: `<NumberTicker value={12480} />
<NumberTicker value={0.9998} format={{ style: "percent", maximumFractionDigits: 2 }} />`,
    demos: [
      { slug: "default", title: "Stats", description: "Wheels roll right to left on the soft spring, in tabular numbers." },
      {
        slug: "live",
        title: "Live value",
        description: "Change value and only the wheels that differ roll.",
        interact: { action: "click", selector: "button" },
      },
    ],
    props: [
      {
        component: "NumberTicker",
        description: "A <span>.",
        props: [
          { name: "value", type: "number", description: "The number to show." },
          { name: "locale", type: "string", description: "Locale for Intl.NumberFormat." },
          { name: "format", type: "Intl.NumberFormatOptions", description: "Percent, currency, fraction digits and so on." },
        ],
      },
    ],
    rules: [...motionRules, "Each digit is a wheel moved with translateY; screen readers get the formatted number.", "Always tabular numbers."],
    tags: ["text", "data", "motion"],
    tile: { width: 576, scale: 0.5 },
    author,
  },
  {
    slug: "wake-trail",
    name: "Wake Trail",
    family: "current",
    description: "Current's signature piece: a drop of mercury that runs after the cursor, stretches into a tail as it speeds up and pools where it stops.",
    registry: "wake-trail",
    files: ["wake-trail.tsx"],
    exports: ["WakeTrail"],
    usage: `<WakeTrail className="h-80 rounded-xl">
  <YourHero />
</WakeTrail>`,
    demos: [{ slug: "default", title: "Default", description: "Move a mouse or pen across. Touch draws nothing, and nothing outside the area." }],
    props: [
      {
        component: "WakeTrail",
        description: "A <div> that holds the trail area.",
        props: [
          { name: "length", type: "number", default: "10", description: "How long the tail is, 2 to 16." },
          { name: "size", type: "number", default: "13", description: "Radius of the drop, in pixels. The tail tapers from it." },
        ],
      },
    ],
    rules: [
      ...motionRules,
      "Opt-in on one area, never applied to the whole page.",
      "A small WebGL shader draws it over the content, so React does not re-render while the pointer moves.",
      "With reduced motion there is no trail.",
    ],
    tags: ["cursor", "motion"],
    signature: true,
    author,
  },
  {
    slug: "spotlight-card",
    name: "Spotlight Card",
    family: "current",
    description: "A card whose edge turns to liquid metal under the pointer, molten at the part nearest the cursor. For gallery tiles and pricing cards.",
    registry: "spotlight-card",
    files: ["spotlight-card.tsx"],
    exports: ["SpotlightCard"],
    usage: `<SpotlightCard>
  <h3>Pro</h3>
  <p>Unlimited projects.</p>
</SpotlightCard>`,
    demos: [
      {
        slug: "default",
        title: "Pricing cards",
        description: "Move along the edge: the metal heats where you are. It also shows on focus inside the card.",
        interact: { action: "hover", selector: "[data-slot=spotlight-card]" },
      },
    ],
    props: [
      {
        component: "SpotlightCard",
        description: "A <div>. Also accepts its attributes.",
        props: [
          { name: "lit", type: "boolean", default: "false", description: "Keeps the edge on, for the one card that matters." },
          { name: "asChild", type: "boolean", default: "false", description: "Makes your link the card, with the Flare focus ring." },
        ],
      },
    ],
    keyboard: [{ keys: "Tab", action: "Focus inside the card shows the metal edge." }],
    rules: [
      ...motionRules,
      "The edge is Quicksilver with ring={2}. Light one card at a time: lit is for the featured plan, not for every card.",
      "Use it on gallery tiles and pricing cards, never on forms.",
      "With reduced motion the metal holds still and only fades.",
    ],
    tags: ["card", "cursor", "motion"],
    tile: { width: 576, scale: 0.5 },
    author,
  },
  {
    slug: "ripple-text",
    name: "Ripple Text",
    family: "current",
    description: "Text as water: a ring of liquid metal runs out through the letters, bending them as it passes, and leaves them flat and inked again.",
    registry: "ripple-text",
    files: ["ripple-text.tsx"],
    exports: ["RippleText"],
    usage: `<h2 className="font-display text-display-lg">
  <RippleText>Make waves</RippleText>
</h2>`,
    demos: [{ slug: "default", title: "In a display heading", description: "One drop falls when it comes into view. Move the pointer over the words for more; press for a bigger one." }],
    props: [
      {
        component: "RippleText",
        description: "A <span>. Children must be a single line of text.",
        props: [
          { name: "children", type: "string", description: "The text. It stays in the DOM for screen readers and selection." },
          { name: "strength", type: "number", default: "1", description: "How far the rings push the letters, 0 to 2." },
        ],
      },
    ],
    rules: [
      "WebGL runs one fragment shader on a full-screen triangle (lib/orza-gl.ts): no textures beyond what the effect needs, device pixel ratio capped.",
      "It renders only while on screen, with the tab visible and no data-orza-paused ancestor. With reduced motion it draws one still frame or falls back to CSS.",
      "The ring is chrome with an orange core, the sail token, read from CSS and re-read when the theme changes. No hex in the shader's callers.",
      "The texture is drawn from the element's own font and colour on its real baseline, so the canvas matches the DOM text.",
      "It draws only while a ring is still going out, at most six at once, then stops.",
    ],
    tags: ["text", "webgl", "shader", "cursor"],
    tile: { width: 560, scale: 0.55 },
    author,
  },
  {
    slug: "bioluminescence",
    name: "Bioluminescence",
    family: "current",
    description: "A shader backdrop of fine threads of light, like the lines on a sea chart, that drift with the swell and bend and burn orange where the pointer stirs them.",
    registry: "bioluminescence",
    files: ["bioluminescence.tsx"],
    exports: ["Bioluminescence"],
    usage: `<section className="relative isolate overflow-hidden">
  <Bioluminescence gap={20} />
  <h1 className="w-fit bg-background p-6">…</h1>
</section>`,
    demos: [{ slug: "default", title: "Beside a heading", description: "Move the pointer through it. The heading sits on a piece of the page cut out of the corner." }],
    props: [
      {
        component: "Bioluminescence",
        description: "A <div>, aria-hidden. Also accepts its attributes.",
        props: [
          { name: "colors", type: "string[]", default: "border-strong, primary, sail", description: "Three colours: a thread at rest, its glint, and where it burns. CSS colours or token names." },
          { name: "gap", type: "number", default: "16", description: "Roughly how many pixels lie between two threads." },
          { name: "speed", type: "number", default: "1", description: "Multiplies time. Changes ease in; 0 holds it still." },
          { name: "className", type: "string", description: "Size or fade it, such as a mask on one edge." },
        ],
      },
    ],
    rules: [
      "WebGL runs one fragment shader on a full-screen triangle (lib/orza-gl.ts): no textures beyond what the effect needs, device pixel ratio capped.",
      "It renders only while on screen, with the tab visible and no data-orza-paused ancestor. With reduced motion it draws one still frame or falls back to CSS.",
      "Each thread joins points of the same height, so they never cross. Colours are tokens, re-read when the theme changes.",
      "Decorative only: put text on a solid piece of background, never straight on the threads.",
    ],
    tags: ["background", "webgl", "shader"],
    tile: { width: 640, scale: 0.45 },
    author,
  },
  {
    slug: "silk",
    name: "Silk",
    family: "current",
    description: "A shader backdrop of folded, lacquered silk that twists around the pointer. Colours, scale, folds and speed are props.",
    registry: "silk",
    files: ["silk.tsx"],
    exports: ["Silk"],
    usage: `<section className="relative isolate overflow-hidden">
  <Silk speed={building ? 2.4 : 1} />
  <div className="rounded-lg bg-surface-overlay p-6 shadow-overlay">…</div>
</section>`,
    demos: [{ slug: "default", title: "Default", description: "Move the pointer across it: the cloth twists around the cursor and settles when it leaves." }],
    props: [
      {
        component: "Silk",
        description: "A <div>, aria-hidden. Also accepts its attributes.",
        props: [
          { name: "colors", type: "string[]", default: "silk tokens", description: "Two to six colours, shadow to highlight: CSS colours or token names." },
          { name: "scale", type: "number", default: "1.5", description: "Zoom. Higher shows more, smaller folds." },
          { name: "intensity", type: "number", default: "0.55", description: "How deep the folds are, 0 to 1." },
          { name: "speed", type: "number", default: "1", description: "Multiplies time. Changes ease in; 0 holds it still." },
          { name: "grain", type: "number", default: "0.042", description: "Film grain, 0 to 1." },
          { name: "twist", type: "number", default: "0.65", description: "How far the pointer twists the cloth, 0 to 1." },
        ],
      },
    ],
    rules: [
      "WebGL runs one fragment shader on a full-screen triangle (lib/orza-gl.ts): no textures, with the pixel ratio and the total pixel count capped.",
      "It renders only while on screen, with the tab visible and no data-orza-paused ancestor. With reduced motion it draws one still frame.",
      "Decorative only. Put text and controls on an opaque surface (bg-surface-overlay), never straight on the shader: its light and dark areas move.",
      "One shader backdrop per view. It is the colour on the page, so keep everything around it monochrome.",
      "Changes to speed ease in, so it can follow state, such as a build in progress. The recipe is from the 21st.dev Shader Builder.",
    ],
    tags: ["background", "webgl", "shader", "cursor"],
    tile: { width: 640, scale: 0.5 },
    author,
  },
  {
    slug: "aurora",
    name: "Aurora",
    family: "current",
    description: "A shader backdrop of northern lights with film grain. Colours, scale, folds and speed are props.",
    registry: "aurora",
    files: ["aurora.tsx"],
    exports: ["Aurora"],
    usage: `<section className="relative isolate overflow-hidden">
  <Aurora scale={1.6} />
  <div className="rounded-lg bg-surface-overlay p-6 shadow-overlay">…</div>
</section>`,
    demos: [{ slug: "default", title: "Default", description: "Curtains of light drift across and fade out towards the bottom." }],
    props: [
      {
        component: "Aurora",
        description: "A <div>, aria-hidden. Also accepts its attributes.",
        props: [
          { name: "colors", type: "string[]", default: "aurora tokens", description: "Two to six colours, night to light: CSS colours or token names." },
          { name: "scale", type: "number", default: "1.3", description: "Zoom. Higher shows more, narrower curtains." },
          { name: "intensity", type: "number", default: "0.5", description: "How much the curtains fold, 0 to 1." },
          { name: "speed", type: "number", default: "1", description: "Multiplies time. Changes ease in; 0 holds it still." },
          { name: "grain", type: "number", default: "0.16", description: "Film grain, 0 to 1." },
        ],
      },
    ],
    rules: [
      "WebGL runs one fragment shader on a full-screen triangle (lib/orza-gl.ts): no textures, with the pixel ratio and the total pixel count capped.",
      "It renders only while on screen, with the tab visible and no data-orza-paused ancestor. With reduced motion it draws one still frame.",
      "Decorative only. Put text and controls on an opaque surface (bg-surface-overlay), never straight on the shader: its light and dark areas move.",
      "One shader backdrop per view. It is the colour on the page, so keep everything around it monochrome.",
      "Three noise octaves and no blur pass: the light is soft already, so more would cost frames and show nothing. The recipe is from the 21st.dev Shader Builder.",
    ],
    tags: ["background", "webgl", "shader"],
    tile: { width: 640, scale: 0.5 },
    author,
  },
  {
    slug: "sail",
    name: "Sail",
    family: "current",
    description: "A shader backdrop of spinnaker cloth, filled by the wind, with your text printed on it. Colour, ink and wind are props.",
    registry: "sail",
    files: ["sail.tsx"],
    exports: ["Sail"],
    usage: `<section className="relative isolate overflow-hidden text-on-sail">
  <Sail text="orza" wind={18} className="font-display font-extrabold" />
  <p className="sr-only">orza</p>
</section>`,
    demos: [{ slug: "default", title: "Default", description: "Move the pointer across it: the cloth gives, and the print bends with it." }],
    props: [
      {
        component: "Sail",
        description: "A <div>, aria-hidden. Also accepts its attributes. The print uses its font, so set that with className.",
        props: [
          { name: "text", type: "string", description: "One line to print on the cloth, as large as fits. A new one wipes on with a gust." },
          { name: "textRef", type: "RefObject<HTMLElement>", description: "Print in place of this element: the text fills its box and takes its font. Defaults to the whole cloth." },
          { name: "color", type: "string", default: '"--sail"', description: "The cloth: a CSS colour or token name. Light enough for the ink to read on." },
          { name: "ink", type: "string", default: '"--on-sail"', description: "The print: a CSS colour or token name." },
          { name: "wind", type: "number", default: "14", description: "Wind in knots, 0 to 30: how fast the cloth moves and how deep it folds." },
        ],
      },
    ],
    rules: [
      "WebGL runs one fragment shader on a full-screen triangle (lib/orza-gl.ts). The print is the one texture, drawn when the text or the size changes and never per frame.",
      "It renders only while on screen, with the tab visible and no data-orza-paused ancestor. With reduced motion it draws one still frame.",
      "Decorative only: the same words must also be in the page as text. data-printed is set on it while the print shows, so you can make that text transparent.",
      "Unlike the other shader backdrops, text may sit straight on it: text-on-sail keeps a contrast of at least 4.5:1 on every fold of the default cloth. Check your own color and ink.",
      "One shader backdrop per view.",
    ],
    tags: ["background", "webgl", "shader", "text", "cursor"],
    tile: { width: 640, scale: 0.5 },
    author,
  },
]
