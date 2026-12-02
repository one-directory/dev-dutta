"use client"

import Image from "next/image"
import { useState } from "react"
import { cutoutSize } from "@/lib/cutouts"

const points = [
  { x: 24, y: 39, title: "Our name on it", text: "Devadatta, with the Faith & Fact mark." },
  { x: 82, y: 48.5, title: "What it is", text: "The product named plainly: organic turmeric." },
  { x: 36, y: 58, title: "What it is for", text: "This label lists pooja, medicine and cooking." },
  { x: 52, y: 69.5, title: "Who to call", text: "Shastri Circle, Sullia, with a phone number that reaches the shop." },
  { x: 83, y: 74.5, title: "How much", text: "Net weight printed on the front: 100 g on this pack." },
  { x: 54, y: 82, title: "How fresh", text: "The date written on the pack, and best before six months." },
]

/** Tap a point on a real pack to read what that part of the label tells you. */
export function PackAnatomy() {
  const [on, setOn] = useState(0)
  const [w, h] = cutoutSize["organic-turmeric-powder"]
  return (
    <div className="anat">
      <div className="anat-pack" data-reveal>
        <Image src="/products/tight/organic-turmeric-powder.webp" width={w} height={h} alt="A pack of Devadatta organic turmeric" sizes="(max-width: 900px) 86vw, 440px" />
        {points.map((p, i) => (
          <button
            key={p.title}
            type="button"
            className={on === i ? "dotb is-on" : "dotb"}
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            onClick={() => setOn(i)}
            onMouseEnter={() => setOn(i)}
            aria-label={p.title}
            aria-pressed={on === i}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <ol className="anat-list">
        {points.map((p, i) => (
          <li key={p.title} data-reveal style={{ ["--d" as string]: i }}>
            <button type="button" className={on === i ? "is-on" : ""} onClick={() => setOn(i)} onMouseEnter={() => setOn(i)} aria-pressed={on === i}>
              <span className="anat-n">{i + 1}</span>
              <span><strong>{p.title}</strong><span className="anat-t">{p.text}</span></span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}
