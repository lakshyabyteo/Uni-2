# Unimisk ERP Solutions: website

A dependency-free static website (HTML, CSS, vanilla JS) with a tiny Node server for local preview.

## Run locally

```bash
npm start
```

Then open http://localhost:5173 (set `PORT` to change it). Any static host also works: just serve this folder.

## Pages

| Page | File | What it holds |
| --- | --- | --- |
| Home | `index.html` | Hero, trust, solutions overview, industries, process, contact options |
| About | `about.html` | Who we are, approach, why ERP/Tally, values, vision and mission, team placeholder, clients |
| Products | `products.html` | Tally Prime and Edit Log, all 33 add-ons in 7 categories (search + filter), 3 SaaS platforms, industries, credentials |
| Services | `services.html` | 11 core services, 9 ready packages, what Tally can cover |
| Contact | `contact.html` | Phones, WhatsApp, email, two offices, hours, enquiry form |

Other files: `css/styles.css` (base layout) and `css/theme-v2.css` (the current look: colours, flat cards, buttons; loaded after styles.css), `js/main.js` (menu, scroll reveal,
product filter, contact form), `assets/Logo.png` (Unimisk logo from the live site), `server.js` (local preview only).

The header, footer and quick-action panel are repeated in each HTML file (there is no build step). If you
change one, change it in all five pages.

## Content sources and decisions

- Products, services and contact details were taken from unimisk.com/products, /services and /contact.
  Names, descriptions, feature lists and "best for" labels are kept as published.
- Left out on purpose: the "hours saved per week" figures on each product (unverified performance claims) and
  the "48+ products" headline (the live page lists 33). "Popular" labels were not carried over; only the two
  "New" badges are.
- Phone numbers: +91 80008 45035 (primary, WhatsApp) and +91 81603 25372; Navrangpura landline 079 4005 0150.
  The live site's hidden SEO metadata lists a different number (+91 84692 24469); confirm which is current.
- "Apply" in the header links to the live job/internship form at unimisk.com/apply, and the three SaaS "Learn more"
  links go to their published sites (pesowise.unimisk.com, servicewise.unimisk.com, scorewise.mithilmistry.tech).
- Product "Enquire" links open the contact form with the product name pre-filled (`contact.html?topic=...`).
- No testimonials, customer stories or social links are included because none are verified. The About page's team
  section is a marked placeholder until real team details and photos exist.
- Credentials on the Products page (Tally Star Associate Partner, Certified Tally Expert, Cloud Certified, GST
  Compliance Expert) are as listed on the live Products page and have been confirmed as accurate by Unimisk.

## Contact form

This project has no backend or form service, so **nothing is sent to a server**. On submit, `js/main.js` validates
the fields (Full name, Email, Phone, Company, Message) and opens the visitor's email app with the enquiry filled
in for info@unimisk.com. The page says so. To receive messages directly, replace the `mailto:` handler with a
request to a form endpoint and update the note on `contact.html`.
