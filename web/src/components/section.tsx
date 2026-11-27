import type { ReactNode } from "react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Reveal } from "@/components/reveal"

export function Section({
  id,
  className,
  tone = "default",
  children,
}: {
  id?: string
  className?: string
  tone?: "default" | "muted" | "dark"
  children: ReactNode
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-20 py-10 md:py-16",
        tone === "default" && "bg-[linear-gradient(180deg,#ffffff_0%,#eef4ff_55%,#ffffff_100%)]",
        tone === "muted" && "border-y bg-[linear-gradient(180deg,#f3f7ff_0%,#e2ebff_100%)]",
        tone === "dark" && "bg-ink text-white",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-6xl px-4">{children}</div>
    </section>
  )
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  dark,
  id,
}: {
  eyebrow?: string
  title: string
  lead?: string
  dark?: boolean
  id?: string
}) {
  return (
    <Reveal className="mb-7 max-w-2xl md:mb-9">
      {eyebrow && (
        <Badge variant="secondary" className={cn("mb-4 h-6 px-2.5 uppercase tracking-wider", dark && "bg-white/10 text-mint")}>
          {eyebrow}
        </Badge>
      )}
      <h2 id={id} className="text-3xl font-bold md:text-4xl">
        {title}
      </h2>
      {lead && <p className={cn("mt-4 text-lg", dark ? "text-white/70" : "text-muted-foreground")}>{lead}</p>}
    </Reveal>
  )
}
