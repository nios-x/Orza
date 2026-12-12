import { Avatar, AvatarFallback, AvatarImage } from "@/registry/orza/ui/avatar"

// A picture drawn inline, so the demo needs no network: the orza mark on ink.
const picture = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#140a00"/><g transform="translate(5.2 4.6) scale(.9)"><path fill="#ffc300" d="M13 2.5c4.6 4.2 7.6 9.4 8.5 15.5H13Z"/><path fill="#ff6d00" d="M10.75 7.5V18H3C4.4 13.7 7 10.2 10.75 7.5Z"/><rect x="3" y="20" width="18.5" height="2" rx="1" fill="#fff1b8"/></g></svg>'
)}`

export default function AvatarDefault() {
  return (
    <div className="flex items-center gap-4">
      <Avatar size="lg">
        <AvatarImage src={picture} alt="orza" />
        <AvatarFallback>OZ</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>SJ</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>AK</AvatarFallback>
      </Avatar>
      <Avatar size="sm">
        <AvatarFallback>R</AvatarFallback>
      </Avatar>
    </div>
  )
}
