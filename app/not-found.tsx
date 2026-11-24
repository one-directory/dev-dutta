import Link from "next/link"

export default function NotFound() {
  return (
    <section className="page-head page-404">
      <div className="wrap">
        <h1>That page isn’t on our shelves.</h1>
        <p>It may have moved. Everything we stock is listed on the products page.</p>
        <Link href="/products" className="btn btn-ink">Browse products</Link>
      </div>
    </section>
  )
}
