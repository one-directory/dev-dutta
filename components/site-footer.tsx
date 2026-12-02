import Link from "next/link"
import { Logo } from "./logo"
import { Ornament } from "./icons"
import { categories, products } from "@/lib/products"
import { shelfHref } from "@/lib/shelves"
import { site, waLink } from "@/lib/site"

export function SiteFooter() {
  const a = site.address
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-top">
          <div className="ftr-brand">
            <Logo tone="light" />
            <p className="ftr-say">Faith in what tradition has always known. Fact in what goes into the pack.</p>
            <Ornament className="ftr-orn" />
          </div>
          <div className="ftr-col">
            <h2>Shelves</h2>
            {categories.map((c) => (
              <Link key={c.id} href={shelfHref(c.id)}>{c.name} <span>{products.filter((p) => p.category === c.id).length}</span></Link>
            ))}
          </div>
          <div className="ftr-col">
            <h2>Explore</h2>
            <Link href="/">Home</Link>
            <Link href="/products">All products</Link>
            <Link href="/shelves">Shop by shelf</Link>
            <Link href="/about">About the mill</Link>
            <Link href="/contact#order">How to order</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div className="ftr-col">
            <h2>Shop</h2>
            <address>
              {site.legalName}<br />
              {a.street}, {a.town}<br />
              {a.district}, {a.state} {a.pin}
            </address>
            {site.hours && <p>{site.hours}</p>}
            {site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.display}</a>)}
            <a href={waLink("Hello Devadatta, I have a question.")} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href={site.mapsLink} target="_blank" rel="noopener noreferrer">Get directions</a>
          </div>
        </div>
        <div className="ftr-base">
          <p>
            Benefits and uses on this site come from traditional practice and the product labels, and are shared for general information.
            They are not medical advice. Please speak to your doctor before using any product to treat a condition.
          </p>
          <p>© {new Date().getFullYear()} {site.legalName} · {site.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
