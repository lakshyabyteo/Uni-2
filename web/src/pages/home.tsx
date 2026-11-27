import { Link } from "react-router-dom"
import { ArrowRight, Calendar, Mail, MessageCircle, Phone } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ContactDetails } from "@/components/contact-details"
import { Icon } from "@/components/icon"
import { Reveal } from "@/components/reveal"
import { IndustriesTimeline } from "@/components/industries-timeline"
import { ProcessFlow } from "@/components/process-flow"
import { Section, SectionHead } from "@/components/section"
import { contact, pillars } from "@/data/content"
import { usePageTitle } from "@/hooks/use-page-title"
import { cn } from "@/lib/utils"

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero-aurora">
      <div className="mx-auto w-full max-w-4xl px-4 pt-14 pb-8 text-center md:pt-24 md:pb-14">
        <div className="animate-in fade-in-0 slide-in-from-bottom-3 duration-500 motion-reduce:animate-none">
          <Badge className="mb-6 h-8 gap-2 border border-white/20 bg-white/10 px-4 uppercase tracking-wider text-white backdrop-blur">
            <span className="size-1.5 rounded-full bg-mint" aria-hidden="true" />
            Tally Star Associate Partner · Ahmedabad
          </Badge>
          <h1 id="hero-title" className="mx-auto max-w-3xl text-4xl font-bold text-white md:text-6xl md:leading-[1.05]">
            Run smarter with <span className="text-[#e3eeff] underline decoration-mint/80 decoration-[3px] underline-offset-[10px]">Tally</span> and ERP.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed font-medium text-white md:text-[17px] [text-shadow:0_1px_2px_rgba(4,10,43,0.45)]">
            Unimisk helps businesses get more value from Tally and ERP systems: the right software, set up properly,
            connected to the rest of your operations, and supported long after go-live.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button shape="circle" className="h-14 gap-2 bg-white px-8 text-base font-semibold text-ink shadow-[0_8px_24px_-8px_rgba(4,10,43,0.6)] hover:bg-white/90" asChild><Link to="/contact#form">
              Book a Consultation <ArrowRight aria-hidden="true" className="size-4" />
            </Link></Button>
            <Button variant="outline" shape="circle" className="h-14 border-white/30 bg-[#06124d]/75 px-7 text-base text-white backdrop-blur hover:bg-[#06124d] hover:text-white" asChild><Link to="/services">
              Explore Services
            </Link></Button>
          </div>
        </div>
      </div>

    </section>
  )
}

