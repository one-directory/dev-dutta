import Link from "next/link"
import { Phone } from "lucide-react"
import { site } from "@/lib/site"

export function OrderSteps() {
  const d = (n: number) => ({ ["--d" as string]: n }) as React.CSSProperties
  return (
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
        <p>Tell us the product and how much you need. The website can write the WhatsApp message for you.</p>
        <a href={`tel:${site.phones[0].tel}`} className="step-phone"><Phone size={20} aria-hidden="true" /> {site.phones[0].display}</a>
      </li>
      <li data-reveal style={d(2)}>
        <span className="step-n">3</span>
        <h3>Confirm with the shop</h3>
        <p>We tell you the price and whether it’s in stock. Collect it from Shastri Circle, or ask how we can get it to you.</p>
      </li>
    </ol>
  )
}
