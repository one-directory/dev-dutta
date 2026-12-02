import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { getCategory, pick, productsIn } from "@/lib/products"
import { shelfHref, shelfOrder, shelves } from "@/lib/shelves"
import { Cutout } from "./cutout"

export function Mosaic() {
  return (
    <div className="mosaic">
      {shelfOrder.map((id, i) => {
        const c = getCategory(id)
        return (
          <Link key={id} href={shelfHref(id)} className={`tile tile-${id} tone-${shelves[id].tone}`} data-reveal style={{ ["--d" as string]: i }}>
            <div className="tile-copy">
              <span className="tile-n">{String(i + 1).padStart(2, "0")} <i aria-hidden="true" /> {productsIn(id).length} products</span>
              <h3>{c.name}</h3>
              <p>{c.short}</p>
              <span className="tile-go">Open the shelf <ArrowRight size={16} aria-hidden="true" /></span>
            </div>
            <div className="tile-art" aria-hidden="true">
              {pick(...shelves[id].stage).map((p, j) => (
                <div key={p.slug} className={`tile-p tile-p${j} fit`}>
                  <Cutout product={p} sizes={id === "oils" ? "(max-width: 700px) 32vw, 240px" : "(max-width: 700px) 30vw, 170px"} alt="" />
                </div>
              ))}
            </div>
          </Link>
        )
      })}
    </div>
  )
}
