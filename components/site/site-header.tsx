import { ArrowUpRightIcon } from "lucide-react"
import Link from "next/link"

import { Mark } from "@/components/site/mark"
import { NavLink } from "@/components/site/nav-link"
import { SiteCompass, type CompassFamily } from "@/components/site/site-compass"
import { ThemeToggle } from "@/components/site/theme-toggle"
import { docsByFamily } from "@/lib/docs/components"
import { familyEyebrow } from "@/lib/docs/families"
import { site } from "@/lib/docs/site"
import {
  Navbar,
  NavbarActions,
  NavbarBrand,
  NavbarContent,
  NavbarLink,
  NavbarLinks,
  NavbarMenu,
  NavbarMenuToggle,
} from "@/registry/orza/ui/navbar"

const links = [
  { href: "/docs", label: "Docs" },
  { href: "/components", label: "Components" },
]

const blocksHref = "/components#family-deck"

/** Only what the palette needs, so the client bundle skips the docs content. */
export function compassFamilies(): CompassFamily[] {
  return docsByFamily().map(({ family, docs }) => ({
    slug: family.slug,
    name: family.name,
    heading: familyEyebrow(family.slug),
    entries: docs.map((doc) => ({ slug: doc.slug, name: doc.name, tags: doc.tags, signature: doc.signature })),
  }))
}

/** The site's own header: orza Navbar, Compass and the theme toggle. */
export function SiteHeader() {
  return (
    <Navbar>
      <NavbarContent>
        <NavbarBrand asChild>
          <Link href="/">
            <Mark className="size-5" />
            orza
          </Link>
        </NavbarBrand>
        <NavbarLinks aria-label="Main">
          {links.map((link) => (
            <NavbarLink key={link.href} asChild>
              <NavLink href={link.href}>{link.label}</NavLink>
            </NavbarLink>
          ))}
          <NavbarLink asChild>
            <Link href={blocksHref}>Blocks</Link>
          </NavbarLink>
        </NavbarLinks>
        <NavbarActions>
          <SiteCompass families={compassFamilies()} />
          <NavbarLink href={site.github} className="max-md:hidden">
            GitHub
            <ArrowUpRightIcon aria-hidden strokeWidth={1.5} />
          </NavbarLink>
          <ThemeToggle />
          <NavbarMenuToggle />
        </NavbarActions>
      </NavbarContent>
      <NavbarMenu>
        {links.map((link) => (
          <NavbarLink key={link.href} asChild>
            <NavLink href={link.href}>{link.label}</NavLink>
          </NavbarLink>
        ))}
        <NavbarLink asChild>
          <Link href={blocksHref}>Blocks</Link>
        </NavbarLink>
        <NavbarLink href={site.github}>
          GitHub
          <ArrowUpRightIcon aria-hidden strokeWidth={1.5} />
        </NavbarLink>
      </NavbarMenu>
    </Navbar>
  )
}
