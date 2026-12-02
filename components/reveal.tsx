"use client"

import { usePathname } from "next/navigation"
import { useEffect } from "react"

/**
 * Adds `is-in` to every [data-reveal] element as it scrolls into view.
 * Content is fully visible without JavaScript; the hidden start state only applies once `html.js` is set.
 */
export function RevealRoot() {
  const pathname = usePathname()
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)"))
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("is-in"))
      return
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target) }
      }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])

  // Gentle depth on elements marked [data-parallax]
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"))
    if (!els.length) return
    let raf = 0
    const tick = () => {
      raf = 0
      const vh = window.innerHeight
      els.forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.bottom < -200 || r.top > vh + 200) return
        const k = Number(el.dataset.parallax) || 0.06
        el.style.setProperty("--py", `${((r.top + r.height / 2 - vh / 2) * -k).toFixed(1)}px`)
      })
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(tick) }
    tick()
    window.addEventListener("scroll", on, { passive: true })
    window.addEventListener("resize", on)
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf) }
  }, [pathname])
  return null
}
