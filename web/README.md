# Unimisk ERP Solutions: website (React + Tailwind + shadcn/ui)

The same Unimisk content as the static site, rebuilt with **shadcn/ui** components.

## Run

```bash
cd web
npm install
npm run dev        # http://localhost:5174
npm run build      # production build in web/dist
```

## Stack

- Vite + React + TypeScript, `react-router-dom` for the five pages
- Tailwind CSS v4 with the shadcn theme (CSS variables in `src/index.css`, mapped to Unimisk navy and teal)
- shadcn/ui components in `src/components/ui/` (Button, Card, Badge, NavigationMenu, Sheet, Tabs, Input, Textarea,
  Label, Tooltip, Separator, Avatar, Accordion, Alert, Breadcrumb, ToggleGroup, Sonner, and more)
- Animations come from shadcn's `tw-animate-css` utilities (`animate-in`, `fade-in-0`, `slide-in-from-bottom-*`),
  switched off for visitors who prefer reduced motion
- Icons: lucide-react

## Button

`src/components/ui/button.tsx` is the custom Button (Radix `Slot`, class-variance-authority). Variants: `primary` (default),
`secondary`, `outline`, `ghost`, `mono`, `destructive`, `dashed`, `dim`. Sizes: `sm`, `md` (default), `lg`. Modes: `default`,
`icon`, `link`, `input`. To make a link look like a button use `asChild`:

```tsx
<Button size="lg" asChild><Link to="/contact#form">Book a Consultation</Link></Button>
<Button mode="link" underline="solid" asChild><a href="tel:+918000845035">Call us</a></Button>
<Button mode="icon" variant="outline" aria-label="Menu"><Menu /></Button>
```

## Where things are

| Path | What |
| --- | --- |
| `src/pages/` | home, about, products, services, contact |
| `src/components/layout/` | header, footer, quick-action bar |
| `src/data/content.json` | all products, services, packages and contact details (from unimisk.com) |
| `src/data/content.ts` | typed access to that data, plus the home and about copy |
| `public/Logo.png` | Unimisk logo |

## Font

The font stack is Colasta first, then Plus Jakarta Sans (unchanged from the static site). Colasta is a commercial
font: put your licensed files in `public/fonts/` named `Colasta-Regular.woff2` and `Colasta-Bold.woff2`
(`.otf` / `.ttf` also work). Until then the site shows Plus Jakarta Sans, and the dev server logs harmless
font-decode warnings.

## Contact form

There is no backend or form service, so nothing is sent to a server. On submit the form validates the fields,
then opens the visitor's email app with the enquiry prefilled for info@unimisk.com, and says so on the page.
To receive enquiries directly, replace the mailto step in `src/pages/contact.tsx` with a request to a form endpoint.
