import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Pause, Play, X } from 'lucide-react'
import { BRAND, ONGOING_PROJECT, ONGOING_RENDERS, whatsappLink, type OngoingRender } from '../data/site'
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

function shortRoom(plate: OngoingRender) {
  if (plate.zone === 'Foyer') return 'FOYER'
  if (plate.zone === 'Living') return 'LIVING'
  if (plate.room === 'Kitchen') return 'KITCHEN'
  if (plate.room === 'Dining') return 'DINING'
  if (plate.room === 'Master Bedroom') return 'MASTER SUITE'
  if (plate.room === 'Guest Bedroom') return 'GUEST SUITE'
  return plate.room.toUpperCase()
}

export default function ArchitecturalGrimoire({
  mode = 'stage',
}: {
  mode?: 'stage' | 'feature'
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const stageRef = useRef<HTMLElement>(null)
  const sceneRef = useRef<GrimoireSceneHandle | null>(null)
  const readerRef = useRef<HTMLDivElement>(null)
  const plateNodeRefs = useRef<Map<number, HTMLElement>>(new Map())

  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [readerOpen, setReaderOpen] = useState(false)
  const [readerIndex, setReaderIndex] = useState(0)
  const [readerActive, setReaderActive] = useState(0)
  const [ready, setReady] = useState(false)
  const [fallback, setFallback] = useState(false)
  const [chapter, setChapter] = useState<(typeof CHAPTERS)[number]['id']>('all')
  const pushedHistoryRef = useRef(false)
  const readerOpenRef = useRef(false)
  const closingReaderRef = useRef(false)

  const plate = ONGOING_RENDERS[readerOpen ? readerActive : active]
  const readerEntries = useMemo(() => {
    const def = CHAPTERS.find((item) => item.id === chapter) ?? CHAPTERS[0]
    const filtered = ONGOING_RENDERS.map((item, index) => ({ item, index })).filter(({ item }) => def.match(item))
    if (filtered.some(({ index }) => index === readerIndex)) return filtered
    return ONGOING_RENDERS.map((item, index) => ({ item, index }))
  }, [chapter, readerIndex])

  const openPlate = useCallback((index: number) => {
    setReaderIndex(index)
    setReaderActive(index)
    setReaderOpen(true)
    readerOpenRef.current = true
    closingReaderRef.current = false
    if (!pushedHistoryRef.current) {
      window.history.pushState(
        { grimoireLightbox: true, plateId: ONGOING_RENDERS[index].id },
        '',
        window.location.href
      )
      pushedHistoryRef.current = true
    }
  }, [])

  const closeReader = useCallback(() => {
    if (closingReaderRef.current) return
    if (pushedHistoryRef.current) {
      closingReaderRef.current = true
      window.history.back()
      return
    }
    readerOpenRef.current = false
    setReaderOpen(false)
  }, [])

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
      if (!readerOpen) return
      if (e.key === 'Escape') closeReader()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [readerOpen, closeReader])

  useEffect(() => {
    const onPopState = () => {
      if (!readerOpenRef.current && !pushedHistoryRef.current) return
      pushedHistoryRef.current = false
      readerOpenRef.current = false
      closingReaderRef.current = false
      setReaderOpen(false)
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    if (!readerOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.body.classList.add('grimoire-lightbox-open')
    return () => {
      document.body.style.overflow = prev
      document.body.classList.remove('grimoire-lightbox-open')
    }
  }, [readerOpen])

  useLayoutEffect(() => {
    if (!readerOpen) return
    const root = readerRef.current
    if (!root) return
    let locked = true
    const jump = () => {
      if (!locked) return
      const target = plateNodeRefs.current.get(readerIndex)
      if (!target) return
      root.scrollTo({ top: Math.max(0, target.offsetTop), behavior: 'instant' })
    }
    jump()
    const images = [...root.querySelectorAll('img')]
    images.forEach((img) => {
      if (!img.complete) img.addEventListener('load', jump)
    })
    const frame = window.requestAnimationFrame(jump)
    const unlock = window.setTimeout(() => {
      locked = false
    }, 900)
    return () => {
      locked = false
      window.cancelAnimationFrame(frame)
      window.clearTimeout(unlock)
      images.forEach((img) => img.removeEventListener('load', jump))
    }
  }, [readerOpen, readerIndex, readerEntries])

  useEffect(() => {
    if (!readerOpen) return
    const root = readerRef.current
    if (!root) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (!visible) return
        const index = Number((visible.target as HTMLElement).dataset.plateIndex)
        if (!Number.isNaN(index)) setReaderActive(index)
      },
      { root, threshold: [0.35, 0.55, 0.75], rootMargin: '-12% 0px -28% 0px' }
    )
    plateNodeRefs.current.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [readerOpen, readerEntries])

  const stageClass =
    mode === 'stage'
      ? 'grimoire-stage relative flex h-[100dvh] min-h-[100dvh] w-full flex-col overflow-hidden'
      : 'grimoire-stage relative h-[92dvh] min-h-[640px] w-full overflow-hidden border-b border-[#D4AF78]/25'

  const commissionHref = whatsappLink(
    `Hello ${BRAND.name}, I saw the Signature Residence architectural grimoire and would like to commission a residence.`
  )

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

      {readerOpen &&
        createPortal(
          <div
            ref={readerRef}
            className="grimoire-reader fixed inset-0 z-[80] h-[100dvh] w-screen overflow-y-auto overflow-x-hidden bg-[#0B0A08] text-alabaster"
            role="dialog"
            aria-modal="true"
            aria-label="Signature Residence folio reader"
            data-grimoire-lightbox="true"
            data-grimoire-reader="true"
            data-lenis-prevent
          >
            <header className="sticky top-0 z-20 flex h-12 items-center justify-between gap-2 border-b border-[#D4AF78]/25 bg-[#0B0A08]/92 px-3 backdrop-blur-md sm:h-14 sm:px-6">
              <button
                type="button"
                onClick={closeReader}
                className="inline-flex shrink-0 items-center border border-[#D4AF78]/45 bg-[#0B0A08]/70 px-2.5 py-1.5 text-[8px] font-semibold tracking-[0.14em] text-[#f1dfc0] transition-colors hover:bg-copper hover:text-obsidian sm:px-3 sm:text-[10px]"
                aria-label="Back to Grimoire"
              >
                ← Back to Grimoire
              </button>
              <p className="eyebrow truncate text-center text-[8px] text-copper sm:text-[10px]" data-reader-indicator="true">
                {ROMAN[readerActive]} / XVI · {shortRoom(plate)}
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={commissionHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden rounded-full bg-[#D4AF78] px-3 py-1.5 text-[9px] font-semibold tracking-[0.16em] text-[#0B0A08] sm:inline-flex"
                >
                  Commission
                </a>
                <button
                  type="button"
                  onClick={closeReader}
                  className="flex h-9 w-9 items-center justify-center border border-white/20 text-alabaster transition-colors hover:bg-copper hover:text-obsidian sm:h-10 sm:w-10"
                  aria-label="Close plate viewer"
                >
                  <X className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              </div>
            </header>

            {readerEntries.map(({ item, index }) => (
              <section
                key={item.id}
                ref={(node) => {
                  if (node) plateNodeRefs.current.set(index, node)
                  else plateNodeRefs.current.delete(index)
                }}
                data-plate-index={index}
                data-plate-id={item.id}
                className="flex min-h-[92dvh] w-full flex-col px-0 pb-10 pt-16 sm:px-8 sm:pb-14 sm:pt-20"
              >
                <p className="eyebrow px-4 text-[#e2c79a] sm:px-0">
                  PLATE {ROMAN[index]} / XVI · {shortRoom(item)}
                </p>
                <div className="mt-4 flex min-h-0 flex-1 items-center justify-center sm:mt-6">
                  <img
                    src={item.image}
                    alt={`${ONGOING_PROJECT.title} — ${item.title}`}
                    className="h-auto max-h-[78dvh] w-full object-contain sm:max-h-[80dvh] sm:w-auto sm:max-w-[min(96vw,1480px)]"
                  />
                </div>
                <div className="mx-auto mt-5 w-full max-w-3xl px-4 text-center sm:mt-7 sm:px-0">
                  <p className="eyebrow text-brass">{item.room}</p>
                  <h2 className="mt-2 font-serif text-2xl italic leading-tight sm:text-4xl">{item.title}</h2>
                  <p className="mx-auto mt-3 max-w-2xl text-xs font-light leading-relaxed text-alabaster/70 sm:text-sm">
                    {item.detail}
                  </p>
                </div>
              </section>
            ))}

            <footer className="border-t border-[#D4AF78]/25 px-5 py-12 text-center sm:py-16">
              <p className="eyebrow text-copper">SIGNATURE RESIDENCE · LXY STUDIO</p>
              <p className="mt-3 font-serif text-2xl italic sm:text-3xl">Continue the residence with the studio.</p>
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={commissionHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D4AF78] px-5 py-2.5 text-[10px] font-semibold tracking-[0.18em] text-[#0B0A08]"
                >
                  Commission a Residence · {BRAND.primaryPhoneDisplay} <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={closeReader}
                  className="inline-flex items-center border border-[#D4AF78]/45 px-5 py-2.5 text-[10px] font-semibold tracking-[0.16em] text-[#f1dfc0] transition-colors hover:bg-copper hover:text-obsidian"
                >
                  ← Return to 3D Grimoire
                </button>
              </div>
            </footer>
          </div>,
          document.body
        )}
    </section>
  )
}
