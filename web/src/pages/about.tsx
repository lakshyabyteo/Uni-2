import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { User } from "lucide-react"
import { BenefitsTimeline } from "@/components/benefits-timeline"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { Section, SectionHead } from "@/components/section"
import { ValuesFlow } from "@/components/values-flow"
import {
  HOURS, PROMISE, aboutApproach, aboutWho, clients, mission, vision,
} from "@/data/content"
import { usePageTitle } from "@/hooks/use-page-title"

export default function About() {
  usePageTitle("About Us | Unimisk ERP Solutions - Tally Star Associate Partner")
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="About Unimisk"
        title={<>Tally and ERP, set up to <span className="text-[#e3eeff] underline decoration-mint/80 decoration-[3px] underline-offset-[10px]">fit your business.</span></>}
        lead="Unimisk ERP Solutions provides Tally Prime software products and services to help businesses run their operations smoothly."
      />

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <Badge variant="secondary" className="mb-4 h-6 px-2.5 uppercase tracking-wider">Who we are</Badge>
            <h2 id="who-title" className="text-3xl font-bold md:text-4xl">
              Consulting, implementation and customization, done carefully.
            </h2>
            <div className="mt-6 space-y-4 text-lg text-muted-foreground">
              {aboutWho.map((p, i) => (
                <p key={i} className={i === 0 ? "text-xl text-foreground" : undefined}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Card className="bg-ink text-white ring-0 lg:sticky lg:top-24">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-white">At a glance</CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="space-y-4">
                  {[
                    ["Based in", "Ahmedabad, Gujarat, India"],
                    ["Partner status", "Tally Star Associate Partner"],
                    ["What we do", "Tally Prime software, consulting, implementation, customization, cloud, integrations, training and support"],
                    ["Office hours", `${HOURS}`],
                  ].map(([k, v], i, arr) => (
                    <div key={k}>
                      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-mint">{k}</dt>
                      <dd className="mt-1 text-white/90">{v}</dd>
                      {i < arr.length - 1 && <Separator className="mt-4 bg-white/15" />}
                    </div>
                  ))}
                </dl>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </Section>

      <Section tone="dark" className="relative overflow-hidden bg-[linear-gradient(180deg,#071458_0%,#0c2a96_55%,#1747b8_100%)]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_50%_100%,rgba(91,155,255,0.45),transparent_70%),radial-gradient(40%_50%_at_0%_0%,rgba(47,214,196,0.14),transparent_70%)]" />
        <div className="relative">
          <SectionHead dark eyebrow="Our approach" title="We start by understanding you." lead="We don’t just deploy software; we make sure it works for the people using it every day." />
          <ol className="mt-4 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {aboutApproach.map((a, i) => (
              <li key={a.title}>
                <Reveal delay={i * 100} className="h-full">
                  <p aria-hidden="true" className="bg-gradient-to-b from-white via-[#c3d5fb] to-[#6f95e6] bg-clip-text text-8xl leading-none font-bold text-transparent md:text-9xl">
                    {i + 1}
                  </p>
                  <span aria-hidden="true" className="mt-1 block h-px w-full bg-gradient-to-r from-transparent via-[#9fc0ff] to-transparent shadow-[0_0_18px_4px_rgba(110,160,255,0.65)]" />
                  <h3 className="mt-6 text-lg font-semibold text-white">
                    <span className="sr-only">Step {i + 1}: </span>
                    {a.title}
                  </h3>
                  <span aria-hidden="true" className="mt-2 block h-0.5 w-12 rounded-full bg-gradient-to-r from-white/80 to-white/10" />
                  <p className="mt-3 text-sm text-white/75">{a.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section>
        <SectionHead
          eyebrow="Why ERP, why Tally"
          title="One connected system instead of scattered tools."
          lead="ERP software brings the departments and functions of a business into a single system, while still serving what each department needs. Done well, it helps your business run efficiently with less waste."
        />
        <BenefitsTimeline />
      </Section>

      <section aria-labelledby="promise-title" className="bg-primary py-20 text-center text-primary-foreground md:py-28">
        <Reveal className="mx-auto max-w-4xl px-4">
          <Badge className="mb-6 h-6 bg-white/15 px-2.5 uppercase tracking-wider text-mint">Our promise</Badge>
          <blockquote id="promise-title" className="text-3xl leading-tight font-bold md:text-5xl">
            Promise what we deliver. Deliver what we promise.{" "}
            <span className="text-mint">That&rsquo;s certainty.</span>
          </blockquote>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/75">
            It is how we work with every client: say clearly what we will do, then do it.
          </p>
          <span className="sr-only">{PROMISE}</span>
        </Reveal>
      </section>

      <Section>
        <SectionHead eyebrow="What you can expect" title="The values behind the work." />
        <ValuesFlow />
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {[["Our vision", vision], ["Our mission", mission]].map(([t, p], i) => (
            <Reveal key={t} delay={i * 100} className="h-full">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold">{t}</CardTitle>
                  <CardDescription className="text-base">{p}</CardDescription>
                </CardHeader>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHead eyebrow="The team" title="The people behind the work." lead="Our responsive, skilled team is what clients deal with every day. Team profiles will appear here." />
        {/* TODO (Unimisk): replace these placeholders with real team members (photo, name, role),
            and only publish names or photos with each person's consent. */}
        <div className="grid gap-4 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <Reveal key={i} delay={i * 100}>
              <Card className="border-2 border-dashed bg-transparent text-center ring-0">
                <CardHeader className="items-center">
                  <Avatar className="mb-2 size-20">
                    <AvatarFallback><User className="size-8" aria-hidden="true" /></AvatarFallback>
                  </Avatar>
                  <CardTitle className="text-base font-semibold text-muted-foreground">[Team member name]</CardTitle>
                  <CardDescription>[Role] · Photo to be added</CardDescription>
                </CardHeader>
              </Card>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-sm text-muted-foreground">Placeholder: real team details and photos have not been supplied yet.</p>
      </Section>

      <Section>
        <SectionHead eyebrow="Our clients" title="Businesses that trust Unimisk with their ERP." lead="We work with businesses across many industries. Some of them are listed below." />
        <Reveal>
          <ul className="flex flex-wrap gap-2">
            {clients.map((c) => (
              <li key={c}>
                <Badge variant="outline" className="h-9 px-4 text-sm font-medium">{c}</Badge>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

    </>
  )
}
