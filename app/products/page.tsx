import type { Metadata } from "next"
import { Catalogue } from "@/components/catalogue"
import { Cutout } from "@/components/cutout"
import { categories, pick, products, type CategoryId } from "@/lib/products"

export const metadata: Metadata = {
  title: "All products",
  description: "Ghani oils, wellness seeds and powders, turmeric, toor dal and jaggery, pooja essentials and Ayurvedic thailas from Devadatta, Sullia.",
  alternates: { canonical: "/products" },
}

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const { c } = await searchParams
  const initial = categories.some((x) => x.id === c) ? (c as CategoryId) : "all"
  const shelf = pick("groundnut-oil", "nithya-pooja-dupam", "organic-turmeric-powder", "coconut-oil")
  return (
    <>
      <section className="chead">
        <div className="wrap chead-in">
          <div className="chead-copy">
            <p className="eyebrow">The Devadatta collection</p>
            <h1>Everything on <em>our shelves</em></h1>
            <p className="chead-lede">
              {products.length} products across five shelves. Open any one for its uses, pack size and label notes, then call or WhatsApp the shop to order.
            </p>
          </div>
          <div className="chead-art" aria-hidden="true">
            {shelf.map((p, i) => <div key={p.slug} className={`chead-p chead-p${i}`}><Cutout product={p} sizes="160px" priority alt="" /></div>)}
          </div>
        </div>
      </section>
      <Catalogue key={initial} initial={initial} />
    </>
  )
}
