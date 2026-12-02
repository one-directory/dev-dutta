import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { Product } from "@/lib/products"
import { Cutout } from "./cutout"

export function RemedyList({ items }: { items: Product[] }) {
  return (
    <ul className="rem-list">
      {items.map((p) => (
        <li key={p.slug} data-reveal>
          <Link href={`/products/${p.slug}`} className="rem">
            <span className="rem-thumb fit"><Cutout product={p} sizes="80px" alt="" /></span>
            <span className="rem-body">
              <span className="rem-name">{p.name}{p.kannada && <small lang="kn">{p.kannada}</small>}</span>
              <span className="rem-use">{(p.uses ?? p.benefits ?? [p.intro]).slice(0, 2).join(" · ")}</span>
              {p.note && <span className="rem-note">Label note: {p.note}</span>}
            </span>
            <ArrowUpRight className="rem-arrow" size={18} aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  )
}
