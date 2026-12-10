import { Slider } from "@/registry/orza/ui/slider"

export default function SliderRange() {
  return <Slider label="Instances" defaultValue={[2, 6]} min={1} max={10} minStepsBetweenThumbs={1} className="max-w-sm" />
}
