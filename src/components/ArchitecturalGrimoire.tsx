import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, X } from 'lucide-react'
import { ONGOING_PROJECT, ONGOING_RENDERS, type OngoingRender } from '../data/site'
import { createGrimoireScene, ROMAN, webglAvailable, type GrimoireSceneHandle } from '../lib/grimoireScene'

const CHAPTERS = [
  { id: 'all', label: 'ALL 16', match: () => true },
  { id: 'foyer', label: 'FOYER', match: (r: OngoingRender) => r.zone === 'Foyer' },
  { id: 'living', label: 'LIVING', match: (r: OngoingRender) => r.zone === 'Living' },
  { id: 'kitchen', label: 'KITCHEN', match: (r: OngoingRender) => r.room === 'Kitchen' },
  { id: 'dining', label: 'DINING', match: (r: OngoingRender) => r.room === 'Dining' },
  { id: 'master', label: 'MASTER SUITE', match: (r: OngoingRender) => r.room === 'Master Bedroom' },
  { id: 'guest', label: 'GUEST SUITE', match: (r: OngoingRender) => r.room === 'Guest Bedroom' },
] as const

function plateLabel(index: number) {
  const plate = ONGOING_RENDERS[index]
  return `PLATE ${ROMAN[index]} · ${plate.room.toUpperCase()} — ${plate.title}`
}

