import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { pick } from "@/lib/products"
import { Cutout } from "@/components/cutout"
import { GhaniTrio } from "@/components/ghani-trio"
import { Marquee } from "@/components/marquee"
import { PackAnatomy } from "@/components/pack-anatomy"
import { SplitText } from "@/components/split-text"

export const metadata: Metadata = {
  title: "About the mill",
  description: "Devadatta Oil & Flour Mill at Shastri Circle, Sullia: ghani oils, pouches packed under our own name, and the makers who share our shelf.",
  alternates: { canonical: "/about" },
}

const d = (n: number) => ({ ["--d" as string]: n }) as React.CSSProperties

/* Makers other than us whose names are printed on products we stock. */
const makers = [
  { slug: "vathasamhari-thaila", maker: "Kamat Products", place: "Ankola" },
  { slug: "vaishnavi-dhoop-sticks", maker: "SGPW", place: "Sagar" },
  { slug: "arapu-powder", maker: "Sree Ramakrishna Soapnut Works", place: "Mysore" },
]

export default function About() {
  return (
    <>
      <section className="phero phero-night">
        <div className="hero-grain" aria-hidden="true" />
        <div className="wrap phero-grid">
          <div className="phero-copy">
            <p className="eyebrow eyebrow-light hero-in" style={d(0)}>About the mill</p>
            <h1><SplitText lead="A mill first," em="a shop second." start={1} /></h1>
            <p className="phero-lede hero-in" style={d(5)}>
              Devadatta Oil &amp; Flour Mill stands at Shastri Circle in Sullia. Our oils start here, and much of what fills the shelf leaves in a pouch with our name on it.
            </p>
          </div>
          <div className="phero-arch">
            <div className="phero-arch-bg" aria-hidden="true"><span lang="kn">ದೇವದತ್ತ</span></div>
            <div className="phero-one floaty" data-parallax="0.04">
              <Cutout product={pick("gingelly-oil")[0]} sizes="(max-width: 900px) 40vw, 260px" priority />
            </div>
          </div>
        </div>
      </section>

      <section className="creed">
        <div className="wrap creed-grid">
          <article data-reveal>
            <span className="creed-n">01</span>
            <h2>Faith</h2>
            <p>In what our grandparents knew: gingelly in the lamp, turmeric in the kitchen, honey in the medicine box. These are things a household keeps because they have earned their place.</p>
          </article>
          <article data-reveal style={d(2)}>
            <span className="creed-n">02</span>
            <h2>Fact</h2>
            <p>In what goes into the pack. The name, the weight and the caution are printed on it. Ask us what a product is made from and how to use it, and we’ll tell you straight.</p>
          </article>
        </div>
      </section>

      <section className="oils about-oils">
        <div className="wrap oils-top">
          <div className="oils-copy" data-reveal>
            <p className="eyebrow">From the ghani</p>
            <h2>The oils we are <em>known by</em></h2>
            <p>Our labels say <span lang="kn">ಗಾಣದ</span>, ghani: the traditional oil press. Coconut, gingelly and groundnut carry that word.</p>
            <Link href="/shelves/oils" className="btn btn-ink">Visit the oil shelf <ArrowRight size={17} /></Link>
          </div>
          <GhaniTrio />
        </div>
      </section>

      <section className="anatomy" aria-labelledby="anat-h">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <div>
              <p className="eyebrow">Read the pack</p>
              <h2 id="anat-h">Everything we want you to know, <em>printed on the front</em></h2>
            </div>
          </div>
          <PackAnatomy />
        </div>
      </section>

      <section className="makers" aria-labelledby="makers-h">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <div>
              <p className="eyebrow">Sharing our shelf</p>
              <h2 id="makers-h">Good things from <em>other makers</em></h2>
            </div>
            <p className="makers-say">Not everything here is ours. Where another maker’s name is on the product, it stays there.</p>
          </div>
          <div className="makers-grid">
            {makers.map((m, i) => {
              const p = pick(m.slug)[0]
              return (
                <Link key={m.slug} href={`/products/${m.slug}`} className="maker" data-reveal style={d(i)}>
                  <div className="maker-stage fit" data-tilt><Cutout product={p} sizes="(max-width: 700px) 70vw, 300px" /></div>
                  <span className="maker-by">{m.maker} · {m.place}</span>
                  <span className="maker-name">{p.name}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <Marquee />

      <section className="cta-band">
        <div className="wrap cta-in" data-reveal>
          <h2>Come and see the shelves <em>for yourself</em></h2>
          <div>
            <Link href="/contact" className="btn btn-gold btn-lg">Contact &amp; directions <ArrowRight size={18} /></Link>
            <Link href="/products" className="btn btn-ghost btn-lg">Browse all products</Link>
          </div>
        </div>
      </section>
    </>
  )
}
