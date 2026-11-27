import { useState, type FormEvent } from "react"
import { useSearchParams } from "react-router-dom"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { toast } from "sonner"
import { ShinyButton } from "@/components/ui/shiny-button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Reveal } from "@/components/reveal"
import { contact, mapUrl } from "@/data/content"
import { usePageTitle } from "@/hooks/use-page-title"

type Errors = Partial<Record<"name" | "email" | "phone" | "message", string>>

/** Underlined fields that sit on the dark panel. */
const field =
  "h-12 rounded-none border-0 border-b border-white/30 bg-transparent px-0 text-base text-white shadow-none placeholder:text-white/60 " +
  "focus-visible:border-white focus-visible:ring-0 aria-invalid:border-red-300 aria-invalid:ring-0"
const errorText = "mt-1 text-sm text-red-300"

/**
 * NOTE: this project has no backend or form service, so nothing is sent to a server.
 * On submit we validate, then open the visitor's email app with the enquiry prefilled for info@unimisk.com.
 * To receive enquiries directly, replace the mailto step in `onSubmit` with a request to a form endpoint
 * (and update the "How this form works" note below).
 */
function EnquiryForm() {
  const [params] = useSearchParams()
  const topic = params.get("topic")
  const [errors, setErrors] = useState<Errors>({})
  const [message, setMessage] = useState(topic ? `I'd like to know more about: ${topic}\n\n` : "")

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const name = String(fd.get("name") ?? "").trim()
    const email = String(fd.get("email") ?? "").trim()
    const phone = String(fd.get("phone") ?? "").trim()
    const company = String(fd.get("company") ?? "").trim()
    const msg = message.trim()

    const next: Errors = {}
    if (!name) next.name = "Please enter your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Please enter a valid email address."
    if (phone && !/^[+\d][\d\s()-]{6,}$/.test(phone)) next.phone = "Please enter a valid phone number."
    if (!msg) next.message = "Please tell us what you need."
    setErrors(next)

    if (Object.keys(next).length) {
      toast.error("Please fix the highlighted fields.")
      const first = (["name", "email", "phone", "message"] as const).find((k) => next[k])
      if (first) document.getElementById(`c-${first}`)?.focus()
      return
    }

    const body = [`Full name: ${name}`, `Email: ${email}`, `Phone: ${phone || "-"}`, `Company: ${company || "-"}`, "", msg].join("\n")
    toast.info("Opening your email app. Nothing has been sent yet, so please press send there.", {
      description: `Or call ${contact.phone1.label}.`,
    })
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Enquiry from ${name}`)}&body=${encodeURIComponent(body)}`
  }

  const err = (id: keyof Errors) => (errors[id] ? `e-${id}` : undefined)

  return (
    <form onSubmit={onSubmit} noValidate aria-labelledby="form">
      <h2 id="form" className="scroll-mt-28 text-xl font-bold text-white">Contact</h2>

      <div className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="c-name" className="sr-only">Full name (required)</Label>
          <Input id="c-name" name="name" placeholder="Name *" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={err("name")} className={field} />
          {errors.name && <p id="e-name" className={errorText}>{errors.name}</p>}
        </div>
        <div>
          <Label htmlFor="c-email" className="sr-only">Email address (required)</Label>
          <Input id="c-email" name="email" type="email" placeholder="Email *" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby={err("email")} className={field} />
          {errors.email && <p id="e-email" className={errorText}>{errors.email}</p>}
        </div>
        <div>
          <Label htmlFor="c-phone" className="sr-only">Phone number</Label>
          <Input id="c-phone" name="phone" type="tel" inputMode="tel" placeholder="Phone" autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby={err("phone")} className={field} />
          {errors.phone && <p id="e-phone" className={errorText}>{errors.phone}</p>}
        </div>
        <div>
          <Label htmlFor="c-company" className="sr-only">Company name</Label>
          <Input id="c-company" name="company" placeholder="Company" autoComplete="organization" className={field} />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="c-message" className="sr-only">Tell us what you need (required)</Label>
          <Textarea
            id="c-message" name="message" rows={3} required placeholder="Tell us what you are interested in *" value={message} onChange={(e) => setMessage(e.target.value)}
            aria-invalid={!!errors.message} aria-describedby={err("message")}
            className={field + " min-h-24 resize-none py-3"}
          />
          {errors.message && <p id="e-message" className={errorText}>{errors.message}</p>}
        </div>
      </div>

      <div className="mt-8">
        <ShinyButton type="submit" className="w-full py-4 text-base">
          <span className="flex items-center justify-center gap-2">
            Send to us <ArrowRight aria-hidden="true" className="size-4" />
          </span>
        </ShinyButton>
      </div>

      <p className="mt-4 text-sm text-white/65">
        This website doesn&rsquo;t store or send messages itself. When you send, your email app opens with your enquiry ready
        for {contact.email}; you still need to send it from there. For a faster reply, call or WhatsApp us.
      </p>
    </form>
  )
}

