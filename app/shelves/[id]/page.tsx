import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight } from "lucide-react"
import { categories, getCategory, pick, productsIn, type CategoryId } from "@/lib/products"
import { shelfHref, shelfOrder, shelves } from "@/lib/shelves"
import { site, waLink } from "@/lib/site"
import { Altar } from "@/components/altar"
import { Cutout } from "@/components/cutout"
import { GhaniTrio } from "@/components/ghani-trio"
import { ProductCard } from "@/components/product-card"
import { SplitText } from "@/components/split-text"
import { Ornament, WhatsAppIcon } from "@/components/icons"

type Props = { params: Promise<{ id: string }> }
export const dynamicParams = false
export const generateStaticParams = () => categories.map((c) => ({ id: c.id }))

const isShelf = (id: string): id is CategoryId => categories.some((c) => c.id === id)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  if (!isShelf(id)) return {}
  return { title: getCategory(id).name, description: shelves[id].lede, alternates: { canonical: shelfHref(id) } }
}

const d = (n: number) => ({ ["--d" as string]: n }) as React.CSSProperties

export default async function ShelfPage({ params }: Props) {
  const { id } = await params
  if (!isShelf(id)) notFound()
  const cat = getCategory(id)
  const shelf = shelves[id]
  const items = productsIn(id)
  const next = shelfOrder[(shelfOrder.indexOf(id) + 1) % shelfOrder.length]
  const stage = pick(...shelf.stage)

  return (
    <>
      <section className={`phero shero tone-${shelf.tone}`}>
        <span className="shero-kn" lang="kn" aria-hidden="true">{shelf.kannada}</span>
        <div className="wrap phero-grid">
          <div className="phero-copy">
            <nav className="shelfnav hero-in" style={d(0)} aria-label="Shelves">
              {shelfOrder.map((s) => <Link key={s} href={shelfHref(s)} aria-current={s === id ? "page" : undefined}>{getCategory(s).name}</Link>)}
            </nav>
            <h1><SplitText lead={shelf.title[0]} em={shelf.title[1]} start={1} /></h1>
            <p className="phero-lede hero-in" style={d(4)}>{shelf.lede}</p>
            <div className="shero-act hero-in" style={d(5)}>
              <a href="#all" className="btn btn-solid btn-lg">See all {items.length} products <ArrowRight size={18} /></a>
              <a href={waLink(`Hello Devadatta, I would like to ask about your ${cat.name.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-lg"><WhatsAppIcon /> Ask about this shelf</a>
            </div>
          </div>
          <div className="shero-art" data-parallax="0.035">
            {stage.map((p, i) => (
              <Link key={p.slug} href={`/products/${p.slug}`} className={`shero-p shero-p${i} fit floaty`} style={d(i)} aria-label={p.name}>
                <Cutout product={p} sizes="(max-width: 900px) 40vw, 280px" priority alt="" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {id === "oils" && (
        <section className="oils">
          <div className="wrap oils-top">
            <div className="oils-copy" data-reveal>
              <p className="eyebrow">The signature three</p>
              <h2>From the <em>ghani</em></h2>
              <p>Coconut for the kitchen, skin and hair. Gingelly for the evening lamp and a warm oil massage. Groundnut for everyday cooking.</p>
            </div>
            <GhaniTrio />
          </div>
        </section>
      )}

      {id === "pooja" && (
        <section className="pooja pooja-tight">
          <div className="wrap">
            <div className="pooja-head" data-reveal>
              <Ornament className="pooja-orn" />
              <h2>Essentials for <em>daily worship</em></h2>
              <p>{cat.blurb}</p>
            </div>
            <Altar />
          </div>
        </section>
      )}

      <section className="shelf-all" id="all" aria-labelledby="all-h">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <div>
              <p className="eyebrow">{items.length} products</p>
              <h2 id="all-h">Everything on <em>this shelf</em></h2>
            </div>
            <Link href="/products" className="link">All products</Link>
          </div>
          {(id === "wellness" || id === "ayurveda") && (
            <p className="rem-caution shelf-caution" data-reveal>Shared for information, not as medical advice. If you are pregnant, on medication or treating a condition, please check with your doctor first. Read each product’s label note.</p>
          )}
          <div className="pgrid">
            {items.map((p, i) => <ProductCard key={p.slug} product={p} showCategory={false} style={{ ["--i" as string]: i % 5 }} />)}
          </div>
        </div>
      </section>

      <Link href={shelfHref(next)} className={`nextshelf tone-${shelves[next].tone}`}>
        <span className="wrap nextshelf-in">
          <span>
            <small>Next shelf</small>
            <strong>{getCategory(next).name}</strong>
          </span>
          <span className="nextshelf-art" aria-hidden="true">
            {pick(...shelves[next].stage).map((p) => <span key={p.slug} className="fit"><Cutout product={p} sizes="120px" alt="" /></span>)}
          </span>
          <ArrowRight size={34} aria-hidden="true" />
        </span>
      </Link>
    </>
  )
}
