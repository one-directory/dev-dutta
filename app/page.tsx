import Link from "next/link"
import { ArrowRight, ArrowUpRight, Clock, MapPin, Navigation, Phone } from "lucide-react"
import { getCategory, pick, products, productsIn, type CategoryId } from "@/lib/products"
import { site, waLink } from "@/lib/site"
import { Cutout } from "@/components/cutout"
import { Ornament, WhatsAppIcon } from "@/components/icons"

/* Products used to dress each category tile, front to back. */
const tileProducts: Record<CategoryId, string[]> = {
  oils: ["gingelly-oil", "coconut-oil", "groundnut-oil"],
  pooja: ["vaishnavi-dhoop-sticks", "nithya-pooja-dupam", "kum-kum"],
  wellness: ["halim-seeds", "honey", "gond-katira"],
  pantry: ["toor-dal", "organic-turmeric-powder", "powder-jaggery"],
  ayurveda: ["panchavalli-thaila", "vathasamhari-thaila", "shikakai-powder"],
}
const tileTone: Record<CategoryId, string> = { oils: "gold", pooja: "terra", wellness: "sage", pantry: "sand", ayurveda: "forest" }
const order: CategoryId[] = ["oils", "pooja", "wellness", "pantry", "ayurveda"]

const welcome = "Hello Devadatta, I would like to know more about your products."
const d = (n: number) => ({ ["--d" as string]: n }) as React.CSSProperties

