"use client"

import { MenuIcon, XIcon } from "lucide-react"
import { Slot } from "radix-ui"
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
  type RefObject,
} from "react"

import { cn } from "@/lib/orza-utils"

type NavbarContext = {
  menuOpen: boolean
  setMenuOpen: (open: boolean) => void
  menuId: string
  /** The menu toggle, which gets focus back when Escape closes the menu. */
  toggleRef: RefObject<HTMLButtonElement | null>
}
const Context = createContext<NavbarContext | null>(null)

function useNavbar() {
  const context = useContext(Context)
  if (!context) throw new Error("Navbar parts must be used inside <Navbar>")
  return context
}

/**
 * Sticky 56px bar with a 12px backdrop blur over the background at 70%.
 * The hairline underneath appears once the window scrolls; pass `scrolled`
 * to drive it yourself, for example when an inner container scrolls.
 */
export function Navbar({
  className,
  children,
  sticky = true,
  scrolled: scrolledProp,
  ...props
}: ComponentProps<"header"> & { sticky?: boolean; scrolled?: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = useId()
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    // Nothing to watch when the parent says whether it has scrolled.
    if (scrolledProp !== undefined) return
    const update = () => setScrolled(window.scrollY > 0)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [scrolledProp])

  // The menu is for small screens: close it when the window grows past md.
  useEffect(() => {
    if (!menuOpen) return
    const wide = window.matchMedia("(min-width: 48rem)")
    const close = () => wide.matches && setMenuOpen(false)
    close()
    wide.addEventListener("change", close)
    return () => wide.removeEventListener("change", close)
  }, [menuOpen])

  return (
    <Context.Provider value={{ menuOpen, setMenuOpen, menuId, toggleRef }}>
      <header
        data-slot="navbar"
        data-scrolled={(scrolledProp ?? scrolled) ? "" : undefined}
        className={cn(
          "top-0 z-40 w-full bg-background/70 backdrop-blur-md",
          "shadow-[0_1px_0_0_transparent] transition-shadow duration-200 ease-standard data-scrolled:shadow-[0_1px_0_0_var(--border)]",
          sticky && "sticky",
          className
        )}
        {...props}
      >
        {children}
      </header>
    </Context.Provider>
  )
}

/** The 56px row. Holds brand, links and actions. */
export function NavbarContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="navbar-content"
      className={cn("mx-auto flex h-14 w-full max-w-page items-center gap-4 px-4 sm:px-6", className)}
      {...props}
    />
  )
}

/** The wordmark link. Pass `asChild` to use your router's link. */
export function NavbarBrand({ className, asChild, ...props }: ComponentProps<"a"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "a"
  return (
    <Comp
      data-slot="navbar-brand"
      className={cn(
        "inline-flex shrink-0 items-center gap-2 rounded-sm text-title-md text-primary",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare",
        className
      )}
      {...props}
    />
  )
}

/** Desktop links. Hidden under md; NavbarMenu shows them there. */
export function NavbarLinks({ className, ...props }: ComponentProps<"nav">) {
  return <nav data-slot="navbar-links" className={cn("hidden items-center gap-1 md:flex", className)} {...props} />
}

const navbarLinkClass = cn(
  "relative inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-label-md text-secondary transition-colors duration-150 ease-standard",
  "hover:text-primary aria-[current=page]:text-primary",
  // Where you are: an orange bar on the bottom edge of the navbar.
  "md:aria-[current=page]:after:absolute md:aria-[current=page]:after:inset-x-3 md:aria-[current=page]:after:-bottom-3 md:aria-[current=page]:after:h-[3px] md:aria-[current=page]:after:bg-sail",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare",
  "[&_svg:not([class*='size-'])]:size-4"
)

/**
 * A navbar link. Pass `asChild` to style your router's link instead, such as
 * <NavbarLink asChild><Link href="/docs">Docs</Link></NavbarLink>.
 */
export function NavbarLink({
  className,
  active,
  asChild,
  ...props
}: ComponentProps<"a"> & { active?: boolean; asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "a"
  return (
    <Comp
      data-slot="navbar-link"
      aria-current={active ? "page" : undefined}
      className={cn(navbarLinkClass, className)}
      {...props}
    />
  )
}

export function NavbarActions({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="navbar-actions" className={cn("ml-auto flex items-center gap-1", className)} {...props} />
}

/** Menu button for small screens. Place it in NavbarActions. */
export function NavbarMenuToggle({ className, label = "Menu" }: { className?: string; label?: string }) {
  const { menuOpen, setMenuOpen, menuId, toggleRef } = useNavbar()
  return (
    <button
      ref={toggleRef}
      type="button"
      data-slot="navbar-menu-toggle"
      aria-expanded={menuOpen}
      aria-controls={menuId}
      aria-label={menuOpen ? `Close ${label.toLowerCase()}` : `Open ${label.toLowerCase()}`}
      onClick={() => setMenuOpen(!menuOpen)}
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-md text-secondary transition-colors md:hidden",
        "hover:bg-surface-raised hover:text-primary",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare",
        className
      )}
    >
      {menuOpen ? <XIcon aria-hidden className="size-5" strokeWidth={1.5} /> : <MenuIcon aria-hidden className="size-5" strokeWidth={1.5} />}
    </button>
  )
}

/**
 * The small-screen panel under the bar. Clicking a link inside closes it.
 * Escape closes it and puts focus back on the toggle, so it never rests on a
 * link that has just been hidden.
 */
export function NavbarMenu({ className, children }: { className?: string; children: ReactNode }) {
  const { menuOpen, setMenuOpen, menuId, toggleRef } = useNavbar()

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setMenuOpen(false)
      toggleRef.current?.focus()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [menuOpen, setMenuOpen, toggleRef])

  return (
    <nav
      id={menuId}
      data-slot="navbar-menu"
      hidden={!menuOpen}
      onClick={(event) => (event.target as HTMLElement).closest("a") && setMenuOpen(false)}
      className={cn(
        "border-t border-border px-4 pt-2 pb-4 md:hidden",
        "motion-safe:animate-fade-in [&_a]:flex [&_a]:h-10 [&_a]:w-full",
        className
      )}
    >
      {children}
    </nav>
  )
}
