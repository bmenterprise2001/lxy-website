import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, X } from 'lucide-react'
import { ONGOING_PROJECT, ONGOING_RENDERS, type OngoingRender } from '../data/site'

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI']

const CHAPTERS = [
  { id: 'all', label: 'All 16', match: () => true },
  { id: 'foyer', label: 'Foyer', match: (r: OngoingRender) => r.zone === 'Foyer' },
  { id: 'living', label: 'Living', match: (r: OngoingRender) => r.zone === 'Living' },
  { id: 'kitchen', label: 'Kitchen', match: (r: OngoingRender) => r.room === 'Kitchen' },
  { id: 'dining', label: 'Dining', match: (r: OngoingRender) => r.room === 'Dining' },
  { id: 'master', label: 'Master Suite', match: (r: OngoingRender) => r.room === 'Master Bedroom' },
  { id: 'guest', label: 'Guest Suite', match: (r: OngoingRender) => r.room === 'Guest Bedroom' },
] as const

const MOTES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: `${6 + ((i * 17) % 88)}%`,
  size: 2 + (i % 4),
  delay: `${(i * 0.47) % 8}s`,
  duration: `${9 + (i % 7)}s`,
  dx: `${((i % 5) - 2) * 10}px`,
}))

function wrapOffset(index: number, progress: number, total: number) {
  let delta = index - progress
  const half = total / 2
  if (delta > half) delta -= total
  if (delta < -half) delta += total
  return delta
}

function nearestIndex(progress: number, total: number) {
  return ((Math.round(progress) % total) + total) % total
}

function CompassAura() {
  const ticks = Array.from({ length: 72 }, (_, i) => i)
  return (
    <svg className="grimoire-compass" viewBox="0 0 800 800" aria-hidden="true">
      <g className="grimoire-ring-a" fill="none" stroke="#D4AF78">
        <circle cx="400" cy="400" r="292" strokeOpacity="0.34" strokeWidth="0.8" />
        <circle cx="400" cy="400" r="248" strokeOpacity="0.22" strokeWidth="0.55" />
        {ticks.map((i) => {
          const a = (i / 72) * Math.PI * 2
          const inner = i % 6 === 0 ? 268 : 278
          return (
            <line
              key={i}
              x1={400 + Math.cos(a) * inner}
              y1={400 + Math.sin(a) * inner}
              x2={400 + Math.cos(a) * 292}
              y2={400 + Math.sin(a) * 292}
              strokeOpacity={i % 6 === 0 ? 0.48 : 0.22}
              strokeWidth={i % 6 === 0 ? 0.9 : 0.5}
            />
          )
        })}
      </g>
      <g className="grimoire-ring-b" fill="none" stroke="#D4AF78">
        <circle cx="400" cy="400" r="338" strokeOpacity="0.28" strokeWidth="0.7" />
        <circle cx="400" cy="400" r="318" strokeOpacity="0.2" strokeWidth="0.5" strokeDasharray="2 10" />
        <line x1="400" y1="62" x2="400" y2="118" strokeOpacity="0.28" strokeWidth="0.7" />
        <line x1="400" y1="682" x2="400" y2="738" strokeOpacity="0.28" strokeWidth="0.7" />
        <line x1="62" y1="400" x2="118" y2="400" strokeOpacity="0.28" strokeWidth="0.7" />
        <line x1="682" y1="400" x2="738" y2="400" strokeOpacity="0.28" strokeWidth="0.7" />
      </g>
      <g className="grimoire-ring-c" fill="none" stroke="#D4AF78">
        <circle cx="400" cy="400" r="368" strokeOpacity="0.22" strokeWidth="0.55" />
      </g>
    </svg>
  )
}