export default function Home() {
  const ghani = pick("gingelly-oil", "coconut-oil", "groundnut-oil")
  const otherOils = productsIn("oils").filter((p) => !ghani.includes(p))
  const poojaStage = pick("organic-camphor-tablet", "himalayan-vedic-dhoop", "nithya-pooja-dupam", "kum-kum", "vaishnavi-dhoop-sticks")
  const poojaAll = productsIn("pooja")
  const kitchen = pick("organic-turmeric-powder", "toor-dal", "flax-seed", "powder-jaggery", "solid-jaggery")
  const remedies = [...productsIn("wellness"), ...pick("vathasamhari-thaila", "panchavalli-thaila", "shikakai-powder", "arapu-powder")]

  return (
    <>
      {/* ─── A · Hero ─────────────────────────────────────────── */}
      <section className="hero" aria-labelledby="hero-h">
        <div className="hero-grain" aria-hidden="true" />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-light hero-in" style={d(0)}>
              <span className="hero-eyebrow-long">Devadatta Oil &amp; Flour Mill <span aria-hidden="true">·</span> </span>Shastri Circle, Sullia
            </p>
            <h1 id="hero-h" className="hero-h">
              <span className="hero-line" style={d(1)}>Rooted in tradition.</span>
              <em className="hero-line" style={d(2)}>Made for everyday living.</em>
            </h1>
            <p className="hero-lede hero-in" style={d(3)}>
              Ghani-pressed coconut, gingelly and groundnut oil. Turmeric, toor dal and jaggery for the kitchen.
              Camphor, dhoop and kumkum for the pooja room, and traditional remedies besides. {products.length} products, all on our shelves in Sullia.
            </p>
            <div className="hero-ctas hero-in" style={d(4)}>
              <Link href="/products" className="btn btn-gold btn-lg">Explore our products <ArrowRight size={18} /></Link>
              <a href={waLink(welcome)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-lg"><WhatsAppIcon /> Order on WhatsApp</a>
            </div>
          </div>

          <div className="hero-art" role="img" aria-label="Devadatta ghani oils with Nithya Pooja dupam, black seed oil and organic turmeric">
            <div className="hero-arch" aria-hidden="true">
              <span className="hero-arch-kn" lang="kn">ಗಾಣದ ಎಣ್ಣೆ</span>
            </div>
            <div className="hero-back" data-parallax="0.03">
              {ghani.map((p, i) => (
                <div key={p.slug} className={`hero-b hero-b${i}`} style={d(i)}>
                  <Cutout product={p} sizes="(max-width: 900px) 30vw, 230px" priority alt="" />
                </div>
              ))}
            </div>
            <div className="hero-front" data-parallax="-0.035">
              {pick("nithya-pooja-dupam", "black-cumin-oil", "organic-turmeric-powder").map((p, i) => (
                <div key={p.slug} className={`hero-f hero-f${i}`} style={d(i)}>
                  <Cutout product={p} sizes="(max-width: 900px) 26vw, 200px" priority alt="" />
                </div>
              ))}
            </div>
            <div className="hero-ledge" aria-hidden="true" />
          </div>
        </div>
        <div className="wrap">
          <ul className="hero-facts" aria-label="At a glance">
            <li className="hero-in" style={d(5)}><strong>{products.length} products</strong><span>across five shelves</span></li>
            <li className="hero-in" style={d(6)}><strong lang="kn">ಗಾಣದ ಎಣ್ಣೆ</strong><span>oils from the ghani press</span></li>
            <li className="hero-in" style={d(7)}><strong>Call or WhatsApp</strong><span>to order, no online checkout</span></li>
          </ul>
        </div>
      </section>

      {/* ─── B · Introduction ─────────────────────────────────── */}
      <section className="intro" aria-labelledby="intro-h">
        <div className="wrap intro-grid">
          <div className="intro-mark" data-reveal>
            <img src="/brand/logo-mark.png" alt="" width={512} height={520} loading="lazy" decoding="async" />
            <span className="intro-mark-cap">Faith &amp; Fact</span>
          </div>
          <div className="intro-copy">
            <p className="eyebrow" data-reveal>Who we are</p>
            <h2 id="intro-h" className="intro-h" data-reveal>
              A small mill at Shastri Circle, filling the shelves a <em>Karnataka home</em> reaches for every day.
            </h2>
            <div className="intro-cols" data-reveal>
              <p>
                Our oils start at the mill. Turmeric, toor dal, seeds and powders go into pouches carrying our name, our address and our
                phone number, so you always know who packed what you’re buying.
              </p>
              <p>
                The rest of the shelf, from Ayurvedic thailas and tooth powder to dhoop and camphor, comes from makers we know and use at
                home ourselves, so the whole household can be stocked from one counter.
              </p>
            </div>
            <dl className="pillars" data-reveal>
              <div>
                <dt>Faith</dt>
                <dd>In what our grandparents knew: gingelly in the lamp, turmeric in the kitchen, honey in the medicine box.</dd>
              </div>
              <div>
                <dt>Fact</dt>
                <dd>In what goes into the pack. Ask us what a product is made from and how to use it, and we’ll tell you straight.</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* ─── C · Shop by category ─────────────────────────────── */}
      <section className="shelves" aria-labelledby="shelves-h">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <div>
              <p className="eyebrow">Shop by shelf</p>
              <h2 id="shelves-h">Five shelves, <em>one counter</em></h2>
            </div>
            <Link href="/products" className="link">See all {products.length} products</Link>
          </div>
          <div className="mosaic">
            {order.map((id, i) => {
              const c = getCategory(id)
              return (
                <Link key={id} href={`/products?c=${id}`} className={`tile tile-${id} tone-${tileTone[id]}`} data-reveal style={d(i)}>
                  <div className="tile-copy">
                    <span className="tile-n">{String(i + 1).padStart(2, "0")} <i aria-hidden="true" /> {productsIn(id).length} products</span>
                    <h3>{c.name}</h3>
                    <p>{c.short}</p>
                    <span className="tile-go">Browse the shelf <ArrowRight size={16} aria-hidden="true" /></span>
                  </div>
                  <div className="tile-art" aria-hidden="true">
                    {pick(...tileProducts[id]).map((p, j) => (
                      <div key={p.slug} className={`tile-p tile-p${j} fit`}>
                        <Cutout product={p} sizes={id === "oils" ? "(max-width: 700px) 32vw, 240px" : "(max-width: 700px) 30vw, 170px"} alt="" />
                      </div>
                    ))}
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── D · Signature oils ───────────────────────────────── */}
      <section className="oils" aria-labelledby="oils-h">
        <div className="oils-kn" lang="kn" aria-hidden="true">ಎಣ್ಣೆ</div>
        <div className="wrap">
          <div className="oils-top">
            <div className="oils-copy" data-reveal>
              <p className="eyebrow">The signature collection</p>
              <h2 id="oils-h">From the <em>ghani</em>, the traditional oil press</h2>
              <p>
                Three of our oils carry the word <span lang="kn">ಗಾಣದ</span> (ghani) on the label: coconut, gingelly and groundnut.
                Coconut for the kitchen, skin and hair. Gingelly for the evening lamp and a warm oil massage. Groundnut for everyday cooking.
              </p>
              <Link href="/products?c=oils" className="btn btn-ink">All {productsIn("oils").length} oils <ArrowRight size={17} /></Link>
            </div>
            <div className="oils-trio">
              {ghani.map((p, i) => (
                <Link key={p.slug} href={`/products/${p.slug}`} className="trio" data-reveal style={d(i)}>
                  <div className="trio-stage fit">
                    <Cutout product={p} sizes="(max-width: 700px) 30vw, 220px" />
                  </div>
                  <span className="trio-kn" lang="kn">{p.kannada}</span>
                  <span className="trio-name">{p.name} <ArrowUpRight size={15} aria-hidden="true" /></span>
                </Link>
              ))}
            </div>
          </div>

          <ul className="oil-index" aria-label="More oils">
            {otherOils.map((p, i) => (
              <li key={p.slug} data-reveal style={d(i)}>
                <Link href={`/products/${p.slug}`} className="oil-row">
                  <span className="oil-thumb fit"><Cutout product={p} sizes="80px" alt="" /></span>
                  <span className="oil-name">
                    {p.name}
                    {p.kannada && <small lang="kn">{p.kannada}</small>}
                  </span>
                  <span className="oil-desc">{p.intro}</span>
                  <span className="oil-pack">{p.pack ?? ""}</span>
                  <ArrowUpRight className="oil-arrow" size={18} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ─── E · About the mill ───────────────────────────────── */}
      <section className="mill" id="about" aria-labelledby="mill-h">
        <div className="hero-grain" aria-hidden="true" />
        <svg className="mill-rings" viewBox="0 0 600 600" aria-hidden="true">
          {[290, 250, 210, 170, 130, 90, 50].map((r, i) => (
            <circle key={r} cx="300" cy="300" r={r} fill="none" stroke="currentColor" strokeWidth={i % 2 ? 0.7 : 1.1} strokeDasharray={i % 2 ? "2 9" : undefined} />
          ))}
          <path d="M300 0v600M0 300h600M88 88l424 424M512 88 88 512" stroke="currentColor" strokeWidth="0.5" />
        </svg>
        <div className="wrap mill-grid">
          <div className="mill-copy">
            <p className="eyebrow eyebrow-light" data-reveal>About the mill</p>
            <h2 id="mill-h" data-reveal>A mill first, <em>a shop second.</em></h2>
            <p className="mill-lede" data-reveal>
              Most of what we sell still starts at the mill at Shastri Circle. The oils are ours. The pouches of turmeric, dal and seeds
              carry the mill’s name and address. And when a label says <span lang="kn">ಗಾಣದ</span>, it means the ghani.
            </p>
            <ul className="mill-points">
              <li data-reveal style={d(0)}><span>01</span>Packed under our own name, with the mill’s address and phone number on the pack.</li>
              <li data-reveal style={d(1)}><span>02</span>Labels with the pack size, and any caution printed plainly.</li>
              <li data-reveal style={d(2)}><span>03</span>Sold over the counter, by phone or on WhatsApp, the way the shop has always worked.</li>
            </ul>
          </div>
          <figure className="mill-fig" data-reveal>
            <div className="mill-halo" aria-hidden="true" />
            <div className="mill-bottle" data-parallax="0.05"><Cutout product={pick("gingelly-oil")[0]} sizes="(max-width: 900px) 44vw, 320px" alt="Devadatta ghani-pressed gingelly oil" /></div>
            <figcaption><span lang="kn">ಗಾಣದ ಎಳ್ಳೆಣ್ಣೆ</span> Ghani-pressed gingelly oil</figcaption>
          </figure>
        </div>
      </section>

      {/* ─── F · Pooja essentials ─────────────────────────────── */}
      <section className="pooja" aria-labelledby="pooja-h">
        <div className="wrap">
          <div className="pooja-head" data-reveal>
            <Ornament className="pooja-orn" />
            <p className="eyebrow eyebrow-brass">For the pooja room</p>
            <h2 id="pooja-h">Essentials for <em>daily worship</em></h2>
            <p>{getCategory("pooja").blurb}</p>
          </div>
          <div className="altar">
            <div className="altar-glow" aria-hidden="true" />
            {poojaStage.map((p, i) => (
              <Link key={p.slug} href={`/products/${p.slug}`} className={`altar-p altar-p${i}`} data-reveal style={d(Math.abs(2 - i))}>
                <span className="altar-img fit"><Cutout product={p} sizes="(max-width: 700px) 36vw, 240px" /></span>
                <span className="altar-name">{p.name}</span>
              </Link>
            ))}
            <div className="altar-plinth" aria-hidden="true" />
          </div>
          <ul className="pooja-list" aria-label="All pooja essentials">
            {poojaAll.map((p, i) => (
              <li key={p.slug} data-reveal style={d(i % 5)}>
                <Link href={`/products/${p.slug}`}>
                  <span className="pl-name">{p.name}</span>
                  {p.kannada && <span className="pl-kn" lang="kn">{p.kannada}</span>}
                  <span className="pl-pack">{p.pack ?? ""}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ─── G · Kitchen staples ──────────────────────────────── */}
      <section className="kitchen" aria-labelledby="kitchen-h">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <div>
              <p className="eyebrow">Everyday kitchen</p>
              <h2 id="kitchen-h">Staples, <em>with our name on the pack</em></h2>
            </div>
            <Link href="/products?c=pantry" className="link">The kitchen shelf</Link>
          </div>
          <div className="kgrid">
            {kitchen.map((p, i) => (
              <Link key={p.slug} href={`/products/${p.slug}`} className={`kcell kcell-${i}`} data-reveal style={d(i)}>
                <div className="kcell-stage fit">
                  <Cutout product={p} sizes={i === 0 ? "(max-width: 700px) 70vw, 440px" : "(max-width: 700px) 40vw, 230px"} />
                </div>
                <div className="kcell-cap">
                  <span className="kcell-name">{p.name}</span>
                  {p.kannada && <span className="kcell-kn" lang="kn">{p.kannada}</span>}
                  {i === 0 && <p>{p.intro}</p>}
                  {p.pack && <span className="kcell-pack">{p.pack}</span>}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── H · Traditional remedies ─────────────────────────── */}
      <section className="remedies" aria-labelledby="rem-h">
        <div className="wrap rem-grid">
          <div className="rem-side" data-reveal>
            <p className="eyebrow">Traditional remedies</p>
            <h2 id="rem-h">From the <em>old shelf</em></h2>
            <p>Seeds, powders, honey and thailas that families in this part of Karnataka have relied on for generations, described the way their labels describe them.</p>
            <p className="rem-caution">
              Shared for information, not as medical advice. If you are pregnant, on medication or treating a condition, please check with your doctor first.
            </p>
            <div className="rem-links">
              <Link href="/products?c=wellness" className="link">Wellness shelf</Link>
              <Link href="/products?c=ayurveda" className="link">Ayurvedic &amp; home care</Link>
            </div>
          </div>
          <ul className="rem-list">
            {remedies.map((p) => (
              <li key={p.slug} data-reveal>
                <Link href={`/products/${p.slug}`} className="rem">
                  <span className="rem-thumb fit"><Cutout product={p} sizes="80px" alt="" /></span>
                  <span className="rem-body">
                    <span className="rem-name">{p.name}{p.kannada && <small lang="kn">{p.kannada}</small>}</span>
                    <span className="rem-use">{(p.uses ?? p.benefits ?? [p.intro]).slice(0, 2).join(" · ")}</span>
                    {p.note && <span className="rem-note">Label note: {p.note}</span>}
                  </span>
                  <ArrowUpRight className="rem-arrow" size={18} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ─── I · How to order ─────────────────────────────────── */}
      <section className="order" id="order" aria-labelledby="order-h">
        <div className="wrap">
          <div className="order-head" data-reveal>
            <p className="eyebrow">How to order</p>
            <h2 id="order-h">Three simple steps. <em>No cart, no checkout.</em></h2>
          </div>
          <ol className="steps">
            <li data-reveal style={d(0)}>
              <span className="step-n">1</span>
              <h3>Look through the products</h3>
              <p>Browse the shelves on this website, or simply know what you need.</p>
              <Link href="/products" className="link">See the products</Link>
            </li>
            <li data-reveal style={d(1)}>
              <span className="step-n">2</span>
              <h3>Call or WhatsApp the shop</h3>
              <p>Tell us the product and how much you need. Each product page has a button that writes the WhatsApp message for you.</p>
              <a href={`tel:${site.phones[0].tel}`} className="step-phone"><Phone size={20} aria-hidden="true" /> {site.phones[0].display}</a>
            </li>
            <li data-reveal style={d(2)}>
              <span className="step-n">3</span>
              <h3>Confirm with the shop</h3>
              <p>We tell you the price and whether it’s in stock. Collect it from Shastri Circle, or ask how we can get it to you.</p>
            </li>
          </ol>
          <div className="order-ctas" data-reveal>
            <a className="btn btn-wa btn-xl" href={waLink("Hello Devadatta, I would like to place an order.")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={22} /> Order on WhatsApp</a>
            {site.phones.map((p) => (
              <a key={p.tel} className="btn btn-line btn-xl" href={`tel:${p.tel}`}><Phone size={20} /> {p.display}</a>
            ))}
          </div>
        </div>
      </section>

      {/* ─── J · Visit ────────────────────────────────────────── */}
      <section className="visit" id="visit" aria-labelledby="visit-h">
        <div className="wrap visit-grid">
          <div className="visit-card" data-reveal>
            <p className="eyebrow">Visit the shop</p>
            <h2 id="visit-h">Find us at <em>Shastri Circle</em></h2>
            <dl className="visit-dl">
              <div>
                <dt><MapPin size={18} aria-hidden="true" /> Address</dt>
                <dd>
                  <address>
                    {site.legalName}<br />
                    {site.address.street}, {site.address.town}<br />
                    {site.address.district}, {site.address.state} {site.address.pin}
                  </address>
                </dd>
              </div>
              <div>
                <dt><Clock size={18} aria-hidden="true" /> Opening hours</dt>
                <dd>{site.hours ?? "Please call before you visit and we’ll tell you when the shop is open."}</dd>
              </div>
              <div>
                <dt><Phone size={18} aria-hidden="true" /> Phone</dt>
                <dd className="visit-phones">{site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.display}</a>)}</dd>
              </div>
            </dl>
            <div className="visit-act">
              <a className="btn btn-ink" href={site.mapsLink} target="_blank" rel="noopener noreferrer"><Navigation size={17} /> Get directions</a>
              <a className="btn btn-wa" href={waLink(welcome)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18} /> WhatsApp</a>
            </div>
          </div>
          <div className="visit-map" data-reveal>
            <iframe title="Map showing Shastri Circle, Sullia" src={site.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>
    </>
  )
}
