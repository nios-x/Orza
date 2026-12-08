import { Kbd, KbdGroup } from "@/registry/orza/ui/kbd"

export default function KbdInline() {
  return (
    <p className="max-w-sm text-body-md text-secondary">
      Press{" "}
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>{" "}
      to open Compass, then <Kbd>↵</Kbd> to jump to a component.
    </p>
  )
}
