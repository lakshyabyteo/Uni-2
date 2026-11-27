import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { PROMISE, contact, navItems } from "@/data/content"

const solutionLinks = [
  { to: "/services#implementation", label: "Tally Prime Implementation" },
  { to: "/services#cloud", label: "Tally on Cloud" },
  { to: "/services#customization", label: "ERP Customization" },
  { to: "/services#bi", label: "BI & Reporting" },
  { to: "/services#training-support-amc", label: "Training & Support" },
]

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Button mode="link" underline="solid" className="h-7 justify-start px-0 text-white/75 hover:text-mint hover:no-underline" asChild><Link to={to}>
      {children}
    </Link></Button>
  )
}

function FooterExternal({ href, children, newTab }: { href: string; children: React.ReactNode; newTab?: boolean }) {
  return (
    <Button
      mode="link" underline="solid"
      className="h-7 justify-start px-0 text-white/75 hover:text-mint hover:no-underline" asChild><a href={href} {...(newTab ? { target: "_blank", rel: "noopener" } : {})}>
      {children}
    </a></Button>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-ink text-sm text-white/75">
      <div className="mx-auto grid w-full max-w-6xl gap-x-10 gap-y-6 px-4 pt-10 pb-6 sm:grid-cols-2 lg:grid-cols-[1.6fr_0.9fr_1.1fr_1.2fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link to="/" aria-label="Unimisk ERP Solutions, home" className="mb-3 inline-flex items-center gap-3">
            <span className="grid place-items-center rounded-lg bg-white px-2 py-1.5">
              <img src="/Logo.png" alt="" width={46} height={36} className="h-7 w-auto" />
            </span>
            <span className="flex flex-col leading-none text-white">
              <span className="text-lg font-bold tracking-tight">Unimisk</span>
              <span className="mt-1 text-[0.6rem] font-medium uppercase tracking-[0.16em] text-white/70">ERP Solutions</span>
            </span>
          </Link>
          <p className="max-w-sm">Tally Star Associate Partner delivering powerful ERP solutions that help businesses run smarter.</p>
          <p className="mt-2 max-w-sm font-medium text-white">{PROMISE}</p>
        </div>

        <nav aria-label="Quick links">
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-white">Quick links</h2>
          <ul className="flex flex-col">
            {navItems.map((i) => (
              <li key={i.to}><FooterLink to={i.to}>{i.label}</FooterLink></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Solutions">
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-white">Solutions</h2>
          <ul className="flex flex-col">
            {solutionLinks.map((i) => (
              <li key={i.to}><FooterLink to={i.to}>{i.label}</FooterLink></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-white">Contact us</h2>
          <ul className="flex flex-col">
            <li><FooterExternal href={contact.phone1.href}>{contact.phone1.label}</FooterExternal></li>
            <li><FooterExternal href={contact.phone2.href}>{contact.phone2.label}</FooterExternal></li>
            <li><FooterExternal href={contact.whatsapp} newTab>WhatsApp</FooterExternal></li>
            <li><FooterExternal href={`mailto:${contact.email}`}>{contact.email}</FooterExternal></li>
            <li className="py-1">Ahmedabad, Gujarat, India</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto w-full max-w-6xl px-4">
        <Separator className="bg-white/15" />
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-4 text-xs text-white/70">
          <p>&copy; {new Date().getFullYear()} Unimisk ERP Solutions. All rights reserved.</p>
          <p>Tally and Tally Prime are trademarks of Tally Solutions Pvt. Ltd.</p>
        </div>
      </div>
    </footer>
  )
}
