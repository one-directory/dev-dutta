import Link from "next/link"
import { products } from "@/lib/products"

/** Slow band of shelf names in Kannada and English. Pauses on hover and focus. */
export function Marquee() {
  const items = products.filter((p) => p.kannada)
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {items.map((p) => (
        <li key={p.slug}>
          <Link href={`/products/${p.slug}`} tabIndex={hidden ? -1 : undefined}>
            <span lang="kn">{p.kannada}</span>
            <small>{p.name}</small>
          </Link>
        </li>
      ))}
    </ul>
  )
  return (
    <div className="marquee" aria-label="Products by their Kannada names">
      <div className="marquee-track">{row(false)}{row(true)}</div>
    </div>
  )
}
