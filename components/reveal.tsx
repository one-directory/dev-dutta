"use client"

import { usePathname, useSearchParams } from "next/navigation"
import { Suspense, useEffect } from "react"

function Motion() {
  const pathname = usePathname()
  const params = useSearchParams()

  /* Scroll reveals. Content is fully visible without JavaScript. */
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const io =
      !reduce && "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io!.unobserve(e.target) } }),
            { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
          )
        : null
    const watch = () =>
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)").forEach((el) => (io ? io.observe(el) : el.classList.add("is-in")))
    watch()
    const mo = new MutationObserver(watch)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => { io?.disconnect(); mo.disconnect() }
  }, [pathname, params])

  /* Depth on scroll, and a gentle lean toward the pointer. */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let raf = 0
    const tick = () => {
      raf = 0
      const vh = window.innerHeight
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.bottom < -200 || r.top > vh + 200) return
        const k = Number(el.dataset.parallax) || 0.06
        el.style.setProperty("--py", `${((r.top + r.height / 2 - vh / 2) * -k).toFixed(1)}px`)
      })
      const max = document.documentElement.scrollHeight - vh
      document.documentElement.style.setProperty("--scroll", max > 0 ? (window.scrollY / max).toFixed(4) : "0")
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick) }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      const el = (e.target as Element).closest?.<HTMLElement>("[data-tilt]")
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
      el.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
    }
    const onOut = (e: PointerEvent) => {
      const el = (e.target as Element).closest?.<HTMLElement>("[data-tilt]")
      if (el && !el.contains(e.relatedTarget as Node)) { el.style.setProperty("--mx", "0"); el.style.setProperty("--my", "0") }
    }
    tick()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    document.addEventListener("pointermove", onMove, { passive: true })
    document.addEventListener("pointerout", onOut, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      document.removeEventListener("pointermove", onMove)
      document.removeEventListener("pointerout", onOut)
      cancelAnimationFrame(raf)
    }
  }, [pathname])

  return <span className="progress" aria-hidden="true" />
}

export function RevealRoot() {
  return <Suspense fallback={null}><Motion /></Suspense>
}
