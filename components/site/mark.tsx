/**
 * The orza mark: a mainsail and jib pulled tight, turned to the wind. Drawn in
 * currentColor; decorative beside the wordmark. app/icon.svg is the same shape.
 */
export function Mark({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M13 2.5c4.6 4.2 7.6 9.4 8.5 15.5H13Z" />
      <path d="M10.75 7.5V18H3C4.4 13.7 7 10.2 10.75 7.5Z" />
      <rect x="3" y="20" width="18.5" height="2" rx="1" />
    </svg>
  )
}
