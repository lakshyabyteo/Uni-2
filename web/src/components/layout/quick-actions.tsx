import type { ComponentProps } from "react"
import { Link } from "react-router-dom"
import { ArrowUp, Calendar, MessageCircle, Phone, type LucideIcon } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { contact } from "@/data/content"
import { cn } from "@/lib/utils"

const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

type Item = {
  key: "call" | "wa" | "book"
  label: string
  tip: string
  icon: LucideIcon
} & ({ href: string; external?: boolean; to?: never } | { to: string; href?: never; external?: never })

const items: Item[] = [
  { key: "call", label: "Call", tip: "Call", icon: Phone, href: contact.phone1.href },
  { key: "wa", label: "WhatsApp", tip: "WhatsApp (opens in a new tab)", icon: MessageCircle, href: contact.whatsapp, external: true },
  { key: "book", label: "Book", tip: "Book a consultation", icon: Calendar, to: "/contact#form" },
]

/** Renders an internal route link or a plain anchor, passing through every prop (so it can be a Button asChild or tooltip trigger). */
function ItemLink({ item, ...props }: { item: Item } & ComponentProps<"a">) {
  if (item.to) return <Link to={item.to} {...props} />
  return <a href={item.href} {...(item.external ? { target: "_blank", rel: "noopener" } : {})} {...props} />
}

/**
 * Quick actions: Call, WhatsApp, Book a consultation, Back to top.
 * Large screens: floating round buttons with tooltips. Smaller screens: a bottom bar with labels (44px+ targets).
 */
export function QuickActions() {
  return (
    <aside aria-label="Quick actions">
      {/* Floating stack, large screens */}
      <div className="fixed right-5 bottom-6 z-40 hidden flex-col gap-2.5 lg:flex">
        {items.map((item) => (
          <Tooltip key={item.key}>
            <TooltipTrigger
              render={
                <ItemLink
                  item={item}
                  aria-label={item.tip}
                  className={cn(
                    buttonVariants({ variant: item.key === "book" ? "secondary" : "primary", mode: "icon", size: "lg", shape: "circle" }),
                    "size-12 shadow-lg",
                  )}
                />
              }
            >
              <item.icon aria-hidden="true" className="size-5" />
            </TooltipTrigger>
            <TooltipContent side="left">{item.tip}</TooltipContent>
          </Tooltip>
        ))}
        <Tooltip>
          <TooltipTrigger
            render={
              <Button variant="outline" mode="icon" size="lg" shape="circle" className="size-12 bg-background shadow-lg" onClick={toTop} aria-label="Back to top" />
            }
          >
            <ArrowUp aria-hidden="true" className="size-5" />
          </TooltipTrigger>
          <TooltipContent side="left">Back to top</TooltipContent>
        </Tooltip>
      </div>

      {/* Bottom bar, smaller screens */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t bg-ink pb-[env(safe-area-inset-bottom)] text-white lg:hidden">
        {items.map((item) => (
          <Button
            key={item.key}
            asChild
            variant="ghost"
            className={
              item.key === "book"
                ? "h-16 flex-col gap-1 rounded-none bg-mint text-ink hover:bg-mint/90 hover:text-ink"
                : "h-16 flex-col gap-1 rounded-none text-white hover:bg-white/10 hover:text-white"
            }
          >
            <ItemLink item={item}>
              <item.icon aria-hidden="true" className="size-5" />
              <span className="text-xs font-semibold">{item.label}</span>
            </ItemLink>
          </Button>
        ))}
        <Button variant="ghost" className="h-16 flex-col gap-1 rounded-none text-white hover:bg-white/10 hover:text-white" onClick={toTop}>
          <ArrowUp aria-hidden="true" className="size-5" />
          <span className="text-xs font-semibold">Top</span>
        </Button>
      </div>
    </aside>
  )
}
