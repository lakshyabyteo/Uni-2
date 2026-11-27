import { process } from "@/data/content"
import { cn } from "@/lib/utils"

const PER_ROW = 3
const COLS = PER_ROW + 1 // extra narrow column holds the connector that wraps to the second row

const dot =
  "size-5 shrink-0 rounded-full bg-[#a9b8ff] shadow-[0_0_0_5px_rgba(169,184,255,0.18),0_0_18px_rgba(120,150,255,0.6)]"
const label = "text-[11px] font-medium tracking-widest whitespace-nowrap text-white/55 uppercase"

/** The five steps as a snaking flow: left to right, round the corner, then right to left. Vertical timeline on smaller screens. */
export function ProcessFlow() {
  return (
    <div>
      {/* Large screens */}
      <ol className="hidden lg:grid" style={{ gridTemplateColumns: `repeat(${PER_ROW}, minmax(0, 1fr)) 40px` }} aria-label="How we work">
        {process.map((p, i) => {
          const row = i < PER_ROW ? 0 : 1
          const col = row === 0 ? i : PER_ROW - 1 - (i - PER_ROW)
          const joinsWrap = col === PER_ROW - 1
          return (
            <li key={p.title} className={row === 0 ? "pb-12" : undefined} style={{ gridRowStart: row + 1, gridColumnStart: col + 1 }}>
              <div className="flex h-10 items-center">
                <span aria-hidden="true" className={dot} />
                <div className={cn("relative ml-4 h-px flex-1 bg-white/35", !joinsWrap && "mr-4")}>
                  <span className={cn("absolute bottom-full mb-1.5", label)} style={row === 0 ? { left: 0 } : { right: 0 }}>
                    Step {String(i + 1).padStart(2, "0")}
                  </span>
                  {!(row === 0 && joinsWrap) && (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-1/2 size-2 -translate-y-1/2 rotate-45 border-white/60",
                        row === 0 ? "-right-px border-t border-r" : "left-0 border-b border-l",
                      )}
                    />
                  )}
                </div>
              </div>
              <div className="mt-5 pr-8">
                <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-3 text-sm text-white/65">{p.text}</p>
              </div>
            </li>
          )
        })}
        {/* connector from the end of the first row round to the start of the second */}
        <span
          aria-hidden="true"
          className="mt-[20px] rounded-tr-[20px] border-t border-r border-white/35"
          style={{ gridRowStart: 1, gridColumnStart: COLS }}
        />
        <span
          aria-hidden="true"
          className="h-[21px] self-start rounded-br-[20px] border-r border-b border-white/35"
          style={{ gridRowStart: 2, gridColumnStart: COLS }}
        />
      </ol>

      {/* Small and medium screens */}
      <ol className="space-y-8 border-l border-white/25 lg:hidden" aria-label="How we work">
        {process.map((p, i) => (
          <li key={p.title} className="relative pl-8">
            <span aria-hidden="true" className={cn(dot, "absolute top-0.5 -left-[11px]")} />
            <p className={cn("mb-1.5", label)}>Step {String(i + 1).padStart(2, "0")}</p>
            <h3 className="text-lg font-semibold text-white">{p.title}</h3>
            <p className="mt-2 max-w-md text-sm text-white/65">{p.text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
