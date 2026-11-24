"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { Logo } from "./logo"
import { site, waLink } from "@/lib/site"

const nav = [
  { href: "/products", label: "All products" },
  { href: "/products?c=oils", label: "Oils" },
  { href: "/products?c=pooja", label: "Pooja" },
  { href: "/#about", label: "About the mill" },
  { href: "/#visit", label: "Visit us" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [open])

  return (
    <header className={`header ${open ? "is-open" : ""}`}>
      <div className="header-inner">
        <Logo />
        <nav className="header-nav" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</Link>
          ))}
          <div className="nav-contact">
            <a className="btn btn-ink" href={waLink("Hello Devadatta, I'd like to know more about your products.")} target="_blank" rel="noreferrer">WhatsApp us</a>
            <a className="btn btn-line" href={`tel:${site.phones[0].tel}`}>Call {site.phones[0].display}</a>
          </div>
        </nav>
        <div className="header-actions">
          <a className="header-phone" href={`tel:${site.phones[0].tel}`}>{site.phones[0].display}</a>
          <a className="btn btn-ink btn-sm" href={waLink("Hello Devadatta, I'd like to know more about your products.")} target="_blank" rel="noreferrer">
            WhatsApp us
          </a>
          <button className="header-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  )
}
