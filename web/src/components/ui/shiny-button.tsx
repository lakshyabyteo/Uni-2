import type { ButtonHTMLAttributes, ReactNode } from "react"
import "./shiny-button.css"
import { cn } from "@/lib/utils"

interface ShinyButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
}

export function ShinyButton({ children, className, type = "button", ...props }: ShinyButtonProps) {
  return (
    <button type={type} className={cn("shiny-cta", className)} {...props}>
      <span>{children}</span>
    </button>
  )
}
