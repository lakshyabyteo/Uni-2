import { useEffect, useMemo, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { ArrowRight, ArrowUpRight, Check, Search } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { Section, SectionHead } from "@/components/section"
import { data, enquiryPath, type Product } from "@/data/content"
import { usePageTitle } from "@/hooks/use-page-title"

const catName = Object.fromEntries(data.categories.map((c) => [c.key, c.name]))

function ProductCard({ p }: { p: Product }) {
  return (
    <Reveal className="h-full">
      <Card id={p.slug} className="h-full scroll-mt-40 transition-shadow target:ring-2 target:ring-teal hover:ring-primary/40">
        <CardHeader>
          <div className="mb-1 flex items-center justify-between gap-2">
            <Badge variant="secondary" className="h-5 px-2 text-[0.68rem] uppercase tracking-wider">{catName[p.category]}</Badge>
            {p.isNew && <Badge className="h-5 bg-teal px-2 text-[0.68rem] uppercase tracking-wider text-white">New</Badge>}
          </div>
          <CardTitle className="text-lg font-semibold leading-snug">{p.name}</CardTitle>
          <CardDescription className="text-sm leading-relaxed">{p.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <ul aria-label="Key features" className="space-y-1.5 text-sm">
            {p.features.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-teal" />
                {f}
              </li>
            ))}
          </ul>
        </CardContent>
        <CardFooter className="mt-auto flex-wrap justify-between gap-x-3 gap-y-1 border-t bg-transparent text-sm">
          <span className="text-muted-foreground">
            Best for: <b className="font-semibold text-foreground">{p.bestFor}</b>
          </span>
          <Button mode="link" underline="solid" className="h-9 px-0 font-semibold" asChild><Link to={enquiryPath(p.name)}>
            Enquire <ArrowRight aria-hidden="true" />
            <span className="sr-only"> about {p.name}</span>
          </Link></Button>
        </CardFooter>
      </Card>
    </Reveal>
  )
}

