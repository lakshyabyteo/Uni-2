// All site content. products/services/contact come from the verified live-site export (content.json);
// the rest is the copy written for this site. Nothing here is invented: no customers, awards or statistics.
import raw from "./content.json"

export type Category = { key: string; name: string; blurb: string }
export type Product = {
  slug: string
  name: string
  category: string
  isNew: boolean
  description: string
  features: string[]
  bestFor: string
}
export type Saas = { name: string; tagline: string; description: string; features: string[]; bestFor: string; url: string }
export type Related = { name: string; slug: string }
export type Service = { id: string; title: string; description: string; related: Related[] }
export type Pkg = { title: string; note: string; related: Related | null }
export type Office = { name: string; address: string; phone: { label: string; href: string } | null }

export const data = raw as unknown as {
  categories: Category[]
  products: Product[]
  saas: Saas[]
  partners: string[]
  productIndustries: string[]
  credentials: string[]
  services: Service[]
  packages: Pkg[]
  cover: { title: string; description: string }[]
  contact: {
    phone1: { label: string; href: string }
    phone2: { label: string; href: string }
    whatsapp: string
    email: string
    landline: { label: string; href: string }
    offices: Office[]
  }
}

export const contact = data.contact
export const PROMISE = "Promise what we deliver. Deliver what we promise. That’s certainty."
export const HOURS = "Monday to Saturday, 10:00 AM to 7:00 PM"

export const APPLY_URL = "https://unimisk.com/apply"

export const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/products", label: "Products" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
]

export const mapUrl = (address: string) =>
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address)

export const enquiryPath = (topic: string) => `/contact?topic=${encodeURIComponent(topic)}#form`

// ---- Home
export const solutions = [
  { icon: "Package", title: "Tally Prime licences & implementation", text: "Licensing, setup and data migration, configured for your business from day one.", to: "/services#sales" },
  { icon: "Code2", title: "Customization & TDL development", text: "Custom screens, fields, vouchers and reports that match the way your team works.", to: "/services#customization" },
  { icon: "Cloud", title: "Tally on Cloud", text: "Cloud infrastructure so your team can reach Tally from any location, with managed hosting.", to: "/services#cloud" },
  { icon: "RefreshCw", title: "Synchronization & integrations", text: "Connect Tally with your other systems so data moves once and stays consistent.", to: "/services#integration" },
  { icon: "FileCheck2", title: "GST & GSTR-2B reconciliation", text: "Match purchase records against GSTR-2B and spot differences early.", to: "/products#gstr-2b-reconciliation" },
  { icon: "Database", title: "Document management & backups", text: "Keep documents linked to entries, with automatic backups running in the background.", to: "/products#cat-doc" },
  { icon: "LayoutGrid", title: "Business modules", text: "MRP, indent, payroll, quality control, barcode and other modules for day-to-day operations.", to: "/products#cat-inv" },
  { icon: "BarChart3", title: "BI reports & dashboards", text: "Management reports and dashboards that turn your Tally data into clear answers.", to: "/services#bi" },
  { icon: "LifeBuoy", title: "Training, support & AMC", text: "Team training, responsive support, annual maintenance and ERP consultation.", to: "/services#training-support-amc" },
]

export const industries = [
  { name: "Food & packaging", text: "Production planning, material indents and cost control." },
  { name: "Electronics", text: "Item tracking, barcode workflows and inventory accuracy." },
  { name: "Pharmaceuticals", text: "Quality-control steps and compliance-ready records." },
  { name: "Textiles", text: "Stock, orders and billing across varied product lines." },
  { name: "Healthcare", text: "Accounting, payroll and documentation in one place." },
  { name: "Education", text: "Fees, payroll and institutional accounts, organised." },
  { name: "Chemicals", text: "Material handling, quality checks and traceable records." },
  { name: "Manufacturing", text: "MRP, indent and shop-floor reporting that ties to your books." },
]

