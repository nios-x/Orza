import { NavLink } from "@/components/site/nav-link"
import { docsByFamily } from "@/lib/docs/components"
import { familyEyebrow } from "@/lib/docs/families"
import { SidebarContent, SidebarGroup, SidebarItem } from "@/registry/orza/ui/sidebar"

/** The docs navigation, built from orza's own Sidebar parts. */
export function DocsSidebar() {
  return (
    <SidebarContent aria-label="Docs" className="overflow-visible py-8 pr-4 pl-0">
      <SidebarGroup label="Get started">
        <SidebarItem asChild>
          <NavLink href="/docs" exact>
            Introduction
          </NavLink>
        </SidebarItem>
        <SidebarItem asChild>
          <NavLink href="/docs/theming" exact>
            Theming
          </NavLink>
        </SidebarItem>
        <SidebarItem asChild>
          <NavLink href="/components" exact>
            All components
          </NavLink>
        </SidebarItem>
        <SidebarItem asChild>
          <NavLink href="/blocks" exact>
            Blocks
          </NavLink>
        </SidebarItem>
      </SidebarGroup>
      {docsByFamily().map(({ family, docs }) => (
        <SidebarGroup key={family.slug} label={familyEyebrow(family.slug)}>
          {docs.map((doc) => (
            <SidebarItem key={doc.slug} asChild>
              <NavLink href={`/components/${doc.slug}`} className="justify-between">
                {doc.name}
                {doc.signature ? (
                  <span className="flex items-center">
                    <span aria-hidden className="size-1.5 rounded-full bg-sail" />
                    <span className="sr-only">, signature piece</span>
                  </span>
                ) : null}
              </NavLink>
            </SidebarItem>
          ))}
        </SidebarGroup>
      ))}
    </SidebarContent>
  )
}
