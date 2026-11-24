import Link from "next/link"

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link href="/" className={`logo logo-${tone}`} aria-label="Devadatta — home">
      <img src="/brand/logo.png" alt="" width={46} height={46} />
      <span className="logo-words">
        <span className="logo-name">Devadatta</span>
        <span className="logo-sub">Oil &amp; Flour Mill · Sullia</span>
      </span>
    </Link>
  )
}
