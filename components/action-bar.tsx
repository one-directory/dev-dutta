"use client"

import { usePathname } from "next/navigation"
import { Phone } from "lucide-react"
import { WhatsAppIcon } from "./icons"
import { site, waLink } from "@/lib/site"

/** Thumb-reach Call / WhatsApp bar on phones. Product pages render their own, product-specific version. */
export function ActionBar({ message, label }: { message?: string; label?: string }) {
  const pathname = usePathname()
  if (!message && /^\/products\/[^/]+/.test(pathname)) return null
  return (
    <div className="abar" role="region" aria-label="Contact the shop">
      <a className="abar-call" href={`tel:${site.phones[0].tel}`}><Phone size={19} /> Call</a>
      <a className="abar-wa" href={waLink(message ?? "Hello Devadatta, I would like to know more about your products.")} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon size={20} /> {label ?? "WhatsApp the shop"}
      </a>
    </div>
  )
}
