import type { Product } from "@/lib/products"

type Props = {
  product: Product
  size?: "card" | "full"
  image?: string
  priority?: boolean
  className?: string
}

/** Product photo on the brand yellow. Falls back to a typeset label when no photo exists yet. */
export function ProductPhoto({ product, size = "card", image, priority, className = "" }: Props) {
  const slug = image ?? product.image
  if (!slug) {
    return (
      <div className={`photo photo-empty ${className}`} role="img" aria-label={product.name}>
        <img src="/brand/logo.png" alt="" className="photo-empty-mark" />
        <span className="photo-empty-name">{product.name}</span>
        {product.kannada && <span className="photo-empty-kn" lang="kn">{product.kannada}</span>}
      </div>
    )
  }
  const src = size === "card" ? `/products/${slug}-card.webp` : `/products/${slug}.webp`
  const [w, h] = size === "card" ? [760, 570] : [1400, 1050]
  return (
    <div className={`photo ${className}`}>
      <img
        src={src}
        alt={`${product.name} by Devadatta`}
        width={w}
        height={h}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
      />
    </div>
  )
}
