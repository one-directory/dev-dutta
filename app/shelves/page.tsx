import type { Metadata } from "next"
import { Marquee } from "@/components/marquee"
import { Mosaic } from "@/components/mosaic"
import { SplitText } from "@/components/split-text"
import { products } from "@/lib/products"

export const metadata: Metadata = {
  title: "Shop by shelf",
  description: "Five shelves at Devadatta, Sullia: oils, pooja essentials, wellness, kitchen and pantry, and Ayurvedic and home care.",
  alternates: { canonical: "/shelves" },
}

export default function Shelves() {
  return (
    <>
      <section className="phero phero-ivory phero-slim">
        <div className="wrap">
          <p className="eyebrow hero-in" style={{ ["--d" as string]: 0 }}>Shop by shelf</p>
          <h1><SplitText lead="Five shelves," em="one counter." start={1} /></h1>
          <p className="phero-lede hero-in" style={{ ["--d" as string]: 4 }}>{products.length} products, arranged the way you would look for them in the shop.</p>
        </div>
      </section>
      <section className="shelves shelves-page"><div className="wrap"><Mosaic /></div></section>
      <Marquee />
    </>
  )
}
