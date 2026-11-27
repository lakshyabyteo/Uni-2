import { Reveal } from "@/components/reveal"
import { values } from "@/data/content"
import { cn } from "@/lib/utils"

const dot = "size-3 rounded-full bg-white shadow-[0_0_0_5px_rgba(120,160,255,0.25),0_0_16px_rgba(140,180,255,0.9)]"

/** The values on a glowing line, in front of overlapping blue circles (after the "funnel" reference). */
export function ValuesFlow() {
  return (
    <Reveal>
      <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#123bb8_0%,#1d55d8_55%,#2f74f0_100%)] px-6 py-12 md:px-10 lg:py-20">
        {/* overlapping circles, large screens only */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
          {values.map((_, i) => (
            <span
              key={i}
              className="absolute top-1/2 size-[520px] -translate-y-1/2 rounded-full border border-[#bcd3ff]/50 bg-[radial-gradient(circle_at_35%_50%,rgba(20,60,190,0.9)_0%,rgba(40,100,235,0.8)_55%,rgba(130,180,255,0.95)_100%)] shadow-[0_0_60px_rgba(120,170,255,0.4)]"
              style={{ left: `calc(${i * 25}% - 160px)` }}
            />
          ))}
        </div>

        {/* large screens */}
        <ol className="relative hidden grid-cols-4 lg:grid" aria-label="Our values">
          <span aria-hidden="true" className="absolute inset-x-0 top-[76px] h-px bg-gradient-to-r from-white/20 via-white/80 to-white/20" />
          {values.map((v) => (
            <li key={v.title} className="grid grid-rows-[64px_24px_auto] justify-items-center px-8 text-center">
              <h3 className="self-end text-xl font-semibold text-white">{v.title}</h3>
              <span aria-hidden="true" className={cn("relative mt-[6px] self-center", dot)} />
              <p className="mt-5 text-sm text-white/90">{v.text}</p>
            </li>
          ))}
        </ol>

        {/* small and medium screens */}
        <ol className="relative space-y-8 border-l border-white/30 lg:hidden" aria-label="Our values">
          {values.map((v) => (
            <li key={v.title} className="relative pl-7">
              <span aria-hidden="true" className={cn("absolute top-1.5 -left-[6.5px]", dot)} />
              <h3 className="text-lg font-semibold text-white">{v.title}</h3>
              <p className="mt-1.5 max-w-md text-sm text-white/90">{v.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Reveal>
  )
}
