import type { ComponentDoc } from "../types"

const author = "nios-x"

const radixHref = (name: string) => `https://www.radix-ui.com/primitives/docs/components/${name}`

export const rigging: ComponentDoc[] = [
  {
    slug: "navbar",
    name: "Navbar",
    family: "rigging",
    description: "A sticky 56px bar with a 12px backdrop blur. The hairline underneath appears once the page scrolls.",
    registry: "navbar",
    files: ["navbar.tsx"],
    exports: [
      "Navbar",
      "NavbarContent",
      "NavbarBrand",
      "NavbarLinks",
      "NavbarLink",
      "NavbarActions",
      "NavbarMenuToggle",
      "NavbarMenu",
    ],
    usage: `<Navbar>
  <NavbarContent>
    <NavbarBrand href="/">orza</NavbarBrand>
    <NavbarLinks aria-label="Main">
      <NavbarLink href="/docs" active>Docs</NavbarLink>
      <NavbarLink href="/components">Components</NavbarLink>
    </NavbarLinks>
    <NavbarActions>
      <Button size="sm">Deploy</Button>
      <NavbarMenuToggle />
    </NavbarActions>
  </NavbarContent>
  <NavbarMenu>
    <NavbarLink href="/docs">Docs</NavbarLink>
    <NavbarLink href="/components">Components</NavbarLink>
  </NavbarMenu>
</Navbar>`,
    demos: [
      {
        slug: "default",
        title: "Default",
        description: "Brand, links and actions. The demo forces the scrolled hairline with scrolled; on a real page it appears on its own.",
      },
    ],
    props: [
      {
        component: "Navbar",
        description: "A <header>. Also accepts its attributes.",
        props: [
          { name: "sticky", type: "boolean", default: "true", description: "Sticks to the top of the viewport." },
          { name: "scrolled", type: "boolean", description: "Forces the hairline on or off. By default it follows window scroll." },
        ],
      },
      {
        component: "NavbarLink",
        description: "An <a>. Also accepts its attributes.",
        props: [
          { name: "active", type: "boolean", default: "false", description: "Marks the current page with aria-current." },
          { name: "asChild", type: "boolean", default: "false", description: "Styles your router's link instead, such as a Next.js <Link>." },
        ],
      },
      {
        component: "NavbarMenuToggle",
        description: "Shows under md and opens NavbarMenu.",
        props: [{ name: "label", type: "string", default: '"Menu"', description: "Used in its accessible name: Open menu, Close menu." }],
      },
    ],
    keyboard: [
      { keys: "Tab", action: "Moves through the brand, links and actions." },
      { keys: "Enter / Space", action: "Opens and closes the small-screen menu." },
      { keys: "Esc", action: "Closes the small-screen menu." },
    ],
    rules: [
      "The navbar is 56px tall, sticky, with a 12px backdrop blur over background at 70% opacity.",
      "The hairline underneath appears only once the page scrolls.",
      "Links are label-md secondary and turn primary on hover and for the current page.",
      "Backdrop blur is reserved for the navbar and the Compass scrim.",
    ],
    tags: ["navigation", "layout"],
    tile: { width: 640, scale: 0.42 },
    author,
  },
  {
    slug: "tabs",
    name: "Tabs",
    family: "rigging",
    description: "Tabs with a hairline underline that slides to the active trigger on a snappy spring.",
    registry: "tabs",
    files: ["tabs.tsx"],
    exports: ["Tabs", "TabsList", "TabsTrigger", "TabsContent"],
    usage: `<Tabs defaultValue="overview">
  <TabsList aria-label="Project">
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="logs">Logs</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
  <TabsContent value="logs">…</TabsContent>
</Tabs>`,
    demos: [
      { slug: "default", title: "Default", description: "The underline is a Motion layoutId, so it travels between triggers instead of jumping." },
      { slug: "icons", title: "Icons and disabled", description: "16px icons sit before the label. Disabled tabs are skipped by the arrow keys." },
    ],
    props: [
      {
        component: "Tabs",
        description: "Radix Tabs root. Controlled with value and onValueChange, or uncontrolled with defaultValue.",
        props: [
          { name: "defaultValue", type: "string", description: "The tab open on first render." },
          { name: "value", type: "string", description: "The open tab, when controlled." },
          { name: "onValueChange", type: "(value: string) => void", description: "Called when the user picks a tab." },
          { name: "activationMode", type: '"automatic" | "manual"', default: '"automatic"', description: "Whether arrow keys also open the tab they move to." },
        ],
      },
      {
        component: "TabsTrigger",
        props: [
          { name: "value", type: "string", description: "Matches a TabsContent value." },
          { name: "disabled", type: "boolean", default: "false", description: "40% opacity and skipped by the keyboard." },
        ],
      },
    ],
    keyboard: [
      { keys: "Tab", action: "Moves focus into the tab list, then to the open panel." },
      { keys: "← / →", action: "Moves to the previous or next tab and opens it." },
      { keys: "Home / End", action: "Moves to the first or last tab." },
    ],
    rules: [
      "The underline is a 1px primary line animated with Motion layoutId on spring.snappy; with reduced motion it jumps.",
      "Triggers are label-md, tertiary at rest and primary when active.",
      "Keep tab labels to one or two words.",
    ],
    tags: ["navigation", "motion"],
    primitive: { name: "Radix Tabs", href: radixHref("tabs") },
    tile: { width: 448, scale: 0.6 },
    author,
  },
  {
    slug: "dock",
    name: "Dock",
    family: "rigging",
    description: "A row of icon buttons that magnify around the pointer. Only scale is animated, so nothing reflows.",
    registry: "dock",
    files: ["dock.tsx"],
    exports: ["Dock", "DockItem", "DockSeparator"],
    usage: `<Dock aria-label="Project">
  <DockItem href="/" label="Overview" active>
    <HouseIcon strokeWidth={1.5} />
  </DockItem>
  <DockItem href="/logs" label="Logs">
    <TerminalIcon strokeWidth={1.5} />
  </DockItem>
  <DockSeparator />
  <DockItem label="Settings" onClick={openSettings}>
    <SettingsIcon strokeWidth={1.5} />
  </DockItem>
</Dock>`,
    demos: [
      {
        slug: "default",
        title: "Default",
        description: "Hover across the icons, or Tab through them: the focused icon magnifies too. The label shows above the icon.",
        interact: { action: "hover", selector: "[data-slot=dock-item]:nth-child(3) a" },
      },
    ],
    props: [
      {
        component: "Dock",
        description: "A <nav> holding a list.",
        props: [
          { name: "magnification", type: "number", default: "1.35", description: "Scale of the icon under the pointer. 1 turns it off." },
          { name: "aria-label", type: "string", default: '"Dock"', description: "Names the navigation." },
        ],
      },
      {
        component: "DockItem",
        description: "A link with href, otherwise a button. Also accepts their attributes.",
        props: [
          { name: "label", type: "string", description: "Accessible name, also shown above the icon on hover and focus." },
          { name: "active", type: "boolean", default: "false", description: "Draws a dot under the icon and sets aria-current." },
          { name: "asChild", type: "boolean", default: "false", description: "Uses your element, such as a Next.js <Link>." },
        ],
      },
    ],
    keyboard: [
      { keys: "Tab", action: "Moves through the items; the focused one magnifies and shows its label." },
      { keys: "Enter", action: "Opens the link or presses the button." },
    ],
    rules: [
      "Magnification animates scale only, from the bottom centre, on spring.snappy; with reduced motion nothing scales.",
      "Items are 40px with 20px Lucide icons at stroke 1.5.",
      "Every item needs a label: it is the accessible name.",
      "The Dock is the one place hover scale may exceed 1.02, because magnifying is its job.",
    ],
    tags: ["navigation", "motion"],
    tile: { scale: 0.75 },
    author,
  },
  {
    slug: "sidebar",
    name: "Sidebar",
    family: "rigging",
    description: "A 240px app sidebar: header, grouped links under mono eyebrows, and a footer, split from the page by a hairline.",
    registry: "sidebar",
    files: ["sidebar.tsx"],
    exports: ["Sidebar", "SidebarHeader", "SidebarContent", "SidebarGroup", "SidebarItem", "SidebarItemBadge", "SidebarFooter"],
    usage: `<Sidebar>
  <SidebarHeader>orza-docs</SidebarHeader>
  <SidebarContent aria-label="Project">
    <SidebarGroup label="Project">
      <SidebarItem href="/" active>Overview</SidebarItem>
      <SidebarItem href="/deployments">
        Deployments <SidebarItemBadge>12</SidebarItemBadge>
      </SidebarItem>
    </SidebarGroup>
  </SidebarContent>
  <SidebarFooter>Hobby plan</SidebarFooter>
</Sidebar>`,
    demos: [{ slug: "default", title: "Default", description: "Icons are 16px. Counts use SidebarItemBadge in tabular mono." }],
    props: [
      {
        component: "SidebarGroup",
        props: [{ name: "label", type: "ReactNode", description: "Mono eyebrow above the group, which also names it for screen readers." }],
      },
      {
        component: "SidebarItem",
        description: "An <a>. Also accepts its attributes.",
        props: [
          { name: "active", type: "boolean", default: "false", description: "Raised fill and aria-current=page." },
          { name: "asChild", type: "boolean", default: "false", description: "Uses your router's <Link> with the item styles." },
        ],
      },
    ],
    keyboard: [{ keys: "Tab", action: "Moves through the links in order." }],
    rules: [
      "Group labels are mono eyebrows: Geist Mono 11px, uppercase, tertiary.",
      "Items are 32px label-md, secondary at rest; the current page gets the raised fill and primary text.",
      "The sidebar sits on surface and is separated from the page by a 1px hairline, never a heavy border.",
    ],
    tags: ["navigation", "layout"],
    tile: { width: 576, scale: 0.45 },
    author,
  },
  {
    slug: "bento-grid",
    name: "Bento Grid",
    family: "rigging",
    description: "A 12-column feature grid whose cells share a 1px border-coloured gap, so it reads as one cut sheet.",
    registry: "bento-grid",
    files: ["bento-grid.tsx"],
    exports: ["BentoGrid", "BentoCell", "BentoCellVisual", "BentoCellEyebrow", "BentoCellTitle", "BentoCellDescription"],
    usage: `<BentoGrid>
  <BentoCell span={8}>
    <BentoCellEyebrow>01 / Preview</BentoCellEyebrow>
    <BentoCellTitle>A URL for every branch</BentoCellTitle>
    <BentoCellDescription>Each push gets its own deployment.</BentoCellDescription>
  </BentoCell>
  <BentoCell span={4}>…</BentoCell>
</BentoGrid>`,
    demos: [{ slug: "default", title: "Default", description: "Cells span 8 and 4 columns. Under md they stack." }],
    props: [
      {
        component: "BentoCell",
        description: "A <div>, or your link with asChild.",
        props: [
          { name: "span", type: "4 | 6 | 8 | 12", default: "4", description: "Columns spanned from md up." },
          { name: "rows", type: "1 | 2", default: "1", description: "Rows spanned from md up." },
          { name: "tone", type: '"plain" | "ink" | "metal"', default: '"plain"', description: "Make the cell ink, plain or in an edge of liquid metal. One per grid." },
          { name: "asChild", type: "boolean", default: "false", description: "Makes the whole cell your link; its edge turns to liquid metal on hover." },
        ],
      },
    ],
    keyboard: [{ keys: "Tab", action: "Focuses link cells, with the Flare ring drawn above their neighbours." }],
    rules: [
      "Cells span 4, 6 or 8 of 12 columns and share a 1px gap that shows the border colour.",
      "Square edges: no radius on the grid or its cells.",
      "One eyebrow, one title-md heading and at most two lines of body-sm per cell.",
    ],
    tags: ["layout", "marketing"],
    tile: { width: 640, scale: 0.42 },
    author,
  },
  {
    slug: "compass",
    name: "Compass",
    family: "rigging",
    description: "Rigging's signature piece: the ⌘K command palette, grouped by family, on cmdk and a Radix Dialog.",
    registry: "compass",
    files: ["compass.tsx"],
    exports: [
      "Compass",
      "CompassTrigger",
      "CompassContent",
      "CompassInput",
      "CompassList",
      "CompassEmpty",
      "CompassGroup",
      "CompassItem",
      "CompassItemHint",
      "CompassFooter",
    ],
    usage: `<Compass>
  <CompassTrigger>Search components</CompassTrigger>
  <CompassContent label="Search orza">
    <CompassInput placeholder="Search components" />
    <CompassList>
      <CompassEmpty>No components match.</CompassEmpty>
      <CompassGroup heading="01 / Hull">
        <CompassItem onSelect={() => router.push("/components/button")}>
          Button
        </CompassItem>
      </CompassGroup>
    </CompassList>
  </CompassContent>
</Compass>`,
    demos: [
      {
        slug: "default",
        title: "Default",
        description: "Results grouped under mono eyebrows. On this page the site's own palette owns ⌘K, so the demo sets hotkey={false}.",
        interact: { action: "click", selector: "[data-slot=compass-trigger]" },
      },
    ],
    props: [
      {
        component: "Compass",
        description: "Radix Dialog root plus the shortcut.",
        props: [
          { name: "open", type: "boolean", description: "Open state, when controlled." },
          { name: "defaultOpen", type: "boolean", default: "false", description: "Initial state, when uncontrolled." },
          { name: "onOpenChange", type: "(open: boolean) => void", description: "Called on open and close." },
          { name: "hotkey", type: "boolean", default: "true", description: "⌘K or Ctrl K toggles the palette from anywhere." },
        ],
      },
      {
        component: "CompassContent",
        description: "Also accepts cmdk Command props, such as filter and shouldFilter.",
        props: [{ name: "label", type: "string", default: '"Command palette"', description: "Accessible name of the dialog." }],
      },
      {
        component: "CompassItem",
        description: "A cmdk Command.Item.",
        props: [
          { name: "onSelect", type: "(value: string) => void", description: "Runs on ↵ or click." },
          { name: "value", type: "string", description: "Text the search matches against. Defaults to the item's text." },
          { name: "keywords", type: "string[]", description: "Extra words the search matches." },
          { name: "closeOnSelect", type: "boolean", default: "true", description: "Closes the palette after onSelect." },
        ],
      },
    ],
    keyboard: [
      { keys: "⌘K / Ctrl K", action: "Opens and closes the palette." },
      { keys: "↑ / ↓", action: "Moves the selection, wrapping at the ends." },
      { keys: "↵", action: "Opens the selected result." },
      { keys: "Esc", action: "Closes the palette and returns focus." },
    ],
    rules: [
      "Opens with ⌘K or Ctrl K, 640px wide, on the overlay surface with overlay elevation and radius xl.",
      "The scrim is background at 60% with an 8px backdrop blur.",
      "Group results by family under mono eyebrows such as \"01 / Hull\".",
      "Enter uses the enter animation (scale 0.96 to 1, 240ms); exit is 160ms. With reduced motion, opacity fades only.",
    ],
    tags: ["navigation", "search"],
    primitive: { name: "cmdk", href: "https://cmdk.paco.me" },
    signature: true,
    author,
  },
  {
    slug: "accordion",
    name: "Accordion",
    family: "rigging",
    description: "Sections that open and close under their headings, divided by hairlines. The open chevron turns orange, and panels fade in rather than grow.",
    registry: "accordion",
    files: ["accordion.tsx"],
    exports: ["Accordion", "AccordionItem", "AccordionTrigger", "AccordionContent"],
    usage: `<Accordion type="single" collapsible>
  <AccordionItem value="own">
    <AccordionTrigger>Do I need to install a package?</AccordionTrigger>
    <AccordionContent>No. The CLI copies the source into your project.</AccordionContent>
  </AccordionItem>
</Accordion>`,
    demos: [
      { slug: "default", title: "One at a time", description: "type=\"single\" with collapsible, so the open one can close too." },
      { slug: "multiple", title: "Several open", description: "type=\"multiple\", with icons in the triggers and a disabled section." },
    ],
    props: [
      {
        component: "Accordion",
        props: [
          { name: "type", type: '"single" | "multiple"', description: "Required. One open at a time, or any number." },
          { name: "value / defaultValue", type: "string | string[]", description: "The open item, or items for multiple." },
          { name: "onValueChange", type: "(value) => void", description: "Called when an item opens or closes." },
          { name: "collapsible", type: "boolean", default: "false", description: "With single, lets the open item close." },
        ],
      },
      { component: "AccordionItem", props: [{ name: "value", type: "string", description: "Required. Names the item." }, { name: "disabled", type: "boolean", description: "Keeps it closed and skips it." }] },
    ],
    keyboard: [
      { keys: "Tab", action: "Moves between triggers and into an open panel." },
      { keys: "Enter / Space", action: "Opens or closes the focused section." },
      { keys: "↑ ↓", action: "Moves between triggers." },
      { keys: "Home / End", action: "Jumps to the first or last trigger." },
    ],
    rules: [
      "Never animate the panel's height. It fades in, which costs no layout.",
      "Triggers are headings (h3). Keep them short and plain.",
      "Do not hide what everyone needs to read: an accordion is for detail people choose to open.",
    ],
    tags: ["layout", "disclosure"],
    primitive: { name: "Radix Accordion", href: radixHref("accordion") },
    author,
  },
  {
    slug: "popover",
    name: "Popover",
    family: "rigging",
    description: "A small panel of controls next to its trigger, on the overlay surface. It takes focus when it opens and gives it back when it closes.",
    registry: "popover",
    files: ["popover.tsx"],
    exports: ["Popover", "PopoverTrigger", "PopoverContent", "PopoverTitle", "PopoverDescription", "PopoverClose", "PopoverAnchor"],
    usage: `<Popover>
  <PopoverTrigger asChild>
    <Button variant="secondary">Share</Button>
  </PopoverTrigger>
  <PopoverContent>
    <PopoverTitle>Share this preview</PopoverTitle>
    <PopoverDescription>Anyone with the link can open it.</PopoverDescription>
  </PopoverContent>
</Popover>`,
    demos: [
      { slug: "default", title: "Default", description: "A share panel: a link to copy and a setting. It enters at 240ms and leaves faster.", interact: { action: "click", selector: "button" } },
    ],
    props: [
      { component: "Popover", props: [{ name: "open / defaultOpen", type: "boolean", description: "Controlled or uncontrolled." }, { name: "onOpenChange", type: "(open: boolean) => void", description: "Called when it opens or closes." }] },
      {
        component: "PopoverContent",
        props: [
          { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"bottom"', description: "Preferred side; it flips when there is no room." },
          { name: "align", type: '"start" | "center" | "end"', default: '"center"', description: "Alignment against the trigger." },
          { name: "sideOffset", type: "number", default: "6", description: "Gap from the trigger in px." },
        ],
      },
    ],
    keyboard: [
      { keys: "Enter / Space", action: "Opens it from the trigger and moves focus inside." },
      { keys: "Tab", action: "Moves between the controls inside." },
      { keys: "Escape", action: "Closes it and returns focus to the trigger." },
    ],
    rules: [
      "Use it for a few controls about one thing. For a label use Tooltip; for a list of actions use Dropdown Menu; for a task that needs the page's full attention use Dialog.",
      "Keep it under about 320px wide.",
    ],
    tags: ["overlay"],
    primitive: { name: "Radix Popover", href: radixHref("popover") },
    author,
  },
  {
    slug: "dropdown-menu",
    name: "Dropdown Menu",
    family: "rigging",
    description: "A list of actions on the overlay surface. The row you are on is solid ink with an orange icon, as in Select and Compass. Checks, radio choices, shortcuts and submenus.",
    registry: "dropdown-menu",
    files: ["dropdown-menu.tsx"],
    exports: [
      "DropdownMenu",
      "DropdownMenuTrigger",
      "DropdownMenuContent",
      "DropdownMenuItem",
      "DropdownMenuCheckboxItem",
      "DropdownMenuRadioGroup",
      "DropdownMenuRadioItem",
      "DropdownMenuLabel",
      "DropdownMenuSeparator",
      "DropdownMenuShortcut",
      "DropdownMenuGroup",
      "DropdownMenuSub",
      "DropdownMenuSubTrigger",
      "DropdownMenuSubContent",
    ],
    usage: `<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="secondary" size="icon" aria-label="Actions"><EllipsisIcon /></Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent align="end">
    <DropdownMenuItem>Redeploy</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem variant="danger">Delete</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
    demos: [
      { slug: "default", title: "Actions", description: "Icons, shortcuts and one danger item at the end, after a separator.", interact: { action: "click", selector: "button" } },
      { slug: "choices", title: "Checks, choices and a submenu", description: "Checkbox items take an orange check, radio items an orange dot." },
    ],
    props: [
      { component: "DropdownMenu", props: [{ name: "open / defaultOpen", type: "boolean", description: "Controlled or uncontrolled." }, { name: "modal", type: "boolean", default: "true", description: "Blocks the page behind while open." }] },
      {
        component: "DropdownMenuContent",
        props: [
          { name: "align", type: '"start" | "center" | "end"', default: '"center"', description: "Alignment against the trigger." },
          { name: "sideOffset", type: "number", default: "6", description: "Gap from the trigger in px." },
        ],
      },
      {
        component: "DropdownMenuItem",
        props: [
          { name: "variant", type: '"default" | "danger"', default: '"default"', description: "Danger is for an action that deletes or cannot be undone." },
          { name: "inset", type: "boolean", default: "false", description: "Lines text up with items that have an icon or a check." },
          { name: "onSelect", type: "(event: Event) => void", description: "Runs the action. Call event.preventDefault() to keep the menu open." },
          { name: "disabled", type: "boolean", description: "Skips the item." },
        ],
      },
    ],
    keyboard: [
      { keys: "Enter / Space / ↓", action: "Opens the menu from the trigger." },
      { keys: "↑ ↓", action: "Moves between items. Typing a letter jumps to an item." },
      { keys: "→ / ←", action: "Opens or closes a submenu." },
      { keys: "Enter", action: "Runs the item." },
      { keys: "Escape", action: "Closes the menu and returns focus to the trigger." },
    ],
    rules: [
      "Label items with a verb, two words at most.",
      "Put danger items last, after a separator.",
      "An icon-only trigger needs an aria-label.",
      "Shortcuts shown in the menu must be bound elsewhere in the app; the menu does not bind them.",
    ],
    tags: ["overlay", "navigation"],
    primitive: { name: "Radix Dropdown Menu", href: radixHref("dropdown-menu") },
    author,
  },
  {
    slug: "dialog",
    name: "Dialog",
    family: "rigging",
    description: "A task that needs the page's full attention, such as a confirmation or a short form. Overlay paper in a cool edge of liquid metal, over a blurred scrim.",
    registry: "dialog",
    files: ["dialog.tsx"],
    exports: ["Dialog", "DialogTrigger", "DialogContent", "DialogHeader", "DialogTitle", "DialogDescription", "DialogFooter", "DialogClose", "DialogOverlay"],
    usage: `<Dialog>
  <DialogTrigger asChild>
    <Button variant="secondary">Rename project</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Rename project</DialogTitle>
      <DialogDescription>The new name changes the default URL.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose asChild><Button variant="ghost">Cancel</Button></DialogClose>
      <Button>Rename</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
    demos: [
      { slug: "default", title: "A short form", description: "Focus moves to the first field. Escape, the × or a click on the scrim closes it.", interact: { action: "click", selector: "button" } },
      { slug: "confirm", title: "Confirm", description: "No ×: the footer says the two ways out. The destructive action names what it does." },
    ],
    props: [
      { component: "Dialog", props: [{ name: "open / defaultOpen", type: "boolean", description: "Controlled or uncontrolled." }, { name: "onOpenChange", type: "(open: boolean) => void", description: "Called when it opens or closes." }] },
      {
        component: "DialogContent",
        props: [
          { name: "showClose", type: "boolean", default: "true", description: "The × in the top-right corner." },
          { name: "closeLabel", type: "string", default: '"Close"', description: "The ×'s accessible name." },
          { name: "onEscapeKeyDown / onPointerDownOutside", type: "(event) => void", description: "Call event.preventDefault() to keep it open, such as while saving." },
        ],
      },
      { component: "DialogTitle", description: "Required for screen readers. Hide it with sr-only if the design has no visible title.", props: [] },
    ],
    keyboard: [
      { keys: "Tab / Shift Tab", action: "Moves between controls inside; focus cannot leave the dialog." },
      { keys: "Escape", action: "Closes it and returns focus to the trigger." },
    ],
    rules: [
      "Always give it a DialogTitle, and a DialogDescription when there is more to say.",
      "One task per dialog. Name the main action with a verb that says what happens: Rename, Delete, Invite.",
      "Use it sparingly: Popover for a few quick controls, Sheet for a longer panel beside the page.",
    ],
    tags: ["overlay", "form"],
    primitive: { name: "Radix Dialog", href: radixHref("dialog") },
    author,
  },
  {
    slug: "sheet",
    name: "Sheet",
    family: "rigging",
    description: "A panel that slides over the page from one edge, for work that needs room but not a new page: settings, filters, a detail view.",
    registry: "sheet",
    files: ["sheet.tsx"],
    exports: ["Sheet", "SheetTrigger", "SheetContent", "SheetHeader", "SheetTitle", "SheetDescription", "SheetBody", "SheetFooter", "SheetClose"],
    usage: `<Sheet>
  <SheetTrigger asChild>
    <Button variant="secondary">Project settings</Button>
  </SheetTrigger>
  <SheetContent side="right">
    <SheetHeader>
      <SheetTitle>Project settings</SheetTitle>
    </SheetHeader>
    <SheetBody>…</SheetBody>
    <SheetFooter>
      <Button>Save</Button>
    </SheetFooter>
  </SheetContent>
</Sheet>`,
    demos: [
      { slug: "default", title: "Settings panel", description: "Header, a body that scrolls, and a footer above a hairline.", interact: { action: "click", selector: "button" } },
      { slug: "sides", title: "Sides", description: "From any edge. Left and right are up to 448px wide; top and bottom up to 85% of the screen tall." },
    ],
    props: [
      { component: "Sheet", props: [{ name: "open / defaultOpen", type: "boolean", description: "Controlled or uncontrolled." }, { name: "onOpenChange", type: "(open: boolean) => void", description: "Called when it opens or closes." }] },
      {
        component: "SheetContent",
        props: [
          { name: "side", type: '"right" | "left" | "top" | "bottom"', default: '"right"', description: "The edge it slides in from." },
          { name: "showClose", type: "boolean", default: "true", description: "The × in the top-right corner." },
          { name: "closeLabel", type: "string", default: '"Close"', description: "The ×'s accessible name." },
        ],
      },
    ],
    keyboard: [
      { keys: "Tab / Shift Tab", action: "Moves between controls inside; focus cannot leave the sheet." },
      { keys: "Escape", action: "Closes it and returns focus to the trigger." },
    ],
    rules: [
      "Square edges: a sheet is part of the page's frame, not a card.",
      "Always give it a SheetTitle.",
      "It slides with transform only (240ms in, 160ms out) and fades with reduced motion.",
    ],
    tags: ["overlay", "layout"],
    primitive: { name: "Radix Dialog", href: radixHref("dialog") },
    author,
  },
]
