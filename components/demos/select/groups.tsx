import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/registry/orza/ui/select"

export default function SelectGroups() {
  return (
    <Select>
      <SelectTrigger className="w-56" aria-label="Region">
        <SelectValue placeholder="Choose a region" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Europe</SelectLabel>
          <SelectItem value="fra1">Frankfurt</SelectItem>
          <SelectItem value="lhr1">London</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Asia</SelectLabel>
          <SelectItem value="bom1">Mumbai</SelectItem>
          <SelectItem value="sin1">Singapore</SelectItem>
          <SelectItem value="hnd1" disabled>
            Tokyo (soon)
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
