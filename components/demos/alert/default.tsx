import { Alert, AlertActions, AlertDescription, AlertTitle } from "@/registry/orza/ui/alert"
import { Button } from "@/registry/orza/ui/button"

export default function AlertDefault() {
  return (
    <Alert variant="warning" className="max-w-lg">
      <AlertTitle>Bandwidth is at 92% of this month&apos;s limit</AlertTitle>
      <AlertDescription>At 100%, new deploys pause until the 1st. Raise the limit or move to Pro.</AlertDescription>
      <AlertActions>
        <Button size="sm">Raise limit</Button>
        <Button size="sm" variant="ghost">
          See usage
        </Button>
      </AlertActions>
    </Alert>
  )
}
