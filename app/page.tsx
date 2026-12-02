import Link from "next/link"
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react"
import { getCategory, pick, products, productsIn } from "@/lib/products"
import { waLink } from "@/lib/site"
import { Altar } from "@/components/altar"
import { Cutout } from "@/components/cutout"
import { GhaniTrio } from "@/components/ghani-trio"
import { Marquee } from "@/components/marquee"
import { Mosaic } from "@/components/mosaic"
import { OrderSteps } from "@/components/order-steps"
import { Ornament, WhatsAppIcon } from "@/components/icons"

const welcome = "Hello Devadatta, I would like to know more about your products."
const d = (n: number) => ({ ["--d" as string]: n }) as React.CSSProperties

export default function Home() {
  const ghani = pick("gingelly-oil", "coconut-oil", "groundnut-oil")
  const otherOils = productsIn("oils").filter((p) => !ghani.includes(p))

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

          <div className="hero-art" data-tilt role="img" aria-label="Devadatta ghani oils with Nithya Pooja dupam, black seed oil and organic turmeric">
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

      <Marquee />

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
            <p data-reveal className="intro-more"><Link href="/about" className="link">More about the mill</Link></p>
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
            <Link href="/shelves" className="link">All five shelves</Link>
          </div>
          <Mosaic />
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
              <Link href="/shelves/oils" className="btn btn-ink">The oil shelf <ArrowRight size={17} /></Link>
            </div>
            <GhaniTrio />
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
      <section className="mill" aria-labelledby="mill-h">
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
            <div className="mill-act" data-reveal><Link href="/about" className="btn btn-gold btn-lg">Our story <ArrowRight size={18} /></Link></div>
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
          <Altar />
          <p className="pooja-more" data-reveal><Link href="/shelves/pooja" className="btn btn-ink btn-lg">The pooja shelf <ArrowRight size={18} /></Link></p>
        </div>
      </section>

      {/* ─── Order ────────────────────────────────────────────── */}
      <section className="order" aria-labelledby="order-h">
        <div className="wrap">
          <div className="order-head" data-reveal>
            <p className="eyebrow">How to order</p>
            <h2 id="order-h">Three simple steps. <em>No cart, no checkout.</em></h2>
          </div>
          <OrderSteps />
          <div className="order-ctas" data-reveal>
            <Link className="btn btn-wa btn-xl" href="/contact#order"><WhatsAppIcon size={22} /> Make your order list</Link>
            <Link className="btn btn-line btn-xl" href="/contact"><MapPin size={20} /> Contact &amp; directions</Link>
          </div>
        </div>
      </section>
    </>
  )
}
