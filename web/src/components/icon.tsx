import {
  ArrowRight, ArrowUpRight, BarChart3, Calendar, Check, Clock, Cloud, Code2, Database, FileCheck2,
  LayoutGrid, LifeBuoy, Mail, MapPin, MessageCircle, Package, Phone, RefreshCw, Search, ArrowUp, User,
  type LucideProps,
} from "lucide-react"
import type { ComponentType } from "react"

const icons = {
  ArrowRight, ArrowUpRight, BarChart3, Calendar, Check, Clock, Cloud, Code2, Database, FileCheck2,
  LayoutGrid, LifeBuoy, Mail, MapPin, MessageCircle, Package, Phone, RefreshCw, Search, ArrowUp, User,
} satisfies Record<string, ComponentType<LucideProps>>

export type IconName = keyof typeof icons

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = icons[name as IconName] ?? Check
  return <Cmp aria-hidden="true" {...props} />
}
