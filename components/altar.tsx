import Link from "next/link"
import { pick } from "@/lib/products"
import { Cutout } from "./cutout"

export function Altar() {
  const stage = pick("organic-camphor-tablet", "himalayan-vedic-dhoop", "nithya-pooja-dupam", "kum-kum", "vaishnavi-dhoop-sticks")
  return (
    <div className="altar">
      <div className="altar-glow" aria-hidden="true" />
      {stage.map((p, i) => (
        <Link key={p.slug} href={`/products/${p.slug}`} className={`altar-p altar-p${i}`} data-reveal style={{ ["--d" as string]: Math.abs(2 - i) }}>
          <span className="altar-img fit"><Cutout product={p} sizes="(max-width: 700px) 36vw, 240px" /></span>
          <span className="altar-name">{p.name}</span>
        </Link>
      ))}
      <div className="altar-plinth" aria-hidden="true" />
    </div>
  )
}
