import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight, Phone } from "lucide-react"
import { getCategory, getProduct, products, productsIn } from "@/lib/products"
import { site, waLink } from "@/lib/site"
import { ProductPhoto } from "@/components/product-photo"
import { ProductCard } from "@/components/product-card"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug)
  if (!p) return {}
  return {
    title: p.name,
    description: p.intro,
    openGraph: { title: `${p.name} — Devadatta`, description: p.intro, images: p.image ? [`/products/${p.image}.webp`] : undefined },
  }
}

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug)
  if (!p) notFound()
  const cat = getCategory(p.category)
  const related = productsIn(p.category).filter((x) => x.slug !== p.slug).slice(0, 4)
  const gallery = p.gallery ?? (p.image ? [p.image] : [])

  return (
    <>
      <section className="pd">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/products"><ArrowLeft size={15} /> All products</Link>
            <span>/</span>
            <Link href={`/products?c=${cat.id}`}>{cat.name}</Link>
          </nav>
          <div className="pd-grid">
            <div className="pd-media">
              {gallery.length ? (
                gallery.map((g, i) => <ProductPhoto key={g} product={p} image={g} size="full" priority={i === 0} />)
              ) : (
                <ProductPhoto product={p} size="full" />
              )}
            </div>
            <div className="pd-info">
              <span className="pd-cat">{cat.name}</span>
              <h1>{p.name}</h1>
              {p.kannada && <p className="pd-kn" lang="kn">{p.kannada}</p>}
              <p className="pd-intro">{p.intro}</p>

              {p.benefits && (
                <div className="pd-block">
                  <h2>Benefits</h2>
                  <ul>{p.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
                </div>
              )}
              {p.uses && (
                <div className="pd-block">
                  <h2>Used for</h2>
                  <ul>{p.uses.map((u) => <li key={u}>{u}</li>)}</ul>
                </div>
              )}
              {p.note && <p className="pd-note">{p.note}</p>}

              <div className="pd-order">
                <a className="btn btn-ink" href={waLink(`Hello Devadatta, I'd like to order ${p.name}. Could you tell me the price and pack sizes?`)} target="_blank" rel="noreferrer">
                  Ask about {p.name} on WhatsApp <ArrowUpRight size={18} />
                </a>
                <a className="btn btn-line" href={`tel:${site.phones[0].tel}`}><Phone size={16} /> Call {site.phones[0].display}</a>
              </div>
              <p className="fineprint">
                Prices and pack sizes vary — we’ll confirm when you ask. Benefits are from traditional use and are not medical advice.
              </p>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section-tint">
          <div className="wrap section-head">
            <div><h2>More from {cat.name}</h2></div>
            <Link href={`/products?c=${cat.id}`} className="link-arrow">See the shelf</Link>
          </div>
          <div className="wrap grid-4">
            {related.map((r) => <ProductCard key={r.slug} product={r} />)}
          </div>
        </section>
      )}
    </>
  )
}
