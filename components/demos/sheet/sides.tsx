import { Button } from "@/registry/orza/ui/button"
import { Sheet, SheetBody, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/registry/orza/ui/sheet"

const sides = ["top", "right", "bottom", "left"] as const

export default function SheetSides() {
  return (
    <div className="grid grid-cols-2 gap-2">
      {sides.map((side) => (
        <Sheet key={side}>
          <SheetTrigger asChild>
            <Button variant="secondary" className="capitalize">
              {side}
            </Button>
          </SheetTrigger>
          <SheetContent side={side}>
            <SheetHeader>
              <SheetTitle className="capitalize">{side}</SheetTitle>
              <SheetDescription>It slides in from the {side} edge, and fades with reduced motion.</SheetDescription>
            </SheetHeader>
            <SheetBody>
              <p className="text-body-md text-secondary">Escape, the close button or a click outside closes it.</p>
            </SheetBody>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  )
}
