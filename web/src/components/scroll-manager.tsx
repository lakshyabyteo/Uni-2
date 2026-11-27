import { useEffect } from "react"
import { useLocation } from "react-router-dom"

/** Scroll to the top on page change, or to the element named in the URL hash (deep links like /products#excel-import). */
export function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" })
      return
    }
    const id = decodeURIComponent(hash.slice(1))
    let tries = 0
    const timer = window.setInterval(() => {
      const el = document.getElementById(id)
      tries += 1
      if (el || tries > 20) {
        window.clearInterval(timer)
        el?.scrollIntoView({ block: "start", behavior: "instant" })
      }
    }, 50)
    return () => window.clearInterval(timer)
  }, [pathname, hash])

  return null
}
