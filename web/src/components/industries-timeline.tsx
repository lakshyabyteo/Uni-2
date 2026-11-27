import { Badge } from "@/components/ui/badge"
import { industries } from "@/data/content"
import { cn } from "@/lib/utils"

const glass =
  "border border-white/20 bg-white/10 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"

/** The eight industries as numbered glass cards. */
export function IndustriesTimeline() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Industries we serve">
      {industries.map((ind, i) => (
        <li key={ind.name} className={cn("rounded-2xl p-5", glass)}>
          <Badge className="h-7 border border-white/25 bg-white/15 px-3.5 text-xs font-semibold tracking-widest text-white">
            {String(i + 1).padStart(2, "0")}
          </Badge>
          <h3 className="mt-3 text-lg font-semibold text-white">{ind.name}</h3>
          <p className="mt-1.5 text-sm text-white/70">{ind.text}</p>
        </li>
      ))}
    </ul>
  )
}