export default function ArchitecturalGrimoire({
  mode = 'stage',
}: {
  mode?: 'stage' | 'feature'
}) {
  const total = ONGOING_RENDERS.length
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const stageRef = useRef<HTMLElement>(null)
  const sceneRef = useRef<GrimoireSceneHandle | null>(null)

  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [lightbox, setLightbox] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const [ready, setReady] = useState(false)
  const [fallback, setFallback] = useState(false)
  const [chapter, setChapter] = useState<(typeof CHAPTERS)[number]['id']>('all')

  const plate = ONGOING_RENDERS[lightbox ? lightboxIndex : active]

  const openPlate = useCallback((index: number) => {
    setLightboxIndex(index)
    setLightbox(true)
  }, [])

  const stepLightbox = useCallback(
    (dir: -1 | 1) => {
      setLightboxIndex((i) => (i + dir + total) % total)
    },
    [total]
  )

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    if (!webglAvailable()) {
      setFallback(true)
      return
    }

    let cancelled = false
    let handle: GrimoireSceneHandle | null = null
    const parent = canvas.parentElement

    createGrimoireScene(canvas, {
      onActivePlate: (index) => {
        if (!cancelled) setActive(index)
      },
      onPlateClick: (index) => {
        if (!cancelled) openPlate(index)
      },
      onReady: () => {
        if (!cancelled) setReady(true)
      },
      onError: () => {
        if (!cancelled) setFallback(true)
      },
    })
      .then((scene) => {
        if (cancelled) {
          scene.dispose()
          return
        }
        handle = scene
        sceneRef.current = scene
      })
      .catch(() => {
        if (!cancelled) setFallback(true)
      })

    const onResize = () => handle?.resize()
    const observer = parent ? new ResizeObserver(onResize) : null
    if (parent && observer) observer.observe(parent)
    window.addEventListener('resize', onResize)

    return () => {
      cancelled = true
      observer?.disconnect()
      window.removeEventListener('resize', onResize)
      handle?.dispose()
      sceneRef.current = null
    }
  }, [openPlate])

  useEffect(() => {
    sceneRef.current?.setPaused(paused)
  }, [paused])

  useEffect(() => {
    const def = CHAPTERS.find((c) => c.id === chapter)
    if (!def) return
    if (chapter === 'all') {
      sceneRef.current?.highlightChapter(null)
      return
    }
    sceneRef.current?.highlightChapter((index) => def.match(ONGOING_RENDERS[index]))
    const first = ONGOING_RENDERS.findIndex((r) => def.match(r))
    if (first >= 0) sceneRef.current?.jumpToPlate(first)
  }, [chapter])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!lightbox) return
      if (e.key === 'Escape') setLightbox(false)
      if (e.key === 'ArrowRight') stepLightbox(1)
      if (e.key === 'ArrowLeft') stepLightbox(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox, stepLightbox])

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

  const stageClass =
    mode === 'stage'
      ? 'grimoire-stage relative flex h-[100dvh] min-h-[100dvh] w-full flex-col overflow-hidden'
      : 'grimoire-stage relative h-[92dvh] min-h-[640px] w-full overflow-hidden border-b border-[#D4AF78]/25'

  return (
    <section ref={stageRef} id="grimoire" className={stageClass}>
      <div className="grimoire-halo" />
      <div className="grimoire-vignette" />

      <div className="absolute inset-0 z-[6]">
        {fallback ? (
          <div className="flex h-full flex-col items-center justify-center px-6 text-center">
            <img
              src={ONGOING_RENDERS[active].image}
              alt={`${ONGOING_PROJECT.title} — ${ONGOING_RENDERS[active].title}`}
              className="max-h-[62vh] w-auto max-w-[86vw] border border-[#D4AF78]/50 object-contain shadow-[0_0_60px_rgba(212,175,120,0.25)]"
            />
            <p className="eyebrow mt-5 text-[#e2c79a]">{plateLabel(active)}</p>
            <p className="mt-2 max-w-xl text-sm font-light text-alabaster/70">
              WebGL is unavailable in this browser. The Signature Residence plates remain available below.
            </p>
          </div>
        ) : (
          <>
            <canvas
              ref={canvasRef}
              className="grimoire-canvas"
              aria-label="Signature Residence floating 3D architectural grimoire"
            />
            {!ready && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <p className="eyebrow text-[#e2c79a]">Opening the Architectural Grimoire</p>
              </div>
            )}
          </>
        )}
      </div>

      <div className="grimoire-hud pointer-events-none absolute inset-x-0 bottom-0 z-20 px-3 pb-2.5 pt-8 sm:px-6 sm:pb-3">
        <div className="pointer-events-auto mx-auto flex w-full max-w-[1760px] flex-col gap-2 pr-16 sm:pr-24">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <p className="eyebrow max-w-[46rem] truncate text-[8px] tracking-[0.16em] text-[#f1dfc0] sm:text-[10px] sm:tracking-[0.2em]">
              {plateLabel(active)}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPaused((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF78]/40 bg-[#0B0A08]/55 px-2.5 py-1 text-[8px] font-semibold tracking-[0.16em] text-[#f1dfc0] backdrop-blur-md"
                aria-pressed={paused}
              >
                {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
                {paused ? 'SPIN' : 'PAUSE'}
              </button>
              <Link
                to="/contact"
                className="eyebrow inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D4AF78]/70 bg-[#D4AF78] px-3 py-1.5 text-[8px] text-[#0B0A08] sm:text-[9px]"
              >
                Commission a Residence <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {CHAPTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setChapter(item.id)}
                aria-pressed={chapter === item.id}
                className={`rounded-full border px-2.5 py-1 text-[8px] font-semibold tracking-[0.14em] sm:px-3 sm:text-[9px] ${
                  chapter === item.id
                    ? 'border-[#D4AF78] bg-[#D4AF78] text-[#0B0A08]'
                    : 'border-[#D4AF78]/30 bg-[#0B0A08]/45 text-alabaster/75 hover:border-[#D4AF78] hover:text-[#e2c79a]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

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
                PLATE {ROMAN[lightboxIndex]} · {String(lightboxIndex + 1).padStart(2, '0')} / 16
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
                onClick={() => stepLightbox(-1)}
                className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4AF78]/40 bg-[#0B0A08]/70 text-alabaster hover:bg-copper hover:text-obsidian sm:left-6"
                aria-label="Previous plate"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => stepLightbox(1)}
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
              <Link
                to="/contact"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#D4AF78] px-5 py-2.5 text-[10px] font-semibold tracking-[0.18em] text-[#0B0A08]"
              >
                Commission a Residence <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>,
          document.body
        )}
    </section>
  )
}
