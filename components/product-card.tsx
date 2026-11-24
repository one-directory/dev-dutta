import Link from "next/link"
import { getCategory, type Product } from "@/lib/products"
import { ProductPhoto } from "./product-photo"

export function ProductCard({ product, showCategory = false }: { product: Product; showCategory?: boolean }) {
  return (
    <Link href={`/products/${product.slug}`} className="card">
      <ProductPhoto product={product} />
      <div className="card-label">
        {showCategory && <span className="card-cat">{getCategory(product.category).name}</span>}
        <h3 className="card-name">{product.name}</h3>
        {product.kannada && <span className="card-kn" lang="kn">{product.kannada}</span>}
        <p className="card-intro">{product.intro}</p>
      </div>
    </Link>
  )
}
