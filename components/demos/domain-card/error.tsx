import { DomainCard } from "@/registry/orza/ui/domain-card"

export default function DomainCardError() {
  return (
    <DomainCard
      domain="halyard.dev"
      status="error"
      records={[{ type: "A", name: "@", value: "76.76.21.21", ttl: 3600 }]}
      className="w-full max-w-2xl"
    />
  )
}
