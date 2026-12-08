import { Button } from "@/registry/orza/ui/button"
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

export default function NavbarDefault() {
  return (
    <div className="w-full overflow-hidden rounded-lg bg-background shadow-hairline">
      <Navbar sticky={false} scrolled>
        <NavbarContent>
          <NavbarBrand href="#">orza</NavbarBrand>
          <NavbarLinks aria-label="Main">
            <NavbarLink href="#" active>
              Docs
            </NavbarLink>
            <NavbarLink href="#">Components</NavbarLink>
            <NavbarLink href="#">Blocks</NavbarLink>
          </NavbarLinks>
          <NavbarActions>
            <Button variant="ghost" size="sm">
              Log in
            </Button>
            <Button size="sm">Deploy</Button>
            <NavbarMenuToggle />
          </NavbarActions>
        </NavbarContent>
        <NavbarMenu>
          <NavbarLink href="#" active>
            Docs
          </NavbarLink>
          <NavbarLink href="#">Components</NavbarLink>
          <NavbarLink href="#">Blocks</NavbarLink>
        </NavbarMenu>
      </Navbar>
      <div className="flex flex-col gap-3 px-6 py-8">
        <div className="h-3 w-2/3 rounded-xs bg-surface-raised" />
        <div className="h-3 w-1/2 rounded-xs bg-surface-raised" />
      </div>
    </div>
  )
}
