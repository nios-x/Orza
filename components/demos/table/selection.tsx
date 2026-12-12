"use client"

import { useState } from "react"

import { Checkbox } from "@/registry/orza/ui/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/registry/orza/ui/table"

const domains = [
  { name: "orza.rwaft.live", records: 2 },
  { name: "rwaft.live", records: 3 },
  { name: "docs.rwaft.live", records: 1 },
]

export default function TableSelection() {
  const [selected, setSelected] = useState<string[]>(["rwaft.live"])
  const all = selected.length === domains.length ? true : selected.length > 0 ? "indeterminate" : false

  return (
    <Table className="min-w-md">
      <TableHeader>
        <TableRow>
          <TableHead>
            <Checkbox
              aria-label="Select all domains"
              checked={all}
              onCheckedChange={(checked) => setSelected(checked === true ? domains.map((domain) => domain.name) : [])}
            />
          </TableHead>
          <TableHead>Domain</TableHead>
          <TableHead numeric>DNS records</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {domains.map((domain) => {
          const isSelected = selected.includes(domain.name)
          return (
            <TableRow key={domain.name} data-state={isSelected ? "selected" : undefined}>
              <TableCell>
                <Checkbox
                  aria-label={`Select ${domain.name}`}
                  checked={isSelected}
                  onCheckedChange={(checked) =>
                    setSelected((current) => (checked === true ? [...current, domain.name] : current.filter((name) => name !== domain.name)))
                  }
                />
              </TableCell>
              <TableCell className="font-mono text-mono-md text-primary">{domain.name}</TableCell>
              <TableCell numeric>{domain.records}</TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}