export const process = [
  { title: "Consult", text: "We learn how your business runs and where Tally or ERP can help most." },
  { title: "Plan & set up", text: "Licences, configuration and data migration, agreed before work begins." },
  { title: "Customize & integrate", text: "TDL customization, modules, cloud and integrations tailored to your needs." },
  { title: "Train & go live", text: "Hands-on training for your team and a supported launch." },
  { title: "Support & grow", text: "Ongoing support and AMC, plus reports and modules as your needs change." },
]

export const pillars = [
  { icon: "Check", title: "Clear commitments", text: "We say what we will deliver, and then we deliver it. That is what we mean by certainty." },
  { icon: "Code2", title: "Built around your process", text: "Customization and TDL development so Tally follows your workflow, not the other way around." },
  { icon: "LifeBuoy", title: "Support that continues", text: "Training, support and AMC keep your team confident long after implementation." },
]

// ---- About (wording adapted from unimisk.com/about)
export const aboutWho = [
  "Unimisk is known for high-quality consulting, implementation and customization services. Our team is skilled, and it is responsive to the businesses we work with.",
  "As a Tally Star Associate Partner of Tally Solutions, we bring technical expertise and practical business understanding to every implementation. We make solutions only after learning your business inside and out, and that is what sets us apart.",
  "Our aim is to offer business solutions at good value, so businesses can be more efficient and productive. Every Tally user should be able to expect proper implementation and customization that matches their needs.",
]

export const aboutApproach = [
  { title: "Understand", text: "We learn how your business runs, your processes, your team and what you need from Tally or ERP." },
  { title: "Implement", text: "We set up Tally Prime properly, so the foundation fits your business from the start." },
  { title: "Customize", text: "We adapt Tally to your way of working, with TDL development, modules, integrations and reports." },
  { title: "Support", text: "We stay available through training, support and AMC, so you have help when you need it." },
]

export const erpBenefits = [
  { title: "Lower running costs", text: "Reduce operational costs and remove repeated work." },
  { title: "Better collaboration", text: "Clearer communication between departments and teams." },
  { title: "Clearer analytics", text: "Current data to support better decisions." },
  { title: "Higher productivity", text: "Automate routine tasks and streamline workflows." },
  { title: "Simpler compliance", text: "Easier risk management and regulatory compliance." },
  { title: "Inventory visibility", text: "Clear, current view of stock and its movement." },
  { title: "Production planning", text: "Better allocation of resources and scheduling." },
  { title: "Happier customers", text: "Faster service and a better customer experience." },
]

export const tallyStrengths = [
  { title: "Simplicity", text: "Getting started takes two steps, installation and licence activation. No complex setup is needed." },
  { title: "Flexibility", text: "You don’t need to change how you work. Tally fits your ways of working and adapts as the business changes." },
  { title: "Speed", text: "Reports such as balance sheet, profit & loss, inventory and cash flow are a click away, and changes show up across reports." },
]

export const values = [
  { title: "Customers first", text: "We don’t just deploy software. We make sure it works for you." },
  { title: "Support when needed", text: "When you need help, our team is there, because delayed support costs real money." },
  { title: "Experienced team", text: "People who can advise, troubleshoot and keep improving your system over time." },
  { title: "Good value", text: "Solutions that are budget-conscious and ready for the future." },
]

export const vision =
  "To provide tools and Tally services that let our customers run their business operations powerfully, saving them time and money, so they can create new opportunities and serve their own customers with excellence."
export const mission =
  "To develop and design world-class Tally services that save time and money, consistently reduce costs and simplify operations for businesses across industries."

// Client names as listed on unimisk.com/about (confirmed by Unimisk for public listing)
export const clients = [
  "ShivShakti Engineers", "Ahims Industries LMT", "Elsamax", "Stone Tack", "Vaibhav Laxmi Spinning Mills Ltd",
  "Vaibhavlaxmi Spintex LLP", "Vaibhavlaxmi Industries", "Suvijay Industries Pvt. Ltd", "Airn", "Resonant", "Guardian",
  "ITM", "DKR", "Mirash Industries Pvt. Ltd", "Kalpana Electronics", "Action Edge", "Unleaded", "Forlife", "Blurbpoint",
  "Econ Machinery", "Pirimid",
]

