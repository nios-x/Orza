import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/orza/ui/select"

export default function SelectStates() {
  return (
    <div className="grid w-56 gap-4">
      <Select defaultValue="node">
        <SelectTrigger size="sm" aria-label="Runtime">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="node">Node.js 24</SelectItem>
          <SelectItem value="bun">Bun</SelectItem>
        </SelectContent>
      </Select>
      <Select disabled defaultValue="fra1">
        <SelectTrigger aria-label="Region">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="fra1">Frankfurt</SelectItem>
        </SelectContent>
      </Select>
      <Select>
        <SelectTrigger aria-label="Framework" aria-invalid>
          <SelectValue placeholder="Pick a framework" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="next">Next.js</SelectItem>
          <SelectItem value="vite">Vite</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
