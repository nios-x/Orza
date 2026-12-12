import type { ComponentDoc } from "../types"

const author = "nios-x"

const radixHref = (name: string) => `https://www.radix-ui.com/primitives/docs/components/${name}`

export const hull: ComponentDoc[] = [
  {
    slug: "button",
    name: "Button",
    family: "hull",
    description: "The basic action. Four variants, three sizes, square icon sizes and a loading state that keeps its width.",
    registry: "button",
    files: ["button.tsx"],
    exports: ["Button"],
    usage: `<Button>Deploy</Button>
<Button variant="secondary">Preview</Button>
<Button variant="flare" size="lg">Start building</Button>
<Button loading>Deploying</Button>`,
    demos: [
      { slug: "variants", title: "Variants", description: "Keys with a bottom edge that the press takes away. Primary is ink and its edge turns orange on hover, Secondary is a white key, Ghost has no fill until hover, Flare is ink in an edge of liquid metal, the one hero action per page, and Danger is for what cannot be undone." },
      { slug: "sizes", title: "Sizes", description: "32, 36 and 44px tall. Icon buttons are square at the same heights." },
      { slug: "icons", title: "With icons", description: "Icons are 16px Lucide at stroke 1.5. Icon-only buttons need an aria-label." },
      { slug: "loading", title: "Loading", description: "The label is swapped for a 14px spinner, the width stays fixed and aria-busy is set." },
      { slug: "disabled", title: "Disabled", description: "40% opacity, no hover effect and a not-allowed cursor." },
      { slug: "link", title: "As a link", description: "asChild renders your <a> or <Link> with button styles." },
    ],
    props: [
      {
        component: "Button",
        description: "Also accepts every <button> attribute.",
        props: [
          { name: "variant", type: '"primary" | "secondary" | "ghost" | "flare" | "danger"', default: '"primary"', description: "Visual style. Use flare once per page, for the main action, and danger for one that deletes or cannot be undone." },
          { name: "size", type: '"sm" | "md" | "lg" | "icon-sm" | "icon" | "icon-lg"', default: '"md"', description: "Height 32, 36 or 44px. Icon sizes are square." },
          { name: "loading", type: "boolean", default: "false", description: "Shows a spinner, keeps the width, sets aria-busy and ignores clicks." },
          { name: "asChild", type: "boolean", default: "false", description: "Merges the button styles onto its only child, such as a link." },
        ],
      },
    ],
    keyboard: [
      { keys: "Tab", action: "Moves focus to the button and shows the Flare focus ring." },
      { keys: "Enter / Space", action: "Activates the button." },
    ],
    rules: [
      "Buttons are never pills: radius is rounded-md (rounded-lg at size lg).",
      "Use variant=\"flare\" for one main action per page; everything else is primary, secondary or ghost.",
      "Label with a verb, two words at most: Deploy, Copy, Install, Preview.",
      "Icon-only buttons need an aria-label.",
    ],
    tags: ["action", "form"],
    author,
  },
  {
    slug: "input",
    name: "Input",
    family: "hull",
    description: "A 36px text field. On focus the fill rises to the raised surface and the Flare ring appears.",
    registry: "input",
    files: ["input.tsx"],
    exports: ["Input"],
    usage: `<label htmlFor="project" className="text-label-sm text-secondary">Project name</label>
<Input id="project" placeholder="my-app" />`,
    demos: [
      { slug: "default", title: "With label", description: "Labels sit above the field in label-sm secondary; help text sits below in body-sm." },
      { slug: "states", title: "States", description: "Disabled, read-only and invalid. Set aria-invalid and point aria-describedby at the error text." },
    ],
    props: [
      {
        component: "Input",
        description: "Accepts every <input> attribute.",
        props: [
          { name: "type", type: "string", default: '"text"', description: "Any input type." },
          { name: "aria-invalid", type: "boolean", description: "Draws the danger hairline. Pair it with an error message." },
        ],
      },
    ],
    keyboard: [{ keys: "Tab", action: "Moves focus to the field." }],
    rules: [
      "Always pair the input with a visible <label htmlFor>; placeholders are not labels.",
      "Error text says what happened and what to do, for example \"Name is taken. Try another.\"",
    ],
    tags: ["form"],
    author,
  },
  {
    slug: "kbd",
    name: "Kbd",
    family: "hull",
    description: "A keyboard key in Geist Mono on the raised surface. Group keys pressed together with KbdGroup.",
    registry: "kbd",
    files: ["kbd.tsx"],
    exports: ["Kbd", "KbdGroup"],
    usage: `<KbdGroup>
  <Kbd>⌘</Kbd>
  <Kbd>K</Kbd>
</KbdGroup>`,
    demos: [
      { slug: "default", title: "Keys", description: "Single keys and key combinations." },
      { slug: "inline", title: "In text", description: "Kbd sits on the text baseline inside sentences." },
    ],
    props: [
      { component: "Kbd", description: "Accepts every <kbd> attribute.", props: [{ name: "children", type: "ReactNode", description: "The key label or a 12px icon." }] },
      { component: "KbdGroup", props: [{ name: "children", type: "ReactNode", description: "Two or more Kbd elements." }] },
    ],
    rules: ["Use the platform's symbols: ⌘ on macOS, Ctrl elsewhere."],
    tags: ["typography"],
    author,
  },
  {
    slug: "badge",
    name: "Badge",
    family: "hull",
    description: "A small pill for labels and status. Flare is ink in an edge of liquid metal, for the one thing that is new, featured or live; status colours are for state only.",
    registry: "badge",
    files: ["badge.tsx"],
    exports: ["Badge"],
    usage: `<Badge>Draft</Badge>
<Badge variant="flare">New</Badge>
<Badge variant="success" dot>Ready</Badge>`,
    demos: [
      { slug: "variants", title: "Variants", description: "Default, Flare and outline." },
      { slug: "status", title: "Status", description: "Info, success, warning and danger, with an optional status dot. Use them for state, never decoration." },
    ],
    props: [
      {
        component: "Badge",
        description: "Accepts every <span> attribute.",
        props: [
          { name: "variant", type: '"default" | "flare" | "outline" | "info" | "success" | "warning" | "danger"', default: '"default"', description: "Visual style." },
          { name: "dot", type: "boolean", default: "false", description: "Adds a 6px dot in the current colour." },
          { name: "asChild", type: "boolean", default: "false", description: "Merges badge styles onto its child, such as a link." },
        ],
      },
    ],
    rules: [
      "Badges are pills (rounded-full); that is one of the few places pills are allowed.",
      "Status variants describe state (Ready, Failed), never decoration.",
    ],
    tags: ["status", "typography"],
    author,
  },
  {
    slug: "tooltip",
    name: "Tooltip",
    family: "hull",
    description: "A short label on hover or keyboard focus. Inverted colours, 6px radius, opens after 300ms.",
    registry: "tooltip",
    files: ["tooltip.tsx"],
    exports: ["Tooltip", "TooltipContent", "TooltipProvider", "TooltipTrigger"],
    usage: `<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="ghost" size="icon" aria-label="Copy">
        <CopyIcon />
      </Button>
    </TooltipTrigger>
    <TooltipContent>Copy to clipboard</TooltipContent>
  </Tooltip>
</TooltipProvider>`,
    demos: [
      { slug: "default", title: "Default", interact: { action: "focus", selector: "button" } },
      { slug: "shortcut", title: "With a shortcut", description: "Kbd inside a tooltip switches to the inverted colours.", interact: { action: "focus", selector: "button" } },
      { slug: "sides", title: "Sides", description: "Top, right, bottom or left of the trigger." },
    ],
    props: [
      { component: "TooltipProvider", props: [{ name: "delayDuration", type: "number", default: "300", description: "Milliseconds before a tooltip opens." }] },
      { component: "Tooltip", props: [{ name: "open / defaultOpen / onOpenChange", type: "boolean / (open: boolean) => void", description: "Controlled or uncontrolled open state." }] },
      {
        component: "TooltipContent",
        props: [
          { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"top"', description: "Preferred side; flips when there is no room." },
          { name: "sideOffset", type: "number", default: "6", description: "Gap from the trigger in px." },
        ],
      },
    ],
    keyboard: [
      { keys: "Tab", action: "Focusing the trigger opens the tooltip." },
      { keys: "Escape", action: "Closes the tooltip." },
    ],
    rules: [
      "Wrap the app once in <TooltipProvider>.",
      "Tooltips are a few words. Never put interactive content or essential information in one.",
      "Icon-only triggers still need an aria-label.",
    ],
    tags: ["overlay"],
    primitive: { name: "Radix Tooltip", href: radixHref("tooltip") },
    author,
  },
  {
    slug: "switch",
    name: "Switch",
    family: "hull",
    description: "An on/off toggle for settings that apply at once. The thumb slides over 200ms.",
    registry: "switch",
    files: ["switch.tsx"],
    exports: ["Switch"],
    usage: `<div className="flex items-center gap-3">
  <Switch id="preview-deploys" defaultChecked />
  <label htmlFor="preview-deploys" className="text-label-md">Preview deploys</label>
</div>`,
    demos: [
      { slug: "default", title: "With label" },
      { slug: "states", title: "States", description: "Off, on and disabled." },
    ],
    props: [
      {
        component: "Switch",
        props: [
          { name: "checked / defaultChecked", type: "boolean", description: "Controlled or uncontrolled state." },
          { name: "onCheckedChange", type: "(checked: boolean) => void", description: "Called when the user toggles it." },
          { name: "disabled", type: "boolean", default: "false", description: "Dims to 40% and blocks interaction." },
        ],
      },
    ],
    keyboard: [
      { keys: "Tab", action: "Moves focus to the switch." },
      { keys: "Space", action: "Toggles it." },
    ],
    rules: [
      "Use a switch when the change applies at once; use a checkbox inside forms that are submitted.",
      "Always pair it with a <label htmlFor>.",
    ],
    tags: ["form"],
    primitive: { name: "Radix Switch", href: radixHref("switch") },
    author,
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    family: "hull",
    description: "A 16px checkbox with checked, unchecked and indeterminate states.",
    registry: "checkbox",
    files: ["checkbox.tsx"],
    exports: ["Checkbox"],
    usage: `<div className="flex items-center gap-3">
  <Checkbox id="terms" />
  <label htmlFor="terms" className="text-label-md">Accept the terms</label>
</div>`,
    demos: [
      { slug: "default", title: "With label" },
      { slug: "indeterminate", title: "Indeterminate", description: "A parent checkbox shows a dash when only some children are checked." },
      { slug: "states", title: "States", description: "Unchecked, checked, disabled and invalid." },
    ],
    props: [
      {
        component: "Checkbox",
        props: [
          { name: "checked / defaultChecked", type: 'boolean | "indeterminate"', description: "Controlled or uncontrolled state." },
          { name: "onCheckedChange", type: '(checked: boolean | "indeterminate") => void', description: "Called when the user toggles it." },
          { name: "disabled", type: "boolean", default: "false", description: "Dims to 40% and blocks interaction." },
        ],
      },
    ],
    keyboard: [
      { keys: "Tab", action: "Moves focus to the checkbox." },
      { keys: "Space", action: "Toggles it." },
    ],
    rules: ["Always pair it with a <label htmlFor>."],
    tags: ["form"],
    primitive: { name: "Radix Checkbox", href: radixHref("checkbox") },
    author,
  },
  {
    slug: "select",
    name: "Select",
    family: "hull",
    description: "Pick one option from a list. The trigger looks like Input; the list opens on the overlay surface.",
    registry: "select",
    files: ["select.tsx"],
    exports: ["Select", "SelectContent", "SelectGroup", "SelectItem", "SelectLabel", "SelectSeparator", "SelectTrigger", "SelectValue"],
    usage: `<Select defaultValue="production">
  <SelectTrigger className="w-48" aria-label="Environment">
    <SelectValue placeholder="Environment" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="production">Production</SelectItem>
    <SelectItem value="preview">Preview</SelectItem>
    <SelectItem value="development">Development</SelectItem>
  </SelectContent>
</Select>`,
    demos: [
      { slug: "default", title: "Default", interact: { action: "click", selector: "[data-slot=select-trigger]" } },
      { slug: "groups", title: "Groups", description: "Group labels sit above their options in label-sm tertiary, with a hairline between groups." },
      { slug: "states", title: "States", description: "Small, disabled and invalid triggers." },
    ],
    props: [
      {
        component: "Select",
        props: [
          { name: "value / defaultValue", type: "string", description: "Controlled or uncontrolled value." },
          { name: "onValueChange", type: "(value: string) => void", description: "Called when the user picks an option." },
          { name: "disabled", type: "boolean", default: "false", description: "Disables the trigger." },
        ],
      },
      { component: "SelectTrigger", props: [{ name: "size", type: '"sm" | "md"', default: '"md"', description: "32 or 36px tall." }] },
      { component: "SelectItem", props: [{ name: "value", type: "string", description: "Required. The value this option sets." }, { name: "disabled", type: "boolean", description: "Skips the option." }] },
    ],
    keyboard: [
      { keys: "Enter / Space / ↓", action: "Opens the list." },
      { keys: "↑ ↓", action: "Moves between options." },
      { keys: "Enter", action: "Selects the highlighted option." },
      { keys: "Escape", action: "Closes without changing the value." },
    ],
    rules: [
      "Give the trigger a visible label or an aria-label.",
      "The option you are on is solid ink, and the selected one has an orange check.",
    ],
    tags: ["form", "overlay"],
    primitive: { name: "Radix Select", href: radixHref("select") },
    author,
  },
  {
    slug: "slider",
    name: "Slider",
    family: "hull",
    description: "A value on a track, with an optional label row that shows it. Pass two values for a range.",
    registry: "slider",
    files: ["slider.tsx"],
    exports: ["Slider"],
    usage: `<Slider label="Memory limit" defaultValue={[512]} min={128} max={2048} step={128} format={(value) => \`\${value} MB\`} />
<Slider aria-label="Volume" defaultValue={[40]} />`,
    demos: [
      { slug: "default", title: "With a label", description: "The value sits at the end of the label row in tabular mono. format turns the number into text.", interact: { action: "focus", selector: "[role=slider]" } },
      { slug: "range", title: "Range", description: "Two values make two thumbs. minStepsBetweenThumbs keeps them apart." },
      { slug: "states", title: "States", description: "Without a label row, and disabled." },
    ],
    props: [
      {
        component: "Slider",
        description: "Also accepts every Radix Slider.Root prop.",
        props: [
          { name: "label", type: "ReactNode", description: "Visible label above the track. Without one, pass aria-label." },
          { name: "format", type: "(value: number) => string", default: "String", description: "The text people see and screen readers hear. A function, so the file that passes it needs \"use client\"." },
          { name: "value / defaultValue", type: "number[]", default: "[0]", description: "One number per thumb." },
          { name: "thumbLabels", type: "string[]", default: '["minimum", "maximum"]', description: "For a range: what each thumb is, added to its accessible name, so a screen reader hears \"Price, minimum\" and \"Price, maximum\"." },
          { name: "min / max / step", type: "number", default: "0 / 100 / 1", description: "The range and the size of one step." },
        ],
      },
    ],
    keyboard: [
      { keys: "← ↓ / → ↑", action: "One step down or up." },
      { keys: "Page Down / Page Up", action: "Ten steps down or up." },
      { keys: "Home / End", action: "The lowest or highest value." },
    ],
    rules: [
      "The track is 4px, the thumb 16px with a 24px target, and the filled part is primary. No gradient on the track.",
      "Label it, or pass aria-label. With units, use format so screen readers hear \"512 MB\" and not \"512\".",
      "Use it for values people tune by eye. For an exact number, use an Input.",
    ],
    tags: ["form", "range"],
    primitive: { name: "Radix Slider", href: radixHref("slider") },
    author,
  },
  {
    slug: "sonar-button",
    name: "Sonar Button",
    family: "hull",
    description: "Hull's signature piece. A ring ripples out from the exact point you pressed, like a sonar ping.",
    registry: "sonar-button",
    files: ["sonar-button.tsx"],
    exports: ["SonarButton"],
    usage: `<SonarButton variant="flare">Deploy now</SonarButton>`,
    demos: [
      { slug: "default", title: "Default", description: "Click anywhere on the button. Keyboard presses ping from the centre." },
      { slug: "variants", title: "Variants", description: "Takes every Button variant and size." },
    ],
    props: [
      {
        component: "SonarButton",
        description: "Takes every Button prop except asChild.",
        props: [
          { name: "variant", type: '"primary" | "secondary" | "ghost" | "flare"', default: '"primary"', description: "Button variant. The rings from a press are orange." },
          { name: "size", type: '"sm" | "md" | "lg" | "icon-sm" | "icon" | "icon-lg"', default: '"md"', description: "Button size." },
          { name: "loading", type: "boolean", default: "false", description: "Button loading state. No ring while loading or disabled." },
        ],
      },
    ],
    keyboard: [{ keys: "Enter / Space", action: "Activates the button and pings from the centre." }],
    rules: [
      "Signature effects are opt-in: use Sonar Button for one important action, not for every button.",
      "With reduced motion there is no ring; the button still works.",
      "The ring animates transform and opacity only.",
    ],
    tags: ["action", "motion"],
    signature: true,
    author,
  },
  {
    slug: "quicksilver-button",
    name: "Quicksilver Button",
    family: "hull",
    description: "A ring of flowing liquid chrome around an ink or paper button, with a strip of orange where the metal turns. On hover it speeds up and the strip widens.",
    registry: "quicksilver-button",
    files: ["quicksilver-button.tsx"],
    exports: ["QuicksilverButton"],
    usage: `<QuicksilverButton size="lg" icon={<SparklesIcon />}>
  Start building
</QuicksilverButton>`,
    demos: [
      { slug: "default", title: "Ink and paper", description: "Hover or focus one: the chrome flows faster and catches more orange." },
      { slug: "sizes", title: "Sizes", description: "Small, medium and large, and disabled at 40%." },
    ],
    props: [
      {
        component: "QuicksilverButton",
        description: "A <button>, or an <a> with href. Also accepts that element's attributes.",
        props: [
          { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "The body is 32, 40 or 48px tall; the ring adds 3px on each side." },
          { name: "tone", type: '"ink" | "paper"', default: '"ink"', description: "The body inside the chrome ring." },
          { name: "icon", type: "ReactNode", description: "An icon before the label." },
          { name: "href", type: "string", description: "Renders a link instead of a button." },
          { name: "disabled", type: "boolean", default: "false", description: "On a link, removes the href, sets aria-disabled and takes it out of the tab order." },
        ],
      },
    ],
    keyboard: [{ keys: "Enter / Space", action: "Presses it. Focus speeds up the chrome like hover." }],
    rules: [
      "WebGL runs one fragment shader on a full-screen triangle (lib/orza-gl.ts): no textures beyond what the effect needs, device pixel ratio capped.",
      "It renders only while on screen, with the tab visible and no data-orza-paused ancestor. With reduced motion it draws one still frame or falls back to CSS.",
      "The ring is Quicksilver; for an edge of metal on anything else, use that directly.",
      "Use it for one hero action at most; everywhere else use Button.",
      "Without WebGL the ring is plain orange.",
    ],
    tags: ["button", "webgl", "shader"],
    author,
  },
  {
    slug: "separator",
    name: "Separator",
    family: "hull",
    description: "A 1px hairline between groups of content, across or down, with an optional label in the middle.",
    registry: "separator",
    files: ["separator.tsx"],
    exports: ["Separator"],
    usage: `<Separator />
<Separator orientation="vertical" />
<Separator>or</Separator>`,
    demos: [
      { slug: "default", title: "Across and down", description: "A vertical separator stretches to the height of its row." },
      { slug: "label", title: "With a label", description: "Children sit in the middle of the rule in label-sm tertiary." },
    ],
    props: [
      {
        component: "Separator",
        description: "Also accepts every <div> attribute.",
        props: [
          { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Across or down. Vertical stretches to its flex row." },
          { name: "decorative", type: "boolean", default: "true", description: "Skipped by screen readers. Set false to announce it as a separator." },
          { name: "children", type: "ReactNode", description: "A short label in the middle of a horizontal rule, such as \"or\"." },
        ],
      },
    ],
    rules: [
      "Use space and alignment first; reach for a separator only where groups would otherwise run together.",
      "Keep a label to one or two words.",
    ],
    tags: ["layout"],
    author,
  },
  {
    slug: "textarea",
    name: "Textarea",
    family: "hull",
    description: "A multi-line field that matches Input. It grows with what is written, up to 320px, with no script.",
    registry: "textarea",
    files: ["textarea.tsx"],
    exports: ["Textarea"],
    usage: `<label htmlFor="notes" className="text-label-sm text-secondary">Release notes</label>
<Textarea id="notes" placeholder="What changed in this deploy?" />`,
    demos: [
      { slug: "default", title: "With label", description: "Label above, help text below and tied to the field with aria-describedby." },
      { slug: "states", title: "States", description: "Disabled, and invalid with its error message." },
    ],
    props: [
      {
        component: "Textarea",
        description: "Accepts every <textarea> attribute.",
        props: [
          { name: "autoResize", type: "boolean", default: "true", description: "Grows from 80px to 320px with CSS field-sizing. Off, the user can drag its height." },
          { name: "aria-invalid", type: "boolean", description: "Draws the danger hairline. Pair it with an error message." },
        ],
      },
    ],
    keyboard: [{ keys: "Tab", action: "Moves focus to the field. Tab inside it moves on rather than typing a tab." }],
    rules: [
      "Give it a visible label; a placeholder is not a label.",
      "Help and error text sit below in body-sm, linked with aria-describedby.",
    ],
    tags: ["form"],
    author,
  },
  {
    slug: "field",
    name: "Field",
    family: "hull",
    description: "One form control with its label, help text and error, wired together so screen readers hear all three. Also exports Label.",
    registry: "field",
    files: ["field.tsx"],
    exports: ["Field", "Label"],
    usage: `<Field label="Project name" description="Lowercase letters, numbers and dashes." error={error}>
  <Input placeholder="my-app" />
</Field>

<Field orientation="horizontal" label="Preview deployments">
  <Switch />
</Field>`,
    demos: [
      { slug: "default", title: "Text fields", description: "Label above, help below. An error marks the field invalid, is announced when it appears, and carries an icon so it reads without colour." },
      { slug: "controls", title: "Checkboxes and switches", description: "Horizontal puts the control first and the label beside it, in label-md ink." },
    ],
    props: [
      {
        component: "Field",
        description: "Also accepts every <div> attribute. Its only child is the control, which gets the id.",
        props: [
          { name: "label", type: "ReactNode", description: "Required. The visible label, tied to the control." },
          { name: "description", type: "ReactNode", description: "Help text under the control, linked with aria-describedby." },
          { name: "error", type: "ReactNode", description: "An error message. While set, the control is aria-invalid and described by it." },
          { name: "required", type: "boolean", default: "false", description: "Passes required to the control and shows an asterisk." },
          { name: "orientation", type: '"vertical" | "horizontal"', default: '"vertical"', description: "Label above, or control first with the label beside it." },
        ],
      },
      { component: "Label", description: "A Radix Label in label-sm secondary, for controls outside a Field.", props: [{ name: "htmlFor", type: "string", description: "The id of the control it names." }] },
    ],
    rules: [
      "Wrap each form control in a Field rather than placing labels by hand, so the label, help and error are always linked.",
      "Errors say what happened and what to do: \"Write at least 10 characters.\"",
      "Field gives its id to its only child, so a Select, whose trigger is a grandchild, does not fit in one. Label it with Label and htmlFor on the SelectTrigger.",
    ],
    tags: ["form"],
    primitive: { name: "Radix Label", href: radixHref("label") },
    author,
  },
  {
    slug: "radio-group",
    name: "Radio Group",
    family: "hull",
    description: "One choice from a short list. Dots for plain options, or cards with a line of description for plans and regions.",
    registry: "radio-group",
    files: ["radio-group.tsx"],
    exports: ["RadioGroup", "RadioGroupItem", "RadioGroupCard"],
    usage: `<RadioGroup defaultValue="push" aria-label="Build">
  <div className="flex items-center gap-3">
    <RadioGroupItem id="push" value="push" />
    <label htmlFor="push" className="text-label-md">On every push</label>
  </div>
</RadioGroup>`,
    demos: [
      { slug: "default", title: "With labels", description: "The chosen dot is orange with an ink centre, like a checked Checkbox." },
      { slug: "cards", title: "Cards", description: "The chosen card is outlined in ink. A disabled option dims to 40%." },
    ],
    props: [
      {
        component: "RadioGroup",
        props: [
          { name: "value / defaultValue", type: "string", description: "Controlled or uncontrolled choice." },
          { name: "onValueChange", type: "(value: string) => void", description: "Called when the choice changes." },
          { name: "orientation", type: '"vertical" | "horizontal"', description: "Which arrow keys move the choice. Lay it out with className." },
          { name: "disabled", type: "boolean", default: "false", description: "Disables every option." },
        ],
      },
      { component: "RadioGroupItem", props: [{ name: "value", type: "string", description: "Required. The value it chooses." }, { name: "disabled", type: "boolean", description: "Skips this option." }] },
      {
        component: "RadioGroupCard",
        description: "A RadioGroupItem laid out as a card. Takes the same props.",
        props: [
          { name: "title", type: "ReactNode", description: "Required. Names the option." },
          { name: "description", type: "ReactNode", description: "One line under the title, read as its description." },
        ],
      },
    ],
    keyboard: [
      { keys: "Tab", action: "Moves focus into the group, to the chosen option, and out again." },
      { keys: "↑ ↓ ← →", action: "Moves to the next or previous option and chooses it." },
      { keys: "Space", action: "Chooses the focused option." },
    ],
    rules: [
      "Use it for two to five options that are all worth seeing; use Select for more.",
      "Name the group with aria-label or aria-labelledby, and give every dot a <label htmlFor>.",
    ],
    tags: ["form"],
    primitive: { name: "Radix Radio Group", href: radixHref("radio-group") },
    author,
  },
  {
    slug: "segmented",
    name: "Segmented",
    family: "hull",
    description: "Two to five options with exactly one on, such as a time range or a view. An ink key slides to the chosen segment.",
    registry: "segmented",
    files: ["segmented.tsx"],
    exports: ["Segmented", "SegmentedItem"],
    usage: `<Segmented defaultValue="7d" aria-label="Time range">
  <SegmentedItem value="24h">24 hours</SegmentedItem>
  <SegmentedItem value="7d">7 days</SegmentedItem>
  <SegmentedItem value="30d">30 days</SegmentedItem>
</Segmented>`,
    demos: [
      { slug: "default", title: "Default", description: "The key slides on the snappy spring. Pressing the chosen segment again keeps it chosen." },
      { slug: "icons", title: "With icons", description: "The chosen segment's icon turns orange. Icon-only segments at size sm need an aria-label." },
    ],
    props: [
      {
        component: "Segmented",
        description: "Also accepts every <div> attribute.",
        props: [
          { name: "value / defaultValue", type: "string", description: "Controlled or uncontrolled choice." },
          { name: "onValueChange", type: "(value: string) => void", description: "Called with the new choice. Never called with an empty value." },
          { name: "size", type: '"sm" | "md"', default: '"md"', description: "32 or 36px tall." },
          { name: "disabled", type: "boolean", default: "false", description: "Disables every segment." },
          { name: "loop", type: "boolean", default: "true", description: "Arrow keys wrap around." },
        ],
      },
      { component: "SegmentedItem", props: [{ name: "value", type: "string", description: "Required. The value it chooses." }, { name: "disabled", type: "boolean", description: "Skips this segment." }] },
    ],
    keyboard: [
      { keys: "Tab", action: "Moves focus to the chosen segment." },
      { keys: "← →", action: "Moves between segments." },
      { keys: "Enter / Space", action: "Chooses the focused segment." },
    ],
    rules: [
      "Use it for a setting that changes what is on screen right away; use Tabs to switch between panels of content.",
      "Keep labels to one or two words, and the same length where you can.",
      "Name the group with aria-label.",
    ],
    tags: ["form", "navigation"],
    primitive: { name: "Radix Toggle Group", href: radixHref("toggle-group") },
    author,
  },
  {
    slug: "avatar",
    name: "Avatar",
    family: "hull",
    description: "A person or a team: their picture, or their initials while it loads. AvatarGroup overlaps several and counts the rest.",
    registry: "avatar",
    files: ["avatar.tsx"],
    exports: ["Avatar", "AvatarImage", "AvatarFallback", "AvatarGroup"],
    usage: `<Avatar>
  <AvatarImage src="/soumya.png" alt="Soumya" />
  <AvatarFallback>SJ</AvatarFallback>
</Avatar>`,
    demos: [
      { slug: "default", title: "Picture and initials", description: "24, 32 and 40px. Initials show while the picture loads, or if there is none." },
      { slug: "group", title: "Group", description: "max={4} shows four and counts the rest. Each avatar is cut out of the page with a 2px ring." },
    ],
    props: [
      { component: "Avatar", props: [{ name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "24, 32 or 40px." }] },
      { component: "AvatarImage", description: "An <img>. Shown once it has loaded.", props: [{ name: "alt", type: "string", description: "Required. Who it is." }] },
      { component: "AvatarFallback", props: [{ name: "delayMs", type: "number", description: "Wait before showing, so a fast image never flashes initials." }] },
      {
        component: "AvatarGroup",
        props: [
          { name: "max", type: "number", description: "How many to show before the rest become a count." },
          { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "The size of the count chip." },
        ],
      },
    ],
    rules: [
      "Avatars are the one round thing besides badges and dots: rounded-full.",
      "Give every image an alt, and name a group with aria-label.",
      "Two initials at most.",
    ],
    tags: ["media", "people"],
    primitive: { name: "Radix Avatar", href: radixHref("avatar") },
    author,
  },
  {
    slug: "table",
    name: "Table",
    family: "hull",
    description: "A data table in hairlines. Numeric cells line up in tabular mono, rows lift under the pointer, and selected rows take a soft ink tint.",
    registry: "table",
    files: ["table.tsx"],
    exports: ["Table", "TableHeader", "TableBody", "TableFooter", "TableRow", "TableHead", "TableCell", "TableCaption"],
    usage: `<Table label="Deployments">
  <TableHeader>
    <TableRow>
      <TableHead>Branch</TableHead>
      <TableHead numeric>Duration</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>main</TableCell>
      <TableCell numeric>41s</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
    demos: [
      { slug: "default", title: "Deployments", description: "Status as a Beacon with its label, branches in mono, and numeric columns right-aligned." },
      { slug: "selection", title: "Row selection", description: "Checkboxes in the first column. A selected row gets data-state=\"selected\" and the header box goes indeterminate." },
    ],
    props: [
      {
        component: "Table",
        description: "A <table> inside a hairline box that scrolls sideways. Accepts every <table> attribute.",
        props: [{ name: "label", type: "string", description: "Names the scroll area and makes it focusable. Set it when the table can be wider than its container." }],
      },
      { component: "TableRow", props: [{ name: "data-state", type: '"selected"', description: "Tints the row in flare-muted." }] },
      {
        component: "TableHead / TableCell",
        props: [{ name: "numeric", type: "boolean", default: "false", description: "Right-aligns the column, and sets cells in tabular mono." }],
      },
    ],
    rules: [
      "Draw structure with hairlines only: no zebra stripes, no column fills.",
      "Right-align numbers with numeric so they line up; left-align text.",
      "Show status with Beacon and a word, never colour alone.",
    ],
    tags: ["data", "layout"],
    author,
  },
]
