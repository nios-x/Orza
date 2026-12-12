import { Button } from "@/registry/orza/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/orza/ui/dialog"
import { Field } from "@/registry/orza/ui/field"
import { Input } from "@/registry/orza/ui/input"

export default function DialogDefault() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Rename project</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename project</DialogTitle>
          <DialogDescription>The new name changes the default URL. Custom domains keep working.</DialogDescription>
        </DialogHeader>
        <Field label="Project name" description="Lowercase letters, numbers and dashes.">
          <Input defaultValue="orza-docs" />
        </Field>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DialogClose>
          <Button>Rename</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
