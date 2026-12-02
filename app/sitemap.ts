import type { MetadataRoute } from "next"
import { categories, products } from "@/lib/products"
import { site } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/products`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    ...["shelves", "about", "contact"].map((s) => ({ url: `${site.url}/${s}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...categories.map((c) => ({ url: `${site.url}/shelves/${c.id}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 })),
    ...products.map((p) => ({ url: `${site.url}/products/${p.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
  ]
}
