import Image from "next/image"
import { cutout } from "@/lib/media"
import type { Product } from "@/lib/products"

type Props = { product: Product; sizes: string; priority?: boolean; className?: string; alt?: string }

/** A product standing on the page: transparent cutout, sized by its real proportions, no layout shift. */
export function Cutout({ product, sizes, priority, className = "", alt }: Props) {
  const c = cutout(product)
  return (
    <Image
      src={c.src}
      width={c.width}
      height={c.height}
      sizes={sizes}
      priority={priority}
      alt={alt ?? `${product.name}${product.pack ? `, ${product.pack} pack` : ""}`}
      className={`cutout ${className}`}
    />
  )
}

/** A fixed-shape stage that seats any product on the same floor line. */
export function Stage({ product, sizes, priority, tone = "ivory", className = "" }: Props & { tone?: "ivory" | "sand" | "sage" | "gold" | "night" }) {
  return (
    <div className={`stage stage-${tone} ${className}`}>
      <Cutout product={product} sizes={sizes} priority={priority} />
    </div>
  )
}
