import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Pause, Play } from 'lucide-react'
import { ONGOING_PROJECT, ONGOING_RENDERS, type OngoingRender } from '../data/site'
import { ROMAN } from '../lib/roman'
import { webglAvailable } from '../lib/webgl'
import type { GrimoireSceneHandle } from '../lib/grimoireScene'
import ResidenceWalkthrough from './ResidenceWalkthrough'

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

function scheduleIdle(task: () => void) {
  const ric = window.requestIdleCallback
  if (typeof ric === 'function') {
    const id = ric(() => task(), { timeout: 200 })
    return () => window.cancelIdleCallback(id)
  }
  const timer = window.setTimeout(task, 200)
  return () => window.clearTimeout(timer)
}

export default function ArchitecturalGrimoire({
  mode = 'stage',
}: {
  mode?: 'stage' | 'feature'
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const stageRef = useRef<HTMLElement>(null)
  const sceneRef = useRef<GrimoireSceneHandle | null>(null)

  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [readerOpen, setReaderOpen] = useState(false)
  const [readerIndex, setReaderIndex] = useState(0)
  const [ready, setReady] = useState(false)
  const [fallback, setFallback] = useState(false)
  const [hudVisible, setHudVisible] = useState(true)
  const [chapter, setChapter] = useState<(typeof CHAPTERS)[number]['id']>('all')
  const [load3d, setLoad3d] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false
  )
  const pushedHistoryRef = useRef(false)
  const readerOpenRef = useRef(false)
  const closingReaderRef = useRef(false)

  const openPlate = useCallback((index: number) => {
    setReaderIndex(index)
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
    document.getElementById('lcp-poster')?.remove()
  }, [])

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReducedMotion(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (reducedMotion || fallback) return
    return scheduleIdle(() => setLoad3d(true))
  }, [reducedMotion, fallback])

  useEffect(() => {
    if (!load3d) return
    const canvas = canvasRef.current
    if (!canvas) return
    if (!webglAvailable()) {
      setFallback(true)
      setHudVisible(true)
      return
    }

    let cancelled = false
    let handle: GrimoireSceneHandle | null = null
    const parent = canvas.parentElement

    import('../lib/grimoireScene')
      .then(({ createGrimoireScene }) => {
        if (cancelled) return
        return createGrimoireScene(canvas, {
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
            if (!cancelled) {
              setFallback(true)
              setHudVisible(true)
            }
          },
          onSummonHud: () => {
            if (!cancelled) setHudVisible(true)
          },
        })
      })
      .then((scene) => {
        if (!scene) return
        if (cancelled) {
          scene.dispose()
          return
        }
        handle = scene
        sceneRef.current = scene
      })
      .catch(() => {
        if (!cancelled) {
          setFallback(true)
          setHudVisible(true)
        }
      })

    let resizeTimer = 0
    const onResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => handle?.resize(), 80)
    }
    const observer = parent ? new ResizeObserver(onResize) : null
    if (parent && observer) observer.observe(parent)
    window.addEventListener('resize', onResize)

    return () => {
      cancelled = true
      window.clearTimeout(resizeTimer)
      observer?.disconnect()
      window.removeEventListener('resize', onResize)
      handle?.dispose()
      sceneRef.current = null
    }
  }, [load3d, openPlate])

  useEffect(() => {
    sceneRef.current?.setPaused(paused || readerOpen)
  }, [paused, readerOpen])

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

  const stageClass =
    mode === 'stage'
      ? 'grimoire-stage relative flex h-[100dvh] min-h-[100dvh] w-full flex-col overflow-hidden'
      : 'grimoire-stage relative h-[92dvh] min-h-[640px] w-full overflow-hidden border-b border-[#D4AF78]/25'

  const showPoster = !ready || reducedMotion || fallback

  return (
    <section ref={stageRef} id="grimoire" className={stageClass}>
      <div className="grimoire-halo" />
      <div className="grimoire-vignette" />

      <div className="absolute inset-0 z-[6]">
        <img
          src="/grimoire-poster.webp"
          alt={`${ONGOING_PROJECT.title} architectural grimoire`}
          className={`grimoire-poster ${showPoster ? 'is-visible' : 'is-fading'}`}
          fetchPriority="high"
          decoding="async"
        />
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
            {load3d && !reducedMotion && (
              <canvas
                ref={canvasRef}
                className={`grimoire-canvas ${ready ? 'is-ready' : ''}`}
                aria-label="Signature Residence floating 3D architectural grimoire"
              />
            )}
            {reducedMotion && (
              <div className="absolute inset-x-0 bottom-28 z-[9] flex justify-center">
                <button
                  type="button"
                  className="rounded-full border border-[#D4AF78]/70 bg-[#D4AF78] px-4 py-2 text-[10px] font-semibold tracking-[0.16em] text-[#0B0A08]"
                  onClick={() => {
                    setReducedMotion(false)
                    setLoad3d(true)
                  }}
                >
                  Play 3D Grimoire
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <div
        className={`grimoire-hud pointer-events-none absolute inset-x-0 bottom-0 z-20 px-3 pb-2.5 pt-8 sm:px-6 sm:pb-3 ${
          hudVisible ? 'is-visible' : ''
        }`}
      >
        <div
          className={`mx-auto flex w-full max-w-[1760px] flex-col gap-2 pr-16 sm:pr-24 ${
            hudVisible ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <p className="eyebrow max-w-[46rem] truncate text-[8px] tracking-[0.16em] text-[#f1dfc0] sm:text-[10px] sm:tracking-[0.2em]">
              {plateLabel(active)}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPaused((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF78]/25 bg-[rgba(11,10,8,0.88)] px-2.5 py-1 text-[8px] font-semibold tracking-[0.16em] text-[#f1dfc0]"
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
                    : 'border-[#D4AF78]/25 bg-[rgba(11,10,8,0.88)] text-alabaster/75 hover:border-[#D4AF78] hover:text-[#e2c79a]'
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
          <ResidenceWalkthrough startIndex={readerIndex} onClose={closeReader} />,
          document.body
        )}
    </section>
  )
}
