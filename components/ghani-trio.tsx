import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { pick } from "@/lib/products"
import { Cutout } from "./cutout"

export function GhaniTrio() {
  return (
    <div className="oils-trio">
      {pick("gingelly-oil", "coconut-oil", "groundnut-oil").map((p, i) => (
        <Link key={p.slug} href={`/products/${p.slug}`} className="trio" data-reveal style={{ ["--d" as string]: i }}>
          <div className="trio-stage fit" data-tilt>
            <Cutout product={p} sizes="(max-width: 700px) 30vw, 220px" />
          </div>
          <span className="trio-kn" lang="kn">{p.kannada}</span>
          <span className="trio-name">{p.name} <ArrowUpRight size={15} aria-hidden="true" /></span>
        </Link>
      ))}
    </div>
  )
}
