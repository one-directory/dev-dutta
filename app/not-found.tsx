import Link from "next/link"
import { Ornament } from "@/components/icons"

export default function NotFound() {
  return (
    <section className="nf">
      <div className="wrap nf-in">
        <Ornament className="nf-orn" />
        <h1>This shelf is empty.</h1>
        <p>The page you were looking for isn’t here. It may have moved, or the product may no longer be listed.</p>
        <div className="nf-act">
          <Link href="/products" className="btn btn-ink">Browse all products</Link>
          <Link href="/" className="btn btn-line">Back to home</Link>
        </div>
      </div>
    </section>
  )
}
