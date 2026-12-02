import { cutoutSize } from "./cutouts"
import type { Product } from "./products"

/** Tight, transparent product cutout (no background, no shadow). */
export function cutout(product: Product) {
  const slug = product.image ?? product.slug
  const [width, height] = cutoutSize[slug] ?? [800, 1000]
  return { src: `/products/tight/${slug}.webp`, width, height }
}

/** Framed share image used for Open Graph cards. */
export const shareImage = (product: Product) =>
  product.image ? (product.cutout ? `/products/og/${product.image}.jpg` : `/products/${product.image}.webp`) : "/products/og/home.jpg"

/** WhatsApp message that already names the product, so the shop knows what is being asked about. */
export function enquiryText(product: Product, url: string) {
  const lines = [`Hello Devadatta, I would like to order ${product.name}${product.kannada ? ` (${product.kannada})` : ""}.`]
  if (product.pack) lines.push(`Pack size shown on your website: ${product.pack}.`)
  lines.push("Could you please tell me the price and availability?", url)
  return lines.join("\n")
}
