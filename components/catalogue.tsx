"use client"

import { useMemo, useRef, useState } from "react"
import { Search, X } from "lucide-react"
import { categories, products, type CategoryId } from "@/lib/products"
import { ProductCard } from "./product-card"
import { site, waLink } from "@/lib/site"

type Filter = CategoryId | "all"

export function Catalogue({ initial }: { initial: Filter }) {
  const [filter, setFilter] = useState<Filter>(initial)
  const [query, setQuery] = useState("")
  const gridRef = useRef<HTMLDivElement>(null)

  const choose = (f: Filter) => {
    setFilter(f)
    window.history.replaceState(null, "", f === "all" ? "/products" : `/products?c=${f}`)
  }

  const q = query.trim().toLowerCase()
  const list = useMemo(
    () => products.filter((p) => {
      if (filter !== "all" && p.category !== filter) return false
      if (!q) return true
      return [p.name, p.kannada, p.intro, p.pack, ...(p.benefits ?? []), ...(p.uses ?? [])].join(" ").toLowerCase().includes(q)
    }),
    [filter, q],
  )
  const active = categories.find((c) => c.id === filter)
  const count = (id: Filter) => (id === "all" ? products.length : products.filter((p) => p.category === id).length)

  return (
    <>
      <div className="cbar">
        <div className="wrap cbar-in">
          <div className="tabs" role="tablist" aria-label="Filter by shelf">
            {(["all", ...categories.map((c) => c.id)] as Filter[]).map((id) => (
              <button
                key={id}
                role="tab"
                aria-selected={filter === id}
                className={filter === id ? "tab is-on" : "tab"}
                onClick={() => choose(id)}
              >
                {id === "all" ? "Everything" : categories.find((c) => c.id === id)!.name}
                <sup>{count(id)}</sup>
              </button>
            ))}
          </div>
          <label className="srch">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">Search products</span>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name, use or Kannada" />
            {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X size={16} /></button>}
          </label>
        </div>
      </div>

      <div className="wrap cat-main">
        <div className="cat-meta">
          <p className="cat-count" aria-live="polite">
            <strong>{list.length}</strong> {list.length === 1 ? "product" : "products"}
            {active ? <> on the {active.name} shelf</> : null}
            {q && <> matching “{query.trim()}”</>}
          </p>
          {active && !q && <p className="cat-blurb">{active.blurb}</p>}
        </div>
        {list.length > 0 ? (
          <div className="pgrid" ref={gridRef} key={`${filter}|${q}`}>
            {list.map((p, i) => (
              <ProductCard key={p.slug} product={p} showCategory={filter === "all"} style={{ ["--i" as string]: Math.min(i, 12) }} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <p className="empty-h">Nothing on the shelf matches “{query.trim()}”.</p>
            <p>We may still stock it. Ask us and we will tell you.</p>
            <div className="empty-act">
              <button className="btn btn-line" onClick={() => { setQuery(""); choose("all") }}>Show all products</button>
              <a className="btn btn-wa" href={waLink(`Hello Devadatta, do you have ${query.trim()}?`)} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
              <a className="btn btn-line" href={`tel:${site.phones[0].tel}`}>Call the shop</a>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
