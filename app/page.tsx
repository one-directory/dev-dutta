import Link from "next/link"
import { ArrowRight, ArrowUpRight, MapPin, Phone } from "lucide-react"
import { categories, getCategory, pick, products, productsIn } from "@/lib/products"
import { site, waLink } from "@/lib/site"
import { ProductCard } from "@/components/product-card"
import { ProductPhoto } from "@/components/product-photo"

const shelfThumbs: Record<string, string[]> = {
  oils: ["gingelly-oil", "almond-oil", "castor-oil"],
  wellness: ["honey", "noni-juice", "arjuna-powder"],
  pantry: ["organic-turmeric-powder", "organic-elachi", "chilly-powder"],
  pooja: ["natural-dhoopa-sticks", "organic-camphor-tablet", "kum-kum"],
  ayurveda: ["panchavalli-thaila", "vathasamhari-thaila", "citronella-spray"],
}

export default function Home() {
  const hero = pick("black-cumin-oil")[0]
  const oils = productsIn("oils")
  const pooja = pick("organic-camphor-tablet", "pache-karpoora", "natural-dhoopa", "natural-raw-dhoopa", "kum-kum", "cow-dung-slab")
  const pantry = pick("organic-turmeric-powder", "organic-elachi", "chilly-powder", "wheat-flour", "chia-seed", "flax-seed", "powder-jaggery", "natural-sea-salt")
  const remedies = pick("arjuna-powder", "indian-kino-powder", "noni-juice", "honey", "kamakasturi-seed", "jaljah", "vathasamhari-thaila", "panchavalli-thaila", "surabhi-tooth-powder", "citronella-spray")

  return (
    <>
      {/* ——— Hero */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="kicker"><span className="dot" />Shastri Circle, Sullia</p>
            <h1>Good oil. Honest atta. Pure&nbsp;camphor.</h1>
            <p className="hero-lede">
              Devadatta is an oil and flour mill in Sullia. Alongside our oils and flours we pack spices,
              herbal powders, Ayurvedic thailas and everything for the pooja room — {products.length} products in all.
            </p>
            <div className="hero-ctas">
              <Link href="/products" className="btn btn-ink">See all products <ArrowRight size={18} /></Link>
              <a href={`tel:${site.phones[0].tel}`} className="btn btn-line"><Phone size={16} /> Call the shop</a>
            </div>
          </div>
          <div className="hero-art">
            <ProductPhoto product={hero} size="full" priority className="hero-photo" />
            <Link href={`/products/${hero.slug}`} className="hero-tag">
              <span className="hero-tag-name">Black Cumin Oil</span>
              <span className="hero-tag-text">“The holy seed in oil form.” For coughs, colds and gastric trouble.</span>
              <span className="hero-tag-link">View product <ArrowRight size={15} /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* ——— Shelf index */}
      <section className="shelves">
        <div className="wrap shelves-grid">
          <div className="shelves-intro">
            <h2>Five shelves, one shop.</h2>
            <p>Everything a Karnataka household reaches for — in the kitchen, the medicine box and the pooja room.</p>
          </div>
          <ul className="shelf-list">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/products?c=${c.id}`} className="shelf-row">
                  <span className="shelf-thumbs" aria-hidden="true">
                    {pick(...shelfThumbs[c.id]).map((p) => <img key={p.slug} src={`/products/${p.image}-card.webp`} alt="" loading="lazy" />)}
                  </span>
                  <span className="shelf-text">
                    <span className="shelf-name">{c.name}</span>
                    <span className="shelf-short">{c.short}</span>
                  </span>
                  <span className="shelf-count">{productsIn(c.id).length}</span>
                  <ArrowRight className="shelf-arrow" size={20} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ——— Oils */}
      <section className="section">
        <div className="wrap section-head">
          <div>
            <h2>The oil shelf</h2>
            <p>{getCategory("oils").blurb}</p>
          </div>
          <Link href="/products?c=oils" className="link-arrow">All {oils.length} oils <ArrowRight size={17} /></Link>
        </div>
        <div className="rail" tabIndex={0} aria-label="Oils">
          <div className="rail-track">
            {oils.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>

      {/* ——— About the mill */}
      <section className="about" id="about">
        <div className="wrap about-grid">
          <div className="about-photos">
            <ProductPhoto product={pick("gingelly-oil")[0]} size="full" className="about-photo-a" />
            <ProductPhoto product={pick("wheat-flour")[0]} className="about-photo-b" />
          </div>
          <div className="about-copy">
            <h2>A mill first, a&nbsp;shop second.</h2>
            <p className="about-lede">
              Most of what we sell still starts at the mill at Shastri Circle. Oils and flours are made and packed here;
              spices, seeds and powders go into pouches with our name and address on them.
            </p>
            <p>
              The rest of the shelf — Ayurvedic thailas, noni, tooth powder, dhoopa and camphor — comes from makers we know
              and use at home ourselves, so you can find what the house needs in one place.
            </p>
            <dl className="about-points">
              <div>
                <dt>Faith</dt>
                <dd>In what our grandparents knew: gingelly in the lamp, turmeric in the kitchen, castor in the medicine box.</dd>
              </div>
              <div>
                <dt>Fact</dt>
                <dd>In what goes into the pack. Ask us what a product is made from and how to use it — we’ll tell you straight.</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* ——— Pooja */}
      <section className="pooja">
        <div className="wrap pooja-grid">
          <div className="pooja-feature">
            <ProductPhoto product={pick("handmade-wick")[0]} size="full" />
            <div className="pooja-copy">
              <h2>For the pooja room</h2>
              <p>{getCategory("pooja").blurb}</p>
              <Link href="/products?c=pooja" className="link-arrow link-light">All pooja essentials <ArrowRight size={17} /></Link>
            </div>
          </div>
          <div className="pooja-cards">
            {pooja.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>

      {/* ——— Pantry */}
      <section className="section">
        <div className="wrap section-head">
          <div>
            <h2>Kitchen &amp; pantry</h2>
            <p>{getCategory("pantry").blurb}</p>
          </div>
          <Link href="/products?c=pantry" className="link-arrow">The whole pantry <ArrowRight size={17} /></Link>
        </div>
        <div className="wrap grid-4">
          {pantry.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      {/* ——— Remedies */}
      <section className="remedies">
        <div className="wrap">
          <div className="section-head section-head-flush">
            <div>
              <h2>Remedies from the old shelf</h2>
              <p>Herbal powders, tonics and thailas that families in this part of Karnataka have relied on for generations.</p>
            </div>
          </div>
          <ul className="remedy-list">
            {remedies.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="remedy">
                  <ProductPhoto product={p} className="remedy-photo" />
                  <span className="remedy-body">
                    <span className="remedy-title">
                      {p.name}
                      {p.kannada && <span className="remedy-kn" lang="kn">{p.kannada}</span>}
                    </span>
                    <span className="remedy-for">{(p.uses ?? p.benefits ?? []).slice(0, 2).join(" · ")}</span>
                  </span>
                  <ArrowUpRight className="remedy-arrow" size={18} />
                </Link>
              </li>
            ))}
          </ul>
          <p className="fineprint">Traditional uses, shared for information. If you are on medication, pregnant, or treating a condition, check with your doctor first.</p>
        </div>
      </section>

      {/* ——— How to order */}
      <section className="order">
        <div className="wrap">
          <h2>No cart, no checkout. Just ask.</h2>
          <ol className="order-steps">
            <li>
              <span className="order-n">1</span>
              <h3>Find what you need</h3>
              <p>Browse the shelves here, or simply tell us what you’re looking for.</p>
            </li>
            <li>
              <span className="order-n">2</span>
              <h3>Call or WhatsApp</h3>
              <p>Tell us the product and quantity. We’ll confirm the price and whether it’s in stock.</p>
            </li>
            <li>
              <span className="order-n">3</span>
              <h3>Collect it from the shop</h3>
              <p>Pick it up at Shastri Circle, or ask us how we can get it to you.</p>
            </li>
          </ol>
          <div className="order-ctas">
            <a className="btn btn-ink" href={waLink("Hello Devadatta, I'd like to place an order.")} target="_blank" rel="noreferrer">Order on WhatsApp <ArrowUpRight size={18} /></a>
            <a className="btn btn-line" href={`tel:${site.phones[1].tel}`}><Phone size={16} /> {site.phones[1].display}</a>
          </div>
        </div>
      </section>

      {/* ——— Visit */}
      <section className="visit" id="visit">
        <div className="wrap visit-grid">
          <div className="visit-copy">
            <h2>Visit the shop</h2>
            <address className="visit-address">
              <MapPin size={20} />
              <span>
                {site.legalName}<br />
                {site.address.street}, {site.address.town}<br />
                {site.address.district}, {site.address.state} {site.address.pin}
              </span>
            </address>
            {site.hours && <p className="visit-hours">{site.hours}</p>}
            <div className="visit-phones">
              {site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`}><Phone size={16} /> {p.display}</a>)}
            </div>
            <a className="link-arrow" href={site.mapsLink} target="_blank" rel="noreferrer">Get directions in Google Maps <ArrowUpRight size={17} /></a>
          </div>
          <div className="visit-map">
            <iframe title="Map: Shastri Circle, Sullia" src={site.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>
    </>
  )
}
