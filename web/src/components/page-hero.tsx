import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"

export function PageHero({
  crumb,
  eyebrow,
  title,
  lead,
  children,
}: {
  crumb: string
  eyebrow: string
  title: ReactNode
  lead: string
  children?: ReactNode
}) {
  return (
    <section aria-labelledby="page-title" className="hero-aurora hero-aurora-page">
      <div className="mx-auto w-full max-w-6xl px-4 pt-10 pb-28 md:pt-14 md:pb-36">
        <Breadcrumb className="mb-6">
          <BreadcrumbList className="text-white/70">
            <BreadcrumbItem>
              <BreadcrumbLink className="text-white/70 hover:text-white" render={<Link to="/" />}>Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-white">{crumb}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="max-w-3xl animate-in fade-in-0 slide-in-from-bottom-3 duration-500 motion-reduce:animate-none">
          <Badge className="mb-5 h-7 border border-white/20 bg-white/10 px-3 uppercase tracking-wider text-white backdrop-blur">
            {eyebrow}
          </Badge>
          <h1 id="page-title" className="text-4xl font-bold text-white md:text-6xl md:leading-[1.05] [text-shadow:0_2px_28px_rgba(4,10,43,0.55)]">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/75 md:text-xl">{lead}</p>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
  )
}
