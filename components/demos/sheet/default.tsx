import { Button } from "@/registry/orza/ui/button"
import { Field } from "@/registry/orza/ui/field"
import { Input } from "@/registry/orza/ui/input"
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/registry/orza/ui/sheet"
import { Switch } from "@/registry/orza/ui/switch"

export default function SheetDefault() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="secondary">Project settings</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Project settings</SheetTitle>
          <SheetDescription>Changes apply from the next deploy.</SheetDescription>
        </SheetHeader>
        <SheetBody>
          <Field label="Build command" description="Runs in the project root.">
            <Input className="font-mono" defaultValue="pnpm build" />
          </Field>
          <Field label="Output directory">
            <Input className="font-mono" defaultValue=".next" />
          </Field>
          <Field orientation="horizontal" label="Preview every branch" description="Each push gets a URL of its own.">
            <Switch defaultChecked />
          </Field>
        </SheetBody>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="ghost">Cancel</Button>
          </SheetClose>
          <Button>Save</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
