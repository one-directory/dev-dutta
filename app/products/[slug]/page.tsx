import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { AlertCircle, ChevronRight, Phone } from "lucide-react"
import { getCategory, getProduct, products, productsIn } from "@/lib/products"
import { site, waLink } from "@/lib/site"
import { shelfHref } from "@/lib/shelves"
import { cutout, enquiryText, shareImage } from "@/lib/media"
import { Cutout } from "@/components/cutout"
import { ProductCard } from "@/components/product-card"
import { ProductViewer } from "@/components/lightbox"
import { ActionBar } from "@/components/action-bar"
import { WhatsAppIcon } from "@/components/icons"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug)
  if (!p) return {}
  return {
    title: p.kannada ? `${p.name} (${p.kannada})` : p.name,
    description: p.intro,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { title: `${p.name} · Devadatta`, description: p.intro, images: [{ url: shareImage(p), width: 1200, height: 630 }] },
  }
}

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug)
  if (!p) notFound()
  const cat = getCategory(p.category)
  const related = productsIn(p.category).filter((x) => x.slug !== p.slug).slice(0, 4)
  const url = `${site.url}/products/${p.slug}`
  const message = enquiryText(p, url)
  const img = cutout(p)
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: cat.name, item: `${site.url}${shelfHref(cat.id)}` },
      { "@type": "ListItem", position: 3, name: p.name, item: url },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <article className="pd">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link><ChevronRight size={14} aria-hidden="true" /></li>
              <li><Link href={shelfHref(cat.id)}>{cat.name}</Link><ChevronRight size={14} aria-hidden="true" /></li>
              <li aria-current="page">{p.name}</li>
            </ol>
          </nav>

          <div className="pd-grid">
            <div className="pd-media">
              <ProductViewer img={{ ...img, alt: p.name }}>
                <div className="pd-stage fit">
                  <span className="pd-stage-kn" lang="kn" aria-hidden="true">{p.kannada ?? ""}</span>
                  <Cutout product={p} sizes="(max-width: 900px) 80vw, 560px" priority />
                </div>
              </ProductViewer>
            </div>

            <div className="pd-info">
              <Link href={shelfHref(cat.id)} className="pd-cat">{cat.name}</Link>
              <h1>{p.name}</h1>
              {p.kannada && <p className="pd-kn" lang="kn">{p.kannada}</p>}
              {p.pack && (
                <dl className="pd-facts">
                  <div><dt>Pack shown</dt><dd>{p.pack}</dd></div>
                </dl>
              )}
              <p className="pd-intro">{p.intro}</p>

              {p.note && (
                <div className="pd-note" role="note">
                  <AlertCircle size={19} aria-hidden="true" />
                  <p><strong>Label note.</strong> {p.note}</p>
                </div>
              )}

              <div className="pd-order">
                <a className="btn btn-wa btn-lg" href={waLink(message)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> Enquire about this on WhatsApp
                </a>
                <a className="btn btn-line btn-lg" href={`tel:${site.phones[0].tel}`}><Phone size={18} /> Call {site.phones[0].display}</a>
                <p className="pd-order-note">Prices and pack sizes are confirmed by the shop when you enquire. Collect from Shastri Circle, Sullia.</p>
              </div>

              {(p.benefits || p.uses) && (
                <div className="pd-lists">
                  {p.benefits && (
                    <section>
                      <h2>Benefits</h2>
                      <ul>{p.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
                    </section>
                  )}
                  {p.uses && (
                    <section>
                      <h2>Used for</h2>
                      <ul>{p.uses.map((u) => <li key={u}>{u}</li>)}</ul>
                    </section>
                  )}
                </div>
              )}
              <p className="fine">Benefits are from traditional use and the product label. They are not medical advice.</p>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="related">
          <div className="wrap">
            <div className="sec-head">
              <h2>More from <em>{cat.name}</em></h2>
              <Link href={shelfHref(cat.id)} className="link">See the whole shelf</Link>
            </div>
            <div className="pgrid pgrid-4">
              {related.map((r) => <ProductCard key={r.slug} product={r} showCategory={false} />)}
            </div>
          </div>
        </section>
      )}
      <ActionBar message={message} label="Enquire on WhatsApp" />
    </>
  )
}
