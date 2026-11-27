import { Reveal } from "@/components/reveal"
import { erpBenefits } from "@/data/content"
import { cn } from "@/lib/utils"

const PER_ROW = 5
const dot = "z-10 size-4 rounded-full border-2 border-white bg-teal ring-4 ring-teal/25"

type Benefit = (typeof erpBenefits)[number]

function Text({ b, className }: { b: Benefit; className?: string }) {
  return (
    <div className={className}>
      <h3 className="text-lg font-semibold text-foreground">{b.title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{b.text}</p>
    </div>
  )
}

/** The five headline benefits on one timeline: a line with dots, text alternating above and below on dashed stems. */
function Row({ items, offset }: { items: Benefit[]; offset: number }) {
  return (
    <Reveal>
      <ol className="relative grid h-[290px] grid-cols-5">
        <span aria-hidden="true" className="absolute top-1/2 left-0 h-[3px] -translate-y-1/2 rounded-full bg-gradient-to-r from-teal via-primary/70 to-primary/30" style={{ width: `${(items.length / PER_ROW) * 100}%` }} />
        {items.map((b, i) => {
          const up = (i + offset) % 2 === 1
          return (
            <li key={b.title} className="relative">
              <span aria-hidden="true" className={cn("absolute top-1/2 left-0 -translate-y-1/2", dot)} />
              <span
                aria-hidden="true"
                className={cn("absolute left-[7px] w-0 border-l-2 border-dashed border-teal/70", up ? "top-0 h-[calc(50%-8px)]" : "top-[calc(50%+8px)] bottom-0")}
              />
              <Text b={b} className={cn("absolute right-6 left-5", up ? "top-0" : "top-[calc(50%+14px)]")} />
            </li>
          )
        })}
      </ol>
    </Reveal>
  )
}

export function BenefitsTimeline() {
  const points = erpBenefits.slice(0, PER_ROW)
  return (
    <div>
      {/* Large screens */}
      <div className="hidden lg:block">
        <Row items={points} offset={0} />
      </div>

      {/* Small and medium screens */}
      <ol className="space-y-7 border-l border-border lg:hidden">
        {points.map((b) => (
          <li key={b.title} className="relative pl-7">
            <span aria-hidden="true" className={cn("absolute top-0.5 -left-[8.5px]", dot)} />
            <Text b={b} />
          </li>
        ))}
      </ol>
    </div>
  )
}
