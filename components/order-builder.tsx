"use client"

import Image from "next/image"
import { useState } from "react"
import { Minus, Phone, Plus, Search, X } from "lucide-react"
import { categories, getProduct, products, type CategoryId } from "@/lib/products"
import { site, waLink } from "@/lib/site"
import { cutout } from "@/lib/media"
import { WhatsAppIcon } from "./icons"

/** Collect several products and quantities, then send the whole list to the shop as one WhatsApp message. */
export function OrderBuilder() {
  const [shelf, setShelf] = useState<CategoryId>("oils")
  const [query, setQuery] = useState("")
  const [list, setList] = useState<Record<string, number>>({})
  const [name, setName] = useState("")
  const [note, setNote] = useState("")

  const q = query.trim().toLowerCase()
  const shown = products.filter((p) => (q ? `${p.name} ${p.kannada ?? ""}`.toLowerCase().includes(q) : p.category === shelf))
  const chosen = Object.entries(list).map(([slug, qty]) => ({ p: getProduct(slug)!, qty }))
  const set = (slug: string, qty: number) =>
    setList((l) => {
      const next = { ...l }
      if (qty <= 0) delete next[slug]
      else next[slug] = Math.min(qty, 99)
      return next
    })

  const message = [
    "Hello Devadatta, I would like to order:",
    ...chosen.map(({ p, qty }) => `• ${p.name}${p.pack ? ` (${p.pack} pack)` : ""} × ${qty}`),
    ...(note.trim() ? ["", note.trim()] : []),
    "",
    "Please tell me the price and availability.",
    ...(name.trim() ? [`Name: ${name.trim()}`] : []),
  ].join("\n")

  return (
    <div className="ob">
      <div className="ob-pick">
        <div className="ob-tools">
          <div className="ob-shelves" role="group" aria-label="Choose a shelf">
            {categories.map((c) => (
              <button key={c.id} type="button" className={!q && shelf === c.id ? "is-on" : ""} aria-pressed={!q && shelf === c.id} onClick={() => { setShelf(c.id); setQuery("") }}>
                {c.name}
              </button>
            ))}
          </div>
          <label className="srch ob-srch">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">Find a product to add</span>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find a product" />
          </label>
        </div>
        <ul className="ob-items" key={q || shelf}>
          {shown.map((p, i) => {
            const c = cutout(p)
            const qty = list[p.slug] ?? 0
            return (
              <li key={p.slug} className={qty ? "is-in-list" : ""} style={{ ["--i" as string]: Math.min(i, 10) }}>
                <span className="ob-thumb"><Image src={c.src} width={c.width} height={c.height} alt="" sizes="64px" /></span>
                <span className="ob-name">{p.name}<small>{[p.kannada, p.pack].filter(Boolean).map((t, k) => <span key={k} lang={t === p.kannada ? "kn" : undefined}>{t}</span>)}</small></span>
                {qty === 0 ? (
                  <button type="button" className="ob-add" onClick={() => set(p.slug, 1)} aria-label={`Add ${p.name}`}><Plus size={17} /> Add</button>
                ) : (
                  <span className="ob-qty">
                    <button type="button" onClick={() => set(p.slug, qty - 1)} aria-label={`One less ${p.name}`}><Minus size={16} /></button>
                    <output aria-live="polite">{qty}</output>
                    <button type="button" onClick={() => set(p.slug, qty + 1)} aria-label={`One more ${p.name}`}><Plus size={16} /></button>
                  </span>
                )}
              </li>
            )
          })}
          {shown.length === 0 && <li className="ob-none">No product by that name. Add it in the note and ask us.</li>}
        </ul>
      </div>

      <div className="ob-slip">
        <p className="ob-slip-h">Your list</p>
        {chosen.length === 0 ? (
          <p className="ob-empty">Add products from the shelf. They will appear here, ready to send.</p>
        ) : (
          <ul className="ob-chosen">
            {chosen.map(({ p, qty }) => (
              <li key={p.slug}>
                <span>{p.name}{p.pack && <small>{p.pack}</small>}</span>
                <span className="ob-x">× {qty}</span>
                <button type="button" onClick={() => set(p.slug, 0)} aria-label={`Remove ${p.name}`}><X size={16} /></button>
              </li>
            ))}
          </ul>
        )}
        <label className="ob-field">Your name <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Optional" autoComplete="name" /></label>
        <label className="ob-field">Anything else <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} placeholder="Optional: quantity details, pickup time, other items" /></label>
        {chosen.length === 0 && !note.trim() ? (
          <button type="button" className="btn btn-wa btn-lg" disabled><WhatsAppIcon /> Send on WhatsApp</button>
        ) : (
          <a className="btn btn-wa btn-lg" href={waLink(message)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Send on WhatsApp</a>
        )}
        <a className="btn btn-line" href={`tel:${site.phones[0].tel}`}><Phone size={17} /> Or call {site.phones[0].display}</a>
        <p className="ob-fine">This sends a message to the shop. Nothing is charged and nothing is ordered until the shop confirms.</p>
      </div>
    </div>
  )
}
