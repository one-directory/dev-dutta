"use client"

import Image from "next/image"
import { useRef, useState } from "react"
import { Maximize2, X, ZoomIn, ZoomOut } from "lucide-react"

type Img = { src: string; width: number; height: number; alt: string }

/** Large product photo with a full-screen viewer and click-to-zoom. */
export function ProductViewer({ img, children }: { img: Img; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [zoom, setZoom] = useState(false)
  const [origin, setOrigin] = useState("50% 50%")
  const open = () => { setZoom(false); ref.current?.showModal() }
  const close = () => ref.current?.close()

  return (
    <>
      <button type="button" className="viewer-trigger" onClick={open} aria-label={`Open a larger photo of ${img.alt}`}>
        {children}
        <span className="viewer-hint"><Maximize2 size={16} aria-hidden="true" /> View larger</span>
      </button>
      <dialog ref={ref} className="viewer" aria-label={img.alt} onClick={(e) => { if (e.target === ref.current) close() }} onClose={() => setZoom(false)}>
        <div className="viewer-top">
          <span>{img.alt}</span>
          <div>
            <button type="button" onClick={() => setZoom(!zoom)} aria-label={zoom ? "Zoom out" : "Zoom in"}>{zoom ? <ZoomOut size={20} /> : <ZoomIn size={20} />}</button>
            <button type="button" onClick={close} aria-label="Close" autoFocus><X size={22} /></button>
          </div>
        </div>
        <div
          className={`viewer-stage ${zoom ? "is-zoom" : ""}`}
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`)
            setZoom(!zoom)
          }}
          onMouseMove={(e) => {
            if (!zoom) return
            const r = e.currentTarget.getBoundingClientRect()
            setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`)
          }}
        >
          <Image src={img.src} width={img.width} height={img.height} alt={img.alt} sizes="(max-width: 900px) 92vw, 70vh" quality={90} style={{ transformOrigin: origin }} />
        </div>
        <p className="viewer-foot">Tap the photo to zoom. Press Esc or tap outside to close.</p>
      </dialog>
    </>
  )
}
