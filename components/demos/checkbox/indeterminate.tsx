"use client"

import { useState } from "react"

import { Checkbox } from "@/registry/orza/ui/checkbox"

const regions = ["Frankfurt", "Mumbai", "Virginia"]

export default function CheckboxIndeterminate() {
  const [selected, setSelected] = useState<string[]>(["Frankfurt"])
  const all = selected.length === regions.length
  const parent = all ? true : selected.length > 0 ? "indeterminate" : false

  return (
    <fieldset className="grid gap-3">
      <legend className="sr-only">Regions</legend>
      <div className="flex items-center gap-3">
        <Checkbox
          id="checkbox-all"
          checked={parent}
          onCheckedChange={() => setSelected(all ? [] : regions)}
        />
        <label htmlFor="checkbox-all" className="text-label-md text-primary">
          All regions
        </label>
      </div>
      <div className="ml-7 grid gap-3">
        {regions.map((region) => (
          <div key={region} className="flex items-center gap-3">
            <Checkbox
              id={`checkbox-${region}`}
              checked={selected.includes(region)}
              onCheckedChange={(checked) =>
                setSelected((current) =>
                  checked === true ? [...current, region] : current.filter((item) => item !== region)
                )
              }
            />
            <label htmlFor={`checkbox-${region}`} className="text-label-md text-secondary">
              {region}
            </label>
          </div>
        ))}
      </div>
    </fieldset>
  )
}
