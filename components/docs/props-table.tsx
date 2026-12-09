import type { PropDoc } from "@/lib/docs/types"

export function PropsTable({ component, description, props }: { component: string; description?: string; props: PropDoc[] }) {
  return (
    <div className="flex flex-col gap-3">
      <div>
        <h3 className="font-mono text-mono-md text-primary">{component}</h3>
        {description ? <p className="mt-1 text-body-sm text-tertiary">{description}</p> : null}
      </div>
      {props.length > 0 ? (
        <div
          role="region"
          aria-label={`${component} props`}
          tabIndex={0}
          className="overflow-x-auto rounded-lg shadow-hairline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
        >
          <table className="w-full min-w-xl border-collapse text-left">
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="px-4 py-2.5 font-mono text-eyebrow text-tertiary uppercase">Prop</th>
                <th scope="col" className="px-4 py-2.5 font-mono text-eyebrow text-tertiary uppercase">Type</th>
                <th scope="col" className="px-4 py-2.5 font-mono text-eyebrow text-tertiary uppercase">Default</th>
                <th scope="col" className="px-4 py-2.5 font-mono text-eyebrow text-tertiary uppercase">Description</th>
              </tr>
            </thead>
            <tbody>
              {props.map((prop) => (
                <tr key={prop.name} className="border-b border-border align-top last:border-0">
                  <td className="px-4 py-3 font-mono text-mono-md whitespace-nowrap text-primary">{prop.name}</td>
                  <td className="px-4 py-3 font-mono text-mono-md text-secondary">{prop.type}</td>
                  <td className="px-4 py-3 font-mono text-mono-md whitespace-nowrap text-secondary">{prop.default ?? "–"}</td>
                  <td className="px-4 py-3 text-body-sm text-secondary">{prop.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  )
}
