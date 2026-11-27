import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react"
import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { HOURS, contact, mapUrl } from "@/data/content"

function Row({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-secondary text-primary [&_svg]:size-5">{icon}</span>
      <div className="min-w-0 pt-0.5">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">{label}</p>
        <div className="mt-1 space-y-1 text-base">{children}</div>
      </div>
    </li>
  )
}

const link = "font-semibold text-foreground underline decoration-teal decoration-2 underline-offset-4 hover:text-primary"

export function ContactDetails() {
  return (
    <ul className="space-y-6">
      <Row icon={<Phone aria-hidden="true" />} label="Call / WhatsApp">
        <a className={link} href={contact.phone1.href}>{contact.phone1.label}</a>
        <br />
        <a className={link} href={contact.phone2.href}>{contact.phone2.label}</a>
      </Row>
      <Row icon={<MessageCircle aria-hidden="true" />} label="WhatsApp">
        <a className={link} href={contact.whatsapp} target="_blank" rel="noopener">
          Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
        </a>{" "}
        <span className="text-muted-foreground">(quick response)</span>
      </Row>
      <Row icon={<Mail aria-hidden="true" />} label="Email">
        <a className={link} href={`mailto:${contact.email}`}>{contact.email}</a>
      </Row>
      <Row icon={<MapPin aria-hidden="true" />} label="Offices">
        {contact.offices.map((o) => (
          <address key={o.name} className="not-italic [&:not(:last-child)]:mb-4">
            <strong>{o.name}</strong>
            <br />
            <span className="text-muted-foreground">{o.address}</span>
            {o.phone && (
              <>
                <br />
                Tel: <a className={link} href={o.phone.href}>{o.phone.label}</a>
              </>
            )}
            <br />
            <Button mode="link" underline="solid" className="h-9 px-0 font-semibold" asChild><a href={mapUrl(o.address)} target="_blank" rel="noopener">
              Open in Google Maps <ArrowUpRight aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a></Button>
          </address>
        ))}
      </Row>
      <Row icon={<Clock aria-hidden="true" />} label="Business hours">
        <p>{HOURS}</p>
        <p>Sunday: closed</p>
      </Row>
    </ul>
  )
}