export default function Home() {
  usePageTitle("Unimisk ERP Solutions | Tally Star Associate Partner in Ahmedabad")
  return (
    <>
      <Hero />

      <Section id="about" className="pt-2 md:pt-4">
        <Reveal>
          <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-12">
            <div>
              <Badge variant="secondary" className="mb-4 h-6 px-2.5 uppercase tracking-wider">Why Unimisk</Badge>
              <h2 className="text-3xl font-bold md:text-5xl md:leading-[1.08]">A Tally Star Associate Partner you can plan around.</h2>
            </div>
            <p className="text-lg text-muted-foreground lg:pt-12">
              Software is only half the job. Unimisk is a Tally Star Associate Partner based in Ahmedabad, helping
              businesses choose, configure, extend and maintain Tally and ERP systems so they fit how the business
              actually runs.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3 md:mt-14">
          {pillars.map((p, i) => {
            const hot = i === pillars.length - 1
            return (
              <Reveal key={p.title} delay={i * 100} className="h-full">
                <Card
                  className={cn(
                    "h-full min-h-80 justify-between gap-0 rounded-none rounded-tl-3xl rounded-br-3xl border-0 p-6 ring-0 md:p-7",
                    "[clip-path:polygon(0_0,calc(100%-40px)_0,100%_40px,100%_100%,40px_100%,0_calc(100%-40px))]",
                    hot
                      ? "bg-gradient-to-br from-[#0c2ba5] via-[#2f5fe8] to-[#8db0ff] text-white"
                      : "bg-[#e6edfd] text-foreground",
                  )}
                >
                  <div>
                    <span className={cn("grid size-11 place-items-center rounded-xl", hot ? "bg-white/20 text-white" : "bg-white/70 text-primary")}>
                      <Icon name={p.icon} className="size-5" />
                    </span>
                    <p className={cn("mt-5 text-7xl leading-none font-bold tracking-tight md:text-8xl", hot ? "text-white" : "text-primary")}>
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className={cn("mt-3 text-xl font-semibold", hot ? "text-white" : "text-primary")}>{p.title}</h3>
                  </div>
                  <p className={cn("mt-8 ml-auto max-w-[15rem] text-right text-sm", hot ? "text-white/80" : "text-muted-foreground")}>{p.text}</p>
                </Card>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <Alert className="max-w-xl">
            <AlertTitle>Verify our partner status</AlertTitle>
            <AlertDescription>
              Partner status can be confirmed in the Tally partner directory at{" "}
              <a className="font-medium underline underline-offset-4" href="https://tallysolutions.com/partners/" target="_blank" rel="noopener">
                tallysolutions.com/partners<span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </AlertDescription>
          </Alert>
          <Button mode="link" underline="solid" className="h-10 px-0 text-base" asChild><Link to="/about">
            More about Unimisk <ArrowRight aria-hidden="true" />
          </Link></Button>
        </Reveal>
      </Section>

      <Section id="industries" tone="dark" className="relative overflow-hidden">
        {/* soft blurred light behind the glass */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 -left-24 size-[420px] rounded-full bg-[#1b4fd6]/60 blur-[110px]" />
          <div className="absolute top-1/3 right-[-120px] size-[460px] rounded-full bg-[#3f8cff]/45 blur-[120px]" />
          <div className="absolute -bottom-32 left-1/3 size-[420px] rounded-full bg-[#2fd6c4]/25 blur-[120px]" />
        </div>
        <div className="relative">
          <SectionHead
            dark
            eyebrow="Industries"
            title="Built for how your industry works."
            lead="Every sector has its own processes. We tailor Tally and ERP modules to match them."
          />
          <Reveal>
            <IndustriesTimeline />
          </Reveal>
        </div>
      </Section>

      <Section id="process">
        <SectionHead eyebrow="How we work" title="From first conversation to long-term support." lead="A simple, predictable path, so you always know what comes next." />
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-ink p-6 shadow-[0_30px_80px_-40px_rgba(6,18,77,0.7)] md:p-10">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_0%_45%,rgba(60,80,230,0.45),transparent_70%),radial-gradient(45%_50%_at_100%_100%,rgba(47,214,196,0.14),transparent_70%)]" />
            <div className="relative">
              <ProcessFlow />
            </div>
          </div>
        </Reveal>
      </Section>

      <Section id="contact" tone="muted">
        <SectionHead eyebrow="Contact" title="Let’s talk about your business." lead="Tell us what you are working on. An expert will get back to you with clear next steps." />
        <Reveal>
          <Card className="mx-auto max-w-3xl">
            <CardContent className="pt-2">
              <Tabs defaultValue="quick">
                <TabsList className="h-11 w-full sm:w-fit" aria-label="Contact options">
                  <TabsTrigger value="quick" className="h-9 px-4">Quick contact</TabsTrigger>
                  <TabsTrigger value="offices" className="h-9 px-4">Offices &amp; hours</TabsTrigger>
                </TabsList>
                <TabsContent value="quick" className="pt-6">
                  <p className="mb-5 text-muted-foreground">Pick whichever is easiest. A free consultation carries no obligation.</p>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <Button variant="outline" className="h-auto flex-col items-start gap-1 p-4 text-left" asChild><a href={contact.phone1.href}>
                      <Phone aria-hidden="true" className="size-5 text-teal" />
                      <span className="font-semibold">Call us</span>
                      <span className="text-sm font-normal text-muted-foreground">{contact.phone1.label}</span>
                    </a></Button>
                    <Button variant="outline" className="h-auto flex-col items-start gap-1 p-4 text-left" asChild><a href={contact.whatsapp} target="_blank" rel="noopener">
                      <MessageCircle aria-hidden="true" className="size-5 text-teal" />
                      <span className="font-semibold">WhatsApp</span>
                      <span className="text-sm font-normal text-muted-foreground">Quick response<span className="sr-only"> (opens in a new tab)</span></span>
                    </a></Button>
                    <Button variant="outline" className="h-auto flex-col items-start gap-1 p-4 text-left" asChild><a href={`mailto:${contact.email}`}>
                      <Mail aria-hidden="true" className="size-5 text-teal" />
                      <span className="font-semibold">Email</span>
                      <span className="text-sm font-normal text-muted-foreground break-all">{contact.email}</span>
                    </a></Button>
                  </div>
                  <Button size="lg" className="mt-6 h-12 w-full text-base sm:w-auto" asChild><Link to="/contact#form">
                    <Calendar aria-hidden="true" /> Open the enquiry form
                  </Link></Button>
                </TabsContent>
                <TabsContent value="offices" className="pt-6">
                  <ContactDetails />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </Reveal>
      </Section>
    </>
  )
}
