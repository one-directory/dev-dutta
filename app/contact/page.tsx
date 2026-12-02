import type { Metadata } from "next"
import { MapPin, Phone, Plus } from "lucide-react"
import { site, waLink } from "@/lib/site"
import { OrderBuilder } from "@/components/order-builder"
import { OrderSteps } from "@/components/order-steps"
import { SplitText } from "@/components/split-text"
import { Visit } from "@/components/visit"
import { WhatsAppIcon } from "@/components/icons"

export const metadata: Metadata = {
  title: "Contact & order",
  description: `Call or WhatsApp Devadatta at ${site.phones[0].display}, build your order list, or visit the shop at Shastri Circle, Sullia.`,
  alternates: { canonical: "/contact" },
}

const d = (n: number) => ({ ["--d" as string]: n }) as React.CSSProperties

const faq = [
  ["Can I pay or order online?", "There is no online checkout. Send your list on WhatsApp or call, and the shop confirms it with you."],
  ["How do I know the price?", "Prices and pack sizes are confirmed by the shop when you enquire."],
  ["Where do I collect my order?", `From the shop at ${site.address.street}, ${site.address.town}. If you can’t come in, ask us how we can get it to you.`],
  ["What if I can’t find a product here?", "Ask anyway. Write it in the note on your list, or call us."],
]

export default function Contact() {
  return (
    <>
      <section className="phero phero-ivory">
        <div className="wrap">
          <p className="eyebrow hero-in" style={d(0)}>Contact</p>
          <h1><SplitText lead="Talk to" em="the shop." start={1} /></h1>
          <p className="phero-lede hero-in" style={d(4)}>A phone call or a WhatsApp message reaches us directly. Pick whichever is easier for you.</p>
          <div className="reach">
            <a className="reach-card reach-wa hero-in" style={d(5)} href={waLink("Hello Devadatta, I have a question.")} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={30} />
              <span>WhatsApp</span>
              <strong>{site.phones[0].display}</strong>
            </a>
            {site.phones.map((p, i) => (
              <a key={p.tel} className="reach-card hero-in" style={d(6 + i)} href={`tel:${p.tel}`}>
                <Phone size={28} aria-hidden="true" />
                <span>{i === 0 ? "Call the shop" : "Second number"}</span>
                <strong>{p.display}</strong>
              </a>
            ))}
            <a className="reach-card hero-in" style={d(8)} href={site.mapsLink} target="_blank" rel="noopener noreferrer">
              <MapPin size={28} aria-hidden="true" />
              <span>Get directions</span>
              <strong>{site.address.street}</strong>
            </a>
          </div>
        </div>
      </section>

      <section className="builder" id="order" aria-labelledby="ob-h">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <div>
              <p className="eyebrow">Make your list</p>
              <h2 id="ob-h">Pick your products, <em>send one message</em></h2>
            </div>
          </div>
          <OrderBuilder />
        </div>
      </section>

      <section className="order" aria-labelledby="steps-h">
        <div className="wrap">
          <div className="order-head" data-reveal>
            <p className="eyebrow">How to order</p>
            <h2 id="steps-h">Three simple steps. <em>No cart, no checkout.</em></h2>
          </div>
          <OrderSteps />
        </div>
      </section>

      <Visit />

      <section className="faq" aria-labelledby="faq-h">
        <div className="wrap faq-grid">
          <h2 id="faq-h" data-reveal>Good to <em>know</em></h2>
          <div>
            {faq.map(([q, a], i) => (
              <details key={q} data-reveal style={d(i)}>
                <summary>{q}<Plus size={20} aria-hidden="true" /></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
