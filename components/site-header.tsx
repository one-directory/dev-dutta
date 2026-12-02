"use client"

import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"
import { Suspense, useEffect, useState } from "react"
import { ChevronDown, Menu, X } from "lucide-react"
import { Logo } from "./logo"
import { WhatsAppIcon } from "./icons"
import { categories } from "@/lib/products"
import { shelfHref } from "@/lib/shelves"
import { site, waLink } from "@/lib/site"

const main = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/shelves", label: "Shelves" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

function HeaderInner() {
  const pathname = usePathname()
  const params = useSearchParams()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const overlay = pathname === "/" || pathname === "/about"

  useEffect(() => setOpen(false), [pathname, params])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener("scroll", on, { passive: true })
    return () => window.removeEventListener("scroll", on)
  }, [])
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open)
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", esc)
    return () => window.removeEventListener("keydown", esc)
  }, [open])

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`))
  const solid = !overlay || scrolled || open

  return (
    <header className={`hdr ${solid ? "hdr-solid" : "hdr-over"} ${open ? "hdr-open" : ""}`}>
      <div className="hdr-bar wrap">
        <Logo tone={solid ? "dark" : "light"} />
        <nav className="hdr-nav" aria-label="Main">
          {main.map((n) => {
            const link = (
              <Link key={n.href} href={n.href} className={active(n.href) ? "hdr-link is-active" : "hdr-link"} aria-current={pathname === n.href ? "page" : undefined}>
                {n.label}{n.href === "/shelves" && <ChevronDown size={14} aria-hidden="true" />}
              </Link>
            )
            if (n.href !== "/shelves") return link
            return (
              <div className="hdr-cats" key={n.href}>
                {link}
                <div className="hdr-cats-menu">
                  {categories.map((c) => (
                    <Link key={c.id} href={shelfHref(c.id)}>
                      <span>{c.name}</span>
                      <small>{c.short}</small>
                    </Link>
                  ))}
                </div>
              </div>
            )
          })}
        </nav>
        <div className="hdr-act">
          <a className="hdr-tel" href={`tel:${site.phones[0].tel}`}>{site.phones[0].display}</a>
          <a className="btn btn-wa btn-sm" href={waLink("Hello Devadatta, I would like to know more about your products.")} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} /> <span>Enquire</span>
          </a>
          <button className="hdr-burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="mnav" hidden={!open}>
        <div className="wrap">
          <nav aria-label="Mobile">
            {main.map((n) => <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</Link>)}
          </nav>
          <p className="mnav-label">Shop by shelf</p>
          <div className="mnav-cats">
            {categories.map((c) => <Link key={c.id} href={shelfHref(c.id)} onClick={() => setOpen(false)}>{c.name}</Link>)}
          </div>
          <div className="mnav-act">
            <a className="btn btn-wa btn-lg" href={waLink("Hello Devadatta, I would like to know more about your products.")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> WhatsApp us</a>
            <a className="btn btn-line btn-lg" href={`tel:${site.phones[0].tel}`}>Call {site.phones[0].display}</a>
          </div>
        </div>
      </div>
    </header>
  )
}

export function SiteHeader() {
  return (
    <Suspense fallback={<header className="hdr hdr-solid"><div className="hdr-bar wrap"><Logo /></div></header>}>
      <HeaderInner />
    </Suspense>
  )
}
