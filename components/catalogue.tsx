"use client"

import { useMemo, useState } from "react"
import { Search, X } from "lucide-react"
import { categories, products, type CategoryId } from "@/lib/products"
import { ProductCard } from "./product-card"

type Filter = CategoryId | "all"

export function Catalogue({ initial }: { initial: Filter }) {
  const [filter, setFilter] = useState<Filter>(initial)
  const [query, setQuery] = useState("")

  const choose = (f: Filter) => {
    setFilter(f)
    const url = f === "all" ? "/products" : `/products?c=${f}`
    window.history.replaceState(null, "", url)
  }

  const q = query.trim().toLowerCase()
  const list = useMemo(
    () =>
      products.filter((p) => {
        if (filter !== "all" && p.category !== filter) return false
        if (!q) return true
        return [p.name, p.kannada, p.intro, ...(p.benefits ?? []), ...(p.uses ?? [])].join(" ").toLowerCase().includes(q)
      }),
    [filter, q],
  )
  const active = categories.find((c) => c.id === filter)

  return (
    <>
      <div className="cat-bar">
        <div className="wrap cat-bar-inner">
          <div className="chips" role="group" aria-label="Filter by shelf">
            <button className={filter === "all" ? "chip on" : "chip"} onClick={() => choose("all")} aria-pressed={filter === "all"}>
              Everything <span>{products.length}</span>
            </button>
            {categories.map((c) => (
              <button key={c.id} className={filter === c.id ? "chip on" : "chip"} onClick={() => choose(c.id)} aria-pressed={filter === c.id}>
                {c.name} <span>{products.filter((p) => p.category === c.id).length}</span>
              </button>
            ))}
          </div>
          <label className="search">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">Search products</span>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search, e.g. “hair”, “camphor”" />
            {query && <button onClick={() => setQuery("")} aria-label="Clear search"><X size={16} /></button>}
          </label>
        </div>
      </div>

      <div className="wrap cat-body">
        {active && !q && <p className="cat-blurb">{active.blurb}</p>}
        <p className="cat-count" aria-live="polite">
          {list.length} {list.length === 1 ? "product" : "products"}
          {q && <> matching “{query.trim()}”</>}
        </p>
        {list.length > 0 ? (
          <div className="grid-4">
            {list.map((p) => <ProductCard key={p.slug} product={p} showCategory={filter === "all"} />)}
          </div>
        ) : (
          <div className="empty">
            <p>Nothing on this shelf matches that. We may still have it — just ask us.</p>
            <button className="btn btn-line" onClick={() => { setQuery(""); choose("all") }}>Show everything</button>
          </div>
        )}
      </div>
    </>
  )
}
