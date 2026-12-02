import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Cutout } from "./cutout"
import { getCategory, type Product } from "@/lib/products"

type Props = { product: Product; showCategory?: boolean; tone?: string; sizes?: string; style?: React.CSSProperties }

export function ProductCard({ product, showCategory = true, tone = "ivory", sizes = "(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 280px", style }: Props) {
  return (
    <Link href={`/products/${product.slug}`} className="pcard" style={style}>
      <div className={`pcard-stage stage-${tone} fit`}>
        <Cutout product={product} sizes={sizes} />
        {product.pack && <span className="pcard-pack">{product.pack}</span>}
      </div>
      <div className="pcard-body">
        {showCategory && <span className="pcard-cat">{getCategory(product.category).name}</span>}
        <h3 className="pcard-name">{product.name}</h3>
        {product.kannada && <span className="pcard-kn" lang="kn">{product.kannada}</span>}
        <span className="pcard-cta">View product <ArrowUpRight size={15} aria-hidden="true" /></span>
      </div>
    </Link>
  )
}
