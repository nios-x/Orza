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

export default function DialogConfirm() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Delete project</Button>
      </DialogTrigger>
      <DialogContent showClose={false} className="max-w-md">
        <DialogHeader className="pr-0">
          <DialogTitle>Delete orza-docs?</DialogTitle>
          <DialogDescription>
            Every deployment, domain and environment variable goes with it. This cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">Keep it</Button>
          </DialogClose>
          <Button variant="danger">Delete</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
