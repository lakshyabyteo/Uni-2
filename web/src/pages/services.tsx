import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { Section, SectionHead } from "@/components/section"
import { data, enquiryPath } from "@/data/content"
import { usePageTitle } from "@/hooks/use-page-title"

export default function Services() {
  usePageTitle("Tally ERP Services | Implementation, Cloud & Support | Unimisk")
  return (
    <>
      <PageHero
        crumb="Services"
        eyebrow="Our services"
        title={<>Complete ERP outcomes, <span className="text-[#e3eeff] underline decoration-mint/80 decoration-[3px] underline-offset-[10px]">not just software.</span></>}
        lead="We don’t just sell software. We deliver complete ERP outcomes. From evaluation to implementation and beyond, Unimisk supports you at every step of your ERP journey."
      >
        <Button size="lg" shape="circle" className="h-12 bg-white px-6 text-base text-ink hover:bg-white/90" asChild><Link to="/contact#form">
          Book a Free Consultation <ArrowRight aria-hidden="true" />
        </Link></Button>
        <Button size="lg" variant="outline" shape="circle" className="h-12 border-white/30 bg-[#06124d]/75 px-6 text-base text-white backdrop-blur hover:bg-[#06124d] hover:text-white" asChild><Link to="/products">
          See products &amp; add-ons
        </Link></Button>
      </PageHero>

      <Section>
        <SectionHead eyebrow="Core services" title="Everything from first licence to ongoing support." id="core-title" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {data.services.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 100} className="h-full">
              <Card id={s.id} className="h-full scroll-mt-24 transition-shadow target:ring-2 target:ring-teal hover:ring-primary/40">
                <CardHeader>
                  <span className="mb-2 text-sm font-semibold tracking-widest text-teal">{String(i + 1).padStart(2, "0")}</span>
                  <CardTitle className="text-lg font-semibold leading-snug">{s.title}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed">{s.description}</CardDescription>
                </CardHeader>
                <CardFooter className="mt-auto flex-col items-start gap-1 border-t bg-transparent">
                  {s.related.length > 0 ? (
                    <>
                      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Related add-ons</span>
                      <ul className="flex flex-wrap gap-x-3 text-sm">
                        {s.related.map((r) => (
                          <li key={r.slug}>
                            <Button mode="link" underline="solid" className="h-8 px-0 text-sm font-semibold" asChild><Link to={`/products#${r.slug}`}>
                              {r.name}
                            </Link></Button>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <Button mode="link" underline="solid" className="h-9 px-0 font-semibold" asChild><Link to={enquiryPath(s.title)}>
                      Ask about this service <ArrowRight aria-hidden="true" />
                    </Link></Button>
                  )}
                </CardFooter>
              </Card>
            </Reveal>
          ))}
          <Reveal delay={200} className="h-full">
            <Card className="h-full bg-ink text-white ring-0">
              <CardHeader>
                <span className="mb-2 text-sm font-semibold tracking-widest text-mint">START HERE</span>
                <CardTitle className="text-lg font-semibold text-white">Not sure which service you need?</CardTitle>
                <CardDescription className="text-white/70">Let us understand your business needs and recommend the right services for you.</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto">
                <Button className="h-11 bg-mint px-5 text-ink hover:bg-mint/90" asChild><Link to="/contact#form">
                  Book a Free Consultation
                </Link></Button>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </Section>

      <Section id="packages" tone="muted">
        <SectionHead
          eyebrow="Ready to deploy"
          title="Tally ready packages & what Tally can cover"
          lead="Pre-built modules and customizations ready to deploy for specific business needs, and the business functions Tally ERP handles."
        />
        <Tabs defaultValue="packages">
          <TabsList className="h-11 w-full sm:w-fit" aria-label="Packages and coverage">
            <TabsTrigger value="packages" className="h-9 px-4">Ready packages</TabsTrigger>
            <TabsTrigger value="cover" className="h-9 px-4">What Tally can cover</TabsTrigger>
          </TabsList>

          <TabsContent value="packages" className="pt-6">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {data.packages.map((p) => (
                <Card key={p.title} size="sm" className="h-full">
                  <CardHeader>
                    <CardTitle className="text-base font-semibold">{p.title}</CardTitle>
                    <CardDescription>{p.note}</CardDescription>
                  </CardHeader>
                  <CardFooter className="mt-auto border-t-0 bg-transparent pt-0">
                    <Button mode="link" underline="solid" className="h-9 px-0 text-sm font-semibold" asChild><Link to={p.related ? `/products#${p.related.slug}` : enquiryPath(p.title)}>
                      {p.related ? `See ${p.related.name}` : "Enquire"} <ArrowRight aria-hidden="true" />
                    </Link></Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
            <Button mode="link" underline="solid" className="mt-4 h-10 px-0 text-base font-semibold" asChild><Link to="/products">
              Browse all 33 products and add-ons <ArrowRight aria-hidden="true" />
            </Link></Button>
          </TabsContent>

          <TabsContent value="cover" className="pt-6">
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {data.cover.map((c) => (
                <li key={c.title}>
                  <Card size="sm" className="h-full border-l-4 border-l-teal">
                    <CardHeader>
                      <CardTitle className="text-base font-semibold">{c.title}</CardTitle>
                      <CardDescription>{c.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </li>
              ))}
            </ul>
          </TabsContent>
        </Tabs>
      </Section>

    </>
  )
}
