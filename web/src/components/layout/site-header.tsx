import { useState } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { navItems } from "@/data/content"
import { cn } from "@/lib/utils"

function Brand() {
  return (
    <Link to="/" aria-label="Unimisk ERP Solutions, home" className="grid size-11 shrink-0 place-items-center rounded-full bg-white outline-none focus-visible:ring-3 focus-visible:ring-white/60">
      <img src="/Logo.png" alt="" width={46} height={36} className="h-6 w-auto" />
    </Link>
  )
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <header>
      {/* keeps the space at the top of the page; same colour as the top of every hero so the pill appears to float on it */}
      <div aria-hidden="true" className={cn("h-[76px]", pathname === "/contact" ? "bg-transparent" : "bg-[#1237a8]")} />

      <div className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-4">
        <div className="pointer-events-auto flex w-full max-w-md items-center gap-2 rounded-full bg-black/60 p-2 text-white backdrop-blur-xl backdrop-saturate-150 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.5)] xl:w-fit xl:max-w-none xl:gap-3">
          <Brand />

          {/* Desktop navigation */}
          <NavigationMenu className="hidden xl:flex" aria-label="Primary">
            <NavigationMenuList className="gap-1">
              {navItems.map((item) => (
                <NavigationMenuItem key={item.to}>
                  <NavigationMenuLink
                    render={<NavLink to={item.to} end={item.to === "/"} />}
                    className={cn(
                      navigationMenuTriggerStyle(),
                      "h-10 rounded-full bg-transparent px-4 text-sm font-medium text-white/75 outline-none hover:bg-white/10 hover:text-white focus:bg-white/10 focus-visible:ring-white/60 focus-visible:outline-0 "
                      + "aria-[current=page]:bg-white/15 aria-[current=page]:text-white "
                      + "aria-[current=page]:hover:bg-white/20 aria-[current=page]:focus:bg-white/20",
                    )}
                  >
                    {item.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <Button shape="circle" className="ml-2 hidden h-11 bg-white px-6 text-ink hover:bg-white/90 xl:inline-flex" asChild><Link to="/contact#form">
            Book Consultation
          </Link></Button>

          {/* Mobile and tablet navigation */}
          <div className="ml-auto xl:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger render={<Button variant="outline" mode="icon" size="md" className="size-11 rounded-full border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white" aria-label="Open menu" />}>
                <Menu aria-hidden="true" />
              </SheetTrigger>
              <SheetContent side="right" className="w-[min(22rem,90vw)] gap-0 overflow-y-auto">
                <SheetHeader className="border-b">
                  <SheetTitle>Menu</SheetTitle>
                  <SheetDescription className="sr-only">Site navigation and contact actions</SheetDescription>
                </SheetHeader>
                <nav aria-label="Mobile" className="flex flex-col gap-1 p-4">
                  {navItems.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === "/"}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          "flex h-12 items-center rounded-lg px-3 text-base font-medium outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-black/25",
                          isActive && "bg-background shadow-[0_2px_10px_rgba(0,0,0,0.16)] ring-1 ring-black/10",
                        )
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </nav>
                <Separator />
                <div className="flex flex-col gap-3 p-4">
                  <Button className="h-12 text-base" asChild><Link to="/contact#form" onClick={() => setOpen(false)}>
                    Book Consultation
                  </Link></Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