const link = "font-semibold text-foreground transition-colors hover:text-primary"

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="mt-1 space-y-1 font-semibold text-foreground">{children}</dd>
    </div>
  )
}

export default function Contact() {
  usePageTitle("Contact Us | Unimisk ERP Solutions - Ahmedabad, Gujarat")

  return (
    <section aria-labelledby="page-title" className="bg-[linear-gradient(180deg,#ffffff_0%,#eaf1ff_60%,#dfeaff_100%)]">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-12 md:py-20 lg:grid-cols-2 lg:gap-16">
        {/* Left: heading and details */}
        <Reveal>
          <h1 id="page-title" className="text-5xl leading-[0.98] font-bold tracking-tight md:text-7xl">
            Let&rsquo;s get <br />in touch
          </h1>
          <h2 className="mt-8 max-w-xs text-2xl leading-snug font-bold md:mt-10">Don&rsquo;t be afraid to say hello with us!</h2>
          <p className="mt-3 max-w-md text-muted-foreground">
            Whether you want to implement Tally for the first time or upgrade an existing setup, we are just a call or email away.
            Get in touch and let&rsquo;s discuss your ERP needs.
          </p>

          <dl id="call" className="mt-8 scroll-mt-28 space-y-6">
            <Detail label="Phone">
              <a className={link} href={contact.phone1.href}>{contact.phone1.label}</a>
              <br />
              <a className={link} href={contact.phone2.href}>{contact.phone2.label}</a>
            </Detail>
            <Detail label="WhatsApp">
              <a className={link} href={contact.whatsapp} target="_blank" rel="noopener">
                Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Detail>
            <Detail label="Email">
              <a className={link} href={`mailto:${contact.email}`}>{contact.email}</a>
            </Detail>
            <Detail label="Office">
              {contact.offices.filter((o) => !o.name.includes("Navrangpura")).map((o) => (
                <address key={o.name} className="not-italic [&:not(:last-child)]:mb-4">
                  <strong>{o.name}</strong>
                  <br />
                  <span className="font-normal">{o.address}</span>
                  {o.phone && (
                    <>
                      <br />
                      <span className="font-normal">Tel: </span>
                      <a className={link} href={o.phone.href}>{o.phone.label}</a>
                    </>
                  )}
                  <br />
                  <a className="mt-1 inline-flex items-center gap-1 transition-colors hover:text-primary" href={mapUrl(o.address)} target="_blank" rel="noopener">
                    See on Google Maps <ArrowUpRight aria-hidden="true" className="size-4" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </address>
              ))}
            </Detail>
          </dl>
        </Reveal>

        {/* Right: intro and form */}
        <Reveal delay={100}>
          <div className="rounded-3xl bg-[#0a0a0a] p-6 text-white lg:sticky lg:top-24 md:p-8">
            <EnquiryForm />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
