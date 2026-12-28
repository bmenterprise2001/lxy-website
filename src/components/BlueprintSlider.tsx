import { useCallback, useRef, useState } from 'react'
import { GripVertical, MoveHorizontal } from 'lucide-react'

export default function BlueprintSlider() {
  const stageRef = useRef<HTMLDivElement>(null)
  const draggingRef = useRef(false)
  const [pos, setPos] = useState(50)

  const updateFromClientX = useCallback((clientX: number) => {
    const stage = stageRef.current
    if (!stage) return
    const rect = stage.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.max(2, Math.min(98, pct)))
  }, [])

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    updateFromClientX(e.clientX)
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return
    updateFromClientX(e.clientX)
  }

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setPos((p) => Math.max(2, p - 5))
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      setPos((p) => Math.min(98, p + 5))
    } else if (e.key === 'Home') {
      e.preventDefault()
      setPos(2)
    } else if (e.key === 'End') {
      e.preventDefault()
      setPos(98)
    }
  }

  return (
    <section id="blueprint" className="section-velvet border-b border-[#D4AF78]/25 text-alabaster">
      <div className="mx-auto max-w-[1760px] px-5 py-20 sm:px-10 sm:py-28">
        <div className="flex flex-col gap-4 border-b border-[#D4AF78]/25 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-copper">05 / FROM LINE TO LIFE</p>
            <h2 className="mt-4 font-serif text-[clamp(2.6rem,5.4vw,5.2rem)] leading-[0.98] text-alabaster">
              Blueprint <span className="italic text-copper">→</span> Finished Interior
            </h2>
          </div>
          <p className="eyebrow flex items-center gap-2 text-alabaster/55">
            <MoveHorizontal className="h-4 w-4 text-copper" />
            DRAG THE DIVIDER TO COMPARE
          </p>
        </div>

        <div
          ref={stageRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          style={{ ['--pos' as string]: `${pos}%` }}
          className="bp-stage relative mt-10 aspect-[4/3] w-full cursor-ew-resize overflow-hidden border border-[#D4AF78]/25 bg-[#0E2233] sm:aspect-[16/9]"
          aria-label="Comparison slider between architectural blueprint and finished interior"
        >
          {/* Right / base layer: finished luxury interior */}
          <img
            src="/images/blueprint-finished.jpg"
            alt="Finished luxury interior designed by LXY Studio"
            loading="lazy"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Left layer: CAD blueprint clipped by divider position */}
          <div className="bp-blueprint absolute inset-0">
            <img
              src="/images/blueprint-plan.svg"
              alt="Architectural CAD floor plan with technical grid and elevation callouts"
              loading="lazy"
              draggable={false}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Labels */}
          <div className="pointer-events-none absolute left-3 top-3 max-w-[48%] border border-[#7FB0D4]/60 bg-[#0E2233]/85 px-2.5 py-2 backdrop-blur-sm sm:left-6 sm:top-6 sm:max-w-none sm:px-3">
            <p className="eyebrow text-[#DCEEF9]">ARCHITECTURAL CAD</p>
            <p className="eyebrow mt-1 text-[#8FB9D6]">F.L. +3.200 M · W-01 2400mm · SCALE 1:50</p>
          </div>
          <div className="pointer-events-none absolute bottom-4 right-4 border border-white/30 bg-obsidian/75 px-3 py-2 backdrop-blur-sm sm:bottom-auto sm:right-6 sm:top-6">
            <p className="eyebrow text-alabaster">FINISHED INTERIOR</p>
            <p className="eyebrow mt-1 text-brass">LXY STUDIO &amp; CONSTRUCTION</p>
          </div>

          {/* Copper divider + accessible handle */}
          <div className="bp-handle pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2">
            <div className="h-full w-[2px] bg-copper shadow-[0_0_20px_rgba(212,175,120,0.75)]" />
            <button
              type="button"
              onKeyDown={onKeyDown}
              role="slider"
              aria-label="Blueprint to finished interior comparison"
              aria-valuemin={2}
              aria-valuemax={98}
              aria-valuenow={Math.round(pos)}
              className="pointer-events-auto absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-alabaster bg-copper text-obsidian shadow-[0_8px_30px_rgba(0,0,0,0.5)] focus:outline-none focus:ring-4 focus:ring-copper/40"
            >
              <GripVertical className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#D4AF78]/25 pt-5">
          <p className="eyebrow text-alabaster/50">01 — TECHNICAL DRAWING · 02 — BUILT REALITY</p>
          <p className="eyebrow text-copper">EVERY DETAIL DRAWN BEFORE IT IS BUILT</p>
        </div>
      </div>
    </section>
  )
}
