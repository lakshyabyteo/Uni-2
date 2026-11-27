import { Suspense, lazy } from "react"
import { Route, Routes } from "react-router-dom"
import { QuickActions } from "@/components/layout/quick-actions"
import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { ScrollManager } from "@/components/scroll-manager"
const About = lazy(() => import("@/pages/about"))
const Contact = lazy(() => import("@/pages/contact"))
const Home = lazy(() => import("@/pages/home"))
const Products = lazy(() => import("@/pages/products"))
const Services = lazy(() => import("@/pages/services"))

export default function App() {
  return (
    <div className="flex min-h-svh flex-col pb-16 lg:pb-0">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <ScrollManager />
      <SiteHeader />
      <main id="main" className="flex-1">
        <Suspense fallback={<div className="min-h-[60svh]" aria-busy="true" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
        </Suspense>
      </main>
      <SiteFooter />
      <QuickActions />
    </div>
  )
}
