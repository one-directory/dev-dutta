import Link from "next/link"
import Image from "next/image"

export function Logo({ tone = "dark", compact = false }: { tone?: "dark" | "light"; compact?: boolean }) {
  return (
    <Link href="/" className={`logo logo-${tone}${compact ? " logo-compact" : ""}`} aria-label="Devadatta, home">
      <span className="logo-seal">
        <Image src="/brand/logo-mark.png" alt="" width={512} height={520} sizes="52px" priority />
      </span>
      <span className="logo-words">
        <span className="logo-name">Devadatta</span>
        <span className="logo-sub">Oil &amp; Flour Mill · Sullia</span>
      </span>
    </Link>
  )
}
