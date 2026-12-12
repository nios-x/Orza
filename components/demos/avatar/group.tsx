import { Avatar, AvatarFallback, AvatarGroup } from "@/registry/orza/ui/avatar"

const team = ["SJ", "AK", "ML", "RT", "PV", "NO"]

export default function AvatarGroupDemo() {
  return (
    <div className="flex items-center gap-3">
      <AvatarGroup max={4} aria-label="Project members">
        {team.map((initials) => (
          <Avatar key={initials}>
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        ))}
      </AvatarGroup>
      <p className="text-body-sm text-secondary">6 members can deploy</p>
    </div>
  )
}
