import { Beacon } from "@/registry/orza/ui/beacon"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/registry/orza/ui/table"

const deployments = [
  { id: "dpl_8f2c", status: "success", label: "Ready", branch: "main", commit: "Add Segmented", duration: "41s", age: "2m" },
  { id: "dpl_7a91", status: "live", label: "Building", branch: "feat/dialog", commit: "Trap focus in Dialog", duration: "18s", age: "now" },
  { id: "dpl_6d04", status: "danger", label: "Error", branch: "fix/tokens", commit: "Give fonts a fallback", duration: "1m 06s", age: "1h" },
  { id: "dpl_5b37", status: "success", label: "Ready", branch: "main", commit: "Add Table", duration: "38s", age: "3h" },
] as const

export default function TableDefault() {
  return (
    <Table label="Deployments" className="min-w-xl">
      <TableCaption>The last four deployments of orza.rwaft.live.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Status</TableHead>
          <TableHead>Branch</TableHead>
          <TableHead>Commit</TableHead>
          <TableHead numeric>Duration</TableHead>
          <TableHead numeric>Age</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {deployments.map((deployment) => (
          <TableRow key={deployment.id}>
            <TableCell>
              <Beacon status={deployment.status}>{deployment.label}</Beacon>
            </TableCell>
            <TableCell className="font-mono text-mono-md text-primary">{deployment.branch}</TableCell>
            <TableCell className="max-w-56 truncate">{deployment.commit}</TableCell>
            <TableCell numeric>{deployment.duration}</TableCell>
            <TableCell numeric>{deployment.age}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
