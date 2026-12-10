import { Silk } from "@/registry/orza/ui/silk"

/**
 * The name at the width of the page, cut out so the silk shows through the
 * letters. A cover in the page colour carries the letters in black (white in
 * the dark theme) and blends with the cloth behind: screen keeps paper and
 * drops black, multiply keeps ink and drops white.
 *
 * The cloth leaves out whichever end of the palette would vanish into the
 * page: cream on paper, black on ink.
 */
export function Wordmark() {
  return (
    <div
      aria-hidden
      className="relative isolate overflow-hidden select-none [--cloth-1:var(--silk-1)] [--cloth-2:var(--silk-2)] [--cloth-3:var(--silk-3)] [.dark_&]:[--cloth-1:var(--silk-2)] [.dark_&]:[--cloth-2:var(--silk-3)] [.dark_&]:[--cloth-3:var(--silk-4)]"
    >
      <Silk colors={["--cloth-1", "--cloth-2", "--cloth-3"]} scale={0.9} className="z-0" />
      <div className="relative z-10 bg-background mix-blend-screen [.dark_&]:mix-blend-multiply">
        <div className="mx-auto max-w-page px-4 pb-4 sm:px-6 sm:pb-6">
          <div className="@container">
            {/* Sized and shifted from the glyphs' own bounds, so the ink meets both page edges. */}
            <span className="-mt-[0.27em] -mb-[0.129em] -ml-[0.031em] block text-[52.9cqw] leading-none font-semibold tracking-[-0.06em] whitespace-nowrap text-[black] [.dark_&]:text-[white]">
              orza
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
