import Link from "next/link"
import { Logo } from "./logo"
import { categories } from "@/lib/products"
import { site } from "@/lib/site"

export function SiteFooter() {
  const a = site.address
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Logo tone="light" />
          <p>Oils, flours, spices, Ayurvedic remedies and pooja essentials, packed at our mill in Sullia.</p>
        </div>
        <div className="footer-col">
          <h4>Shop</h4>
          {categories.map((c) => <Link key={c.id} href={`/products?c=${c.id}`}>{c.name}</Link>)}
        </div>
        <div className="footer-col">
          <h4>Visit</h4>
          <address>
            {site.legalName}<br />
            {a.street}, {a.town}<br />
            {a.district}, {a.state} {a.pin}
          </address>
          <a href={site.mapsLink} target="_blank" rel="noreferrer">Get directions</a>
        </div>
        <div className="footer-col">
          <h4>Call or WhatsApp</h4>
          {site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.display}</a>)}
        </div>
      </div>
      <div className="wrap footer-base">
        <p>
          Benefits and uses described on this site come from traditional practice and are shared for general information.
          They are not medical advice — please consult your doctor before using any product to treat a condition.
        </p>
        <p className="footer-legal">© {new Date().getFullYear()} {site.legalName}. {site.tagline}.</p>
      </div>
    </footer>
  )
}