export default function ArchitecturalGrimoire({
  mode = 'stage',
}: {
  mode?: 'stage' | 'feature'
}) {
  const total = ONGOING_RENDERS.length
  const stageRef = useRef<HTMLElement>(null)
  const orbitRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef({
    active: false,
    startX: 0,
    lastX: 0,
    moved: false,
    pointerId: -1,
    folio: -1,
  })
  const progressRef = useRef(0)
  const hoveringRef = useRef(false)
  const engagedRef = useRef(mode === 'stage')

  const [progress, setProgress] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [orbiting, setOrbiting] = useState(true)
  const [paused, setPaused] = useState(false)
  const [lightbox, setLightbox] = useState(false)
  const [sheenKey, setSheenKey] = useState(0)
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1440,
    h: typeof window !== 'undefined' ? window.innerHeight : 900,
  }))
  const isMobile = viewport.w < 768
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  const active = nearestIndex(progress, total)
  const plate = ONGOING_RENDERS[active]
  const chapter = CHAPTERS.find((c) => c.id !== 'all' && c.match(plate))?.id ?? 'all'

  const setStageLight = useCallback((clientX: number, clientY: number) => {
    const el = stageRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const mx = ((clientX - rect.left) / rect.width) * 100
    const my = ((clientY - rect.top) / rect.height) * 100
    el.style.setProperty('--mx', `${mx}%`)
    el.style.setProperty('--my', `${my}%`)
  }, [])

  const goTo = useCallback(
    (next: number, animate = true) => {
      const wrapped = ((next % total) + total) % total
      progressRef.current = wrapped
      setProgress(wrapped)
      if (animate) setSheenKey((k) => k + 1)
    },
    [total]
  )

  const step = useCallback(
    (dir: -1 | 1) => {
      goTo(nearestIndex(progressRef.current, total) + dir)
    },
    [goTo, total]
  )

  const jumpChapter = (id: (typeof CHAPTERS)[number]['id']) => {
    const chapterDef = CHAPTERS.find((c) => c.id === id)
    if (!chapterDef) return
    if (id === 'all') {
      goTo(0)
      return
    }
    const idx = ONGOING_RENDERS.findIndex((r) => chapterDef.match(r))
    if (idx >= 0) goTo(idx)
  }

  useEffect(() => {
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight })
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotion = () => setReduced(mq.matches)
    window.addEventListener('resize', onResize)
    mq.addEventListener('change', onMotion)
    return () => {
      window.removeEventListener('resize', onResize)
      mq.removeEventListener('change', onMotion)
    }
  }, [])

  useEffect(() => {
    if (reduced) setOrbiting(false)
  }, [reduced])

  useEffect(() => {
    if (!orbiting || paused || dragging || lightbox || reduced) return
    const id = window.setInterval(() => {
      if (hoveringRef.current) return
      step(1)
    }, 5000)
    return () => window.clearInterval(id)
  }, [orbiting, paused, dragging, lightbox, reduced, step])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightbox) {
        if (e.key === 'Escape') setLightbox(false)
        if (e.key === 'ArrowRight') step(1)
        if (e.key === 'ArrowLeft') step(-1)
        return
      }
      if (!engagedRef.current && mode !== 'stage') return
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        step(1)
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        step(-1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox, mode, step])

  useEffect(() => {
    if (!lightbox) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.body.classList.add('grimoire-lightbox-open')
    return () => {
      document.body.style.overflow = prev
      document.body.classList.remove('grimoire-lightbox-open')
    }
  }, [lightbox])

  useEffect(() => {
    const el = orbitRef.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY)
      const shift = e.shiftKey
      if (mode === 'feature' && !horizontal && !shift) return
      if (mode === 'feature' && !engagedRef.current) return
      e.preventDefault()
      const delta = horizontal ? e.deltaX : e.deltaY
      if (Math.abs(delta) < 8) return
      step(delta > 0 ? 1 : -1)
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [mode, step])

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    const folioEl = (e.target as HTMLElement).closest('[data-folio]') as HTMLElement | null
    dragRef.current = {
      active: true,
      startX: e.clientX,
      lastX: e.clientX,
      moved: false,
      pointerId: e.pointerId,
      folio: folioEl ? Number(folioEl.dataset.folio) : -1,
    }
    setDragging(true)
    setPaused(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && !isMobile) setStageLight(e.clientX, e.clientY)
    if (!dragRef.current.active) return
    const dx = e.clientX - dragRef.current.lastX
    dragRef.current.lastX = e.clientX
    if (Math.abs(e.clientX - dragRef.current.startX) > 6) dragRef.current.moved = true
    const width = orbitRef.current?.clientWidth ?? 800
    const next = progressRef.current - dx / (isMobile ? width * 0.28 : width * 0.18)
    progressRef.current = next
    setProgress(next)
  }

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return
    const moved = dragRef.current.moved
    const folioIndex = dragRef.current.folio
    dragRef.current.active = false
    setDragging(false)
    setPaused(false)
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    const snapped = nearestIndex(progressRef.current, total)
    goTo(snapped, moved)
    if (!moved) {
      const rect = orbitRef.current?.getBoundingClientRect()
      const nearCenter =
        !!rect &&
        Math.abs(e.clientX - (rect.left + rect.width / 2)) < folioSize.w * 0.48 &&
        Math.abs(e.clientY - (rect.top + rect.height / 2)) < folioSize.h * 0.48
      if (nearCenter || folioIndex === snapped) setLightbox(true)
      else if (folioIndex >= 0) goTo(folioIndex)
    }
  }

  const folioSize = useMemo(() => {
    if (mode === 'stage') {
      return isMobile
        ? { w: Math.min(viewport.w * 0.74, 300), h: Math.min(viewport.h * 0.36, 268) }
        : { w: Math.min(viewport.w * 0.38, 580), h: Math.min(viewport.h * 0.52, 468) }
    }
    return isMobile
      ? { w: Math.min(viewport.w * 0.72, 292), h: 228 }
      : { w: Math.min(viewport.w * 0.34, 520), h: 372 }
  }, [isMobile, mode, viewport.h, viewport.w])

  const pages = ONGOING_RENDERS.map((render, i) => {
    const offset = wrapOffset(i, progress, total)
    const abs = Math.abs(offset)
    const hidden = abs > 3.45
    const x = offset * (isMobile ? 86 : 176)
    const z = -abs * (isMobile ? 78 : 118)
    const rotY = offset * (isMobile ? -18 : -24)
    const rotZ = offset * 1.8
    const scale = Math.max(0.58, 1 - abs * 0.11)
    const opacity = hidden ? 0 : Math.max(0.16, 1 - abs * 0.22)
    const delay = `${(i % 5) * 0.35}s`
    return { render, i, offset, abs, hidden, x, z, rotY, rotZ, scale, opacity, delay }
  })

  const stageClass =
    mode === 'stage'
      ? 'grimoire-stage flex h-[100svh] min-h-[100svh] w-full flex-col'
      : 'grimoire-stage relative w-full overflow-hidden border-b border-[#D4AF78]/25'

  return (
    <section
      ref={stageRef}
      id="grimoire"
      className={stageClass}
      onPointerEnter={() => {
        hoveringRef.current = true
        engagedRef.current = true
      }}
      onPointerLeave={() => {
        hoveringRef.current = false
        if (mode !== 'stage') engagedRef.current = false
      }}
      onPointerMove={(e) => {
        if (e.pointerType === 'mouse' && !isMobile) setStageLight(e.clientX, e.clientY)
      }}
    >
      <div className="grimoire-halo" />
      {!isMobile && <div className="grimoire-sheen-follow" />}
      <div className="grimoire-vignette" />
      <CompassAura />
      {!reduced && (
        <div className="grimoire-motes" aria-hidden="true">
          {MOTES.map((mote) => (
            <span
              key={mote.id}
              className="grimoire-mote"
              style={{
                left: mote.left,
                width: mote.size,
                height: mote.size,
                animationDelay: mote.delay,
                animationDuration: mote.duration,
                ['--dx' as string]: mote.dx,
              }}
            />
          ))}
        </div>
      )}

      <div
        className={`relative z-10 mx-auto flex w-full max-w-[1760px] flex-1 flex-col px-4 sm:px-8 ${
          mode === 'stage' ? 'pb-[4.6rem] pt-[4.7rem] sm:pb-[5.1rem] sm:pt-[5.6rem]' : 'py-14 sm:py-20'
        }`}
      >
        <div className={`text-center ${mode === 'stage' ? 'shrink-0' : ''}`}>
          <p className="eyebrow text-[9px] tracking-[0.28em] text-[#e2c79a] sm:text-[10px] sm:tracking-[0.32em]">
            THE SIGNATURE RESIDENCE · ARCHITECTURAL GRIMOIRE
          </p>
          {mode === 'stage' ? (
            <h1 className="relative z-10 mt-2 font-serif text-[clamp(1.7rem,4.4vw,3.15rem)] leading-[0.95] text-alabaster sm:mt-3">
              Spaces Crafted <span className="italic text-[#e6c896]">to Endure.</span>
            </h1>
          ) : (
            <h1 className="relative z-10 mt-3 font-serif text-[clamp(2rem,4.6vw,3.8rem)] leading-[0.95] text-alabaster">
              Sixteen plates, <span className="italic text-[#e6c896]">held in orbit.</span>
            </h1>
          )}
        </div>

        <div
          className={`relative mx-auto w-full overflow-hidden ${
            mode === 'stage' ? 'min-h-0 flex-1' : 'h-[46svh] min-h-[300px] sm:h-[54svh] sm:min-h-[400px]'
          }`}
        >
          <div
            ref={orbitRef}
            className={`grimoire-orbit ${dragging ? 'is-dragging' : ''} ${lightbox ? 'is-lightbox' : ''}`}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            role="region"
            aria-roledescription="carousel"
            aria-label="Signature Residence architectural grimoire"
          >
            {pages.map((page) => (
              <article
                key={page.render.id}
                data-folio={page.i}
                className={`grimoire-folio ${page.abs < 0.45 ? 'is-active' : page.abs < 1.6 ? 'is-near' : ''}`}
                style={{
                  width: folioSize.w,
                  height: folioSize.h,
                  marginLeft: -folioSize.w / 2,
                  marginTop: -folioSize.h / 2,
                  opacity: page.opacity,
                  zIndex: Math.round(40 - page.abs * 8),
                  pointerEvents: page.hidden ? 'none' : 'auto',
                  transform: `translate3d(${page.x}px, ${page.abs * 6}px, ${page.z}px) rotateY(${page.rotY}deg) rotateZ(${page.rotZ}deg) scale(${page.scale})`,
                  filter: page.abs < 0.45 ? 'none' : `brightness(${Math.max(0.72, 1 - page.abs * 0.08)})`,
                }}
                aria-hidden={page.abs > 0.45}
              >
                <div className="grimoire-folio-inner h-full w-full" style={{ animationDelay: page.delay }}>
                  <img
                    src={page.render.image}
                    alt={`${ONGOING_PROJECT.title} — ${page.render.title}`}
                    draggable={false}
                    loading={page.i < 4 ? 'eager' : 'lazy'}
                  />
                  <span className="grimoire-folio-rim" />
                  <span className="grimoire-corner tl" />
                  <span className="grimoire-corner tr" />
                  <span className="grimoire-corner bl" />
                  <span className="grimoire-corner br" />
                  {page.abs < 0.45 && !reduced && <span key={sheenKey} className="grimoire-specular" />}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0A08]/92 via-[#0B0A08]/55 to-transparent px-3 pb-2.5 pt-10">
                    <p className="eyebrow text-[9px] text-[#f1dfc0] sm:text-[10px]">
                      PLATE {ROMAN[page.i]} · {page.render.room}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={() => step(-1)}
            className="absolute left-0 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4AF78]/45 bg-[#0B0A08]/55 text-[#e2c79a] backdrop-blur-md transition-colors hover:bg-[#D4AF78] hover:text-[#0B0A08] sm:left-2 sm:h-11 sm:w-11"
            aria-label="Previous plate"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            className="absolute right-0 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4AF78]/45 bg-[#0B0A08]/55 text-[#e2c79a] backdrop-blur-md transition-colors hover:bg-[#D4AF78] hover:text-[#0B0A08] sm:right-2 sm:h-11 sm:w-11"
            aria-label="Next plate"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="relative z-20 mx-auto w-full max-w-4xl shrink-0">
          <div className="flex flex-col items-center gap-2 border-y border-[#D4AF78]/20 py-2.5 text-center sm:flex-row sm:justify-between sm:gap-4 sm:py-3 sm:text-left">
            <div className="min-w-0">
              <p className="eyebrow text-[8px] text-[#e2c79a] sm:text-[9px]">
                Plate {ROMAN[active]} · {plate.title}
              </p>
              <p className="mt-1 hidden text-[11px] font-light leading-relaxed text-alabaster/70 sm:block">
                {plate.detail}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center justify-center gap-3">
              <Link
                to="/contact"
                className="eyebrow inline-flex items-center gap-1.5 text-[#e2c79a] transition-colors hover:text-alabaster"
              >
                Commission a Residence <ArrowUpRight className="h-3 w-3" />
              </Link>
              <Link
                to="/estimator"
                className="eyebrow inline-flex items-center gap-1.5 text-alabaster/70 transition-colors hover:text-[#e2c79a]"
              >
                Estimate Your Space <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5 pr-14 sm:mt-3 sm:gap-2 sm:pr-0">
            <button
              type="button"
              onClick={() => setOrbiting((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF78]/40 bg-[#D4AF78]/10 px-3 py-1.5 text-[9px] font-semibold tracking-[0.16em] text-[#f1dfc0]"
              aria-pressed={orbiting}
            >
              {orbiting ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              {orbiting ? 'PAUSE' : 'ORBIT'}
            </button>
            {CHAPTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpChapter(item.id)}
                aria-pressed={item.id === 'all' ? chapter === 'all' : chapter === item.id}
                className={`rounded-full border px-2.5 py-1.5 text-[8px] font-semibold tracking-[0.14em] sm:px-3 sm:text-[9px] ${
                  (item.id === 'all' && chapter === 'all') || chapter === item.id
                    ? 'border-[#D4AF78] bg-[#D4AF78] text-[#0B0A08]'
                    : 'border-[#D4AF78]/25 text-alabaster/70 hover:border-[#D4AF78] hover:text-[#e2c79a]'
                }`}
              >
                {item.label.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {mode === 'stage' && (
        <div className="absolute inset-x-0 bottom-0 z-20 border-t border-[#D4AF78]/20 bg-[#0B0A08]/80 px-4 py-2.5 backdrop-blur-md sm:px-8">
          <div className="mx-auto flex max-w-[1760px] flex-col gap-1 pr-14 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pr-20">
            <p className="eyebrow whitespace-nowrap text-[7px] tracking-[0.18em] text-[#e2c79a] sm:text-[9px] sm:tracking-[0.24em]">
              PLAN • DESIGN • BUILD • TRANSFORM
            </p>
            <nav className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:gap-x-5" aria-label="Home quick links">
              {[
                { to: '/services', label: 'Services' },
                { to: '/projects', label: 'Projects' },
                { to: '/estimator', label: 'Estimator' },
                { to: '/contact', label: 'Private Consultation' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="eyebrow text-[8px] text-alabaster/70 transition-colors hover:text-[#e2c79a] sm:text-[9px]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}

      {lightbox &&
        createPortal(
        <div
          className="fixed inset-0 z-[90] flex flex-col bg-[#0B0A08]/[0.97] text-alabaster backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={plate.title}
          onClick={() => setLightbox(false)}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-8">
            <p className="eyebrow text-copper">
              PLATE {ROMAN[active]} · {String(active + 1).padStart(2, '0')} / 16
            </p>
            <button
              type="button"
              onClick={() => setLightbox(false)}
              className="flex h-11 w-11 items-center justify-center border border-white/20 text-alabaster transition-colors hover:bg-copper hover:text-obsidian"
              aria-label="Close plate viewer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-20"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={plate.image}
              alt={`${ONGOING_PROJECT.title} — ${plate.title}`}
              className="max-h-full max-w-full object-contain"
            />
            <button
              type="button"
              onClick={() => step(-1)}
              className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4AF78]/40 bg-[#0B0A08]/70 text-alabaster hover:bg-copper hover:text-obsidian sm:left-6"
              aria-label="Previous plate"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4AF78]/40 bg-[#0B0A08]/70 text-alabaster hover:bg-copper hover:text-obsidian sm:right-6"
              aria-label="Next plate"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
          <div className="px-5 py-5 pb-8 text-center sm:px-8" onClick={(e) => e.stopPropagation()}>
            <p className="eyebrow text-brass">{plate.room}</p>
            <p className="mt-2 font-serif text-2xl italic sm:text-3xl">{plate.title}</p>
            <p className="mx-auto mt-2 max-w-2xl text-xs font-light leading-relaxed text-alabaster/70">{plate.detail}</p>
          </div>
        </div>,
        document.body
      )}
    </section>
  )
}