export default function Products() {
  usePageTitle("Tally Prime Products & Solutions | Unimisk ERP Solutions")
  const [query, setQuery] = useState("")
  const [cat, setCat] = useState("all")
  const { hash } = useLocation()

  // A link to a specific add-on (e.g. /products#excel-import) must not be hidden by an active filter.
  useEffect(() => {
    const id = decodeURIComponent(hash.slice(1))
    if (data.products.some((p) => p.slug === id)) {
      setCat("all")
      setQuery("")
    }
  }, [hash])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return data.products.filter((p) => {
      if (cat !== "all" && p.category !== cat) return false
      if (!q) return true
      return [p.name, catName[p.category], p.description, p.bestFor, ...p.features].join(" ").toLowerCase().includes(q)
    })
  }, [query, cat])

  return (
    <>
      <PageHero
        crumb="Products"
        eyebrow="Products & solutions"
        title={<>Add-ons that turn Tally into a <span className="text-[#e3eeff] underline decoration-mint/80 decoration-[3px] underline-offset-[10px]">fuller ERP.</span></>}
        lead="Unimisk builds and deploys Tally Prime add-ons, modules and integrations, plus its own SaaS platforms, so Tally can handle more of how your business really runs."
      >
        <Button size="lg" shape="circle" className="h-12 bg-white px-6 text-base text-ink hover:bg-white/90" asChild><a href="#addons">
          Browse add-ons <ArrowRight aria-hidden="true" />
        </a></Button>
        <Button size="lg" variant="outline" shape="circle" className="h-12 border-white/30 bg-[#06124d]/75 px-6 text-base text-white backdrop-blur hover:bg-[#06124d] hover:text-white" asChild><Link to="/contact#form">
          Discuss your requirements
        </Link></Button>
      </PageHero>

      <Section className="pb-0 md:pb-0">
        <Reveal>
          <Card className="overflow-hidden bg-ink text-white ring-0">
            <div className="grid gap-8 p-6 md:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-14">
              <div>
                <Badge className="mb-4 h-6 bg-white/10 px-2.5 uppercase tracking-wider text-mint">Core product</Badge>
                <h2 className="text-3xl font-bold md:text-4xl">Tally Prime &amp; Edit Log</h2>
                <p className="mt-4 text-lg text-white/75">
                  We deploy and optimize Tally Prime and Tally Prime Edit Log to ensure accurate books, transparent audit
                  trails, and seamless day-to-day operations. Get the latest Tally Prime with lifetime support.
                </p>
                <Button size="lg" className="mt-6 h-12 bg-mint px-6 text-base text-ink hover:bg-mint/90" asChild><Link to="/contact?topic=Tally+Prime#form">
                  Get Tally Prime <ArrowRight aria-hidden="true" />
                </Link></Button>
              </div>
              <div>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em]">Trusted technology partners</h3>
                <ul className="flex flex-wrap gap-2">
                  {data.partners.map((x) => (
                    <li key={x}><Badge variant="outline" className="h-8 border-white/25 px-3 text-sm text-white">{x}</Badge></li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-white/70">We integrate with leading platforms and technologies to deliver comprehensive ERP solutions.</p>
              </div>
            </div>
          </Card>
        </Reveal>
      </Section>

      <section id="addons" aria-labelledby="addons-title" className="scroll-mt-20 pt-16 md:pt-24">
        <div className="mx-auto w-full max-w-6xl px-4">
          <SectionHead eyebrow="Tally add-ons" title="All products & add-ons (33)" lead="Browse by category or search by name. Each add-on can be tailored to your business." id="addons-title" />
        </div>

        <div className="z-30 border-y bg-background/95 py-3 backdrop-blur md:sticky md:top-16">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 lg:flex-row lg:items-center">
            <div className="relative w-full lg:max-w-xs">
              <Label htmlFor="product-search" className="sr-only">Search add-ons</Label>
              <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="product-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search add-ons, e.g. GST, barcode, Excel"
                autoComplete="off"
                className="h-11 rounded-full pl-9"
              />
            </div>
            <div className="-mx-1 overflow-x-auto px-1 pb-1 [scrollbar-width:thin]">
              <ToggleGroup
                aria-label="Filter by category"
                value={[cat]}
                onValueChange={(v) => setCat(v[0] ?? "all")}
                spacing={2}
                className="w-max"
              >
                {[{ key: "all", name: "All", count: data.products.length }, ...data.categories.map((c) => ({ key: c.key, name: c.name, count: data.products.filter((p) => p.category === c.key).length }))].map((c) => (
                  <ToggleGroupItem
                    key={c.key}
                    value={c.key}
                    variant="outline"
                    className="h-11 rounded-full px-4 aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground data-pressed:border-primary data-pressed:bg-primary data-pressed:text-primary-foreground"
                  >
                    {c.name}
                    <span className="ml-1 text-xs opacity-70">({c.count})</span>
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
          </div>
          <p role="status" aria-live="polite" className="mx-auto mt-2 w-full max-w-6xl px-4 text-sm text-muted-foreground">
            Showing {filtered.length} of {data.products.length} add-ons
          </p>
        </div>

        <div className="mx-auto w-full max-w-6xl space-y-14 px-4 pt-10 pb-16 md:pb-24">
          {data.categories.map((c) => {
            const items = filtered.filter((p) => p.category === c.key)
            if (!items.length) return null
            return (
              <section key={c.key} id={`cat-${c.key}`} aria-labelledby={`h-${c.key}`} className="scroll-mt-40">
                <div className="mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b pb-3">
                  <h3 id={`h-${c.key}`} className="text-2xl font-bold">{c.name}</h3>
                  <Badge variant="secondary" className="h-5 px-2 text-[0.68rem] uppercase tracking-wider">{items.length} add-ons</Badge>
                  <p className="basis-full text-muted-foreground sm:basis-auto sm:flex-1">{c.blurb}</p>
                </div>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((p) => <ProductCard key={p.slug} p={p} />)}
                </div>
              </section>
            )
          })}
          {filtered.length === 0 && (
            <Card className="border-2 border-dashed bg-transparent text-center ring-0">
              <CardContent className="py-10 text-muted-foreground">
                No add-ons match your search. Try a different word, or{" "}
                <Link className="font-medium text-foreground underline underline-offset-4" to="/contact#form">tell us what you need</Link>. We can often build it.
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      <Section id="saas" tone="muted">
        <SectionHead
          eyebrow="Beyond Tally"
          title="Our digital SaaS solutions"
          lead="In addition to Tally-based ERP extensions, Unimisk develops its own SaaS platforms that enhance financial control, operations management, and performance intelligence."
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {data.saas.map((s, i) => (
            <Reveal key={s.name} delay={i * 100} className="h-full">
              <Card className="h-full border-t-4 border-t-primary">
                <CardHeader>
                  <Badge variant="secondary" className="mb-2 h-5 w-fit px-2 text-[0.68rem] uppercase tracking-wider">SaaS platform</Badge>
                  <CardTitle className="text-2xl font-bold">{s.name}</CardTitle>
                  <p className="text-sm font-semibold text-teal">{s.tagline}</p>
                  <CardDescription className="pt-1 text-sm leading-relaxed">{s.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul aria-label={`Key features of ${s.name}`} className="space-y-1.5 text-sm">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-2"><Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-teal" />{f}</li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="mt-auto flex-col items-start gap-1 border-t bg-transparent text-sm">
                  <span className="text-muted-foreground">Best for: <b className="font-semibold text-foreground">{s.bestFor}</b></span>
                  <Button mode="link" underline="solid" className="h-9 px-0 font-semibold" asChild><a href={s.url} target="_blank" rel="noopener">
                    Learn more about {s.name} <ArrowUpRight aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a></Button>
                </CardFooter>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="Industry-focused ERP extensions" title="Tailored to your industry." lead="We tailor Tally ERP to match your industry requirements with specialized modules and customizations." />
        <Reveal>
          <ul className="flex flex-wrap gap-2">
            {data.productIndustries.map((x) => (
              <li key={x}><Badge variant="outline" className="h-9 px-4 text-sm font-medium">{x}</Badge></li>
            ))}
          </ul>
        </Reveal>
        <Reveal>
          <h3 className="mt-12 text-2xl font-bold">Certifications &amp; achievements</h3>
          <p className="mt-1 text-muted-foreground">Recognized expertise and trusted partnerships.</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {data.credentials.map((x) => (
              <li key={x}><Badge variant="secondary" className="h-9 px-4 text-sm font-medium">{x}</Badge></li>
            ))}
          </ul>
        </Reveal>
      </Section>
    </>
  )
}
