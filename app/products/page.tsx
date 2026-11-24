import type { Metadata } from "next"
import { Catalogue } from "@/components/catalogue"
import { categories, type CategoryId } from "@/lib/products"

export const metadata: Metadata = {
  title: "All products",
  description: "Oils, wellness powders, spices and flours, pooja essentials and Ayurvedic thailas from Devadatta, Sullia.",
}

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const { c } = await searchParams
  const initial = categories.some((x) => x.id === c) ? (c as CategoryId) : "all"
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>The Devadatta shelves</h1>
          <p>Tap any product for its benefits and uses, then call or WhatsApp us to order.</p>
        </div>
      </section>
      <Catalogue key={initial} initial={initial} />
    </>
  )
}
