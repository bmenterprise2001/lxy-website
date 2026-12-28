import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { BRAND, ONGOING_PROJECT, ONGOING_RENDERS, whatsappLink } from '../data/site'
import { WALKTHROUGH_JUMPS, WALKTHROUGH_ROOMS, type WalkthroughHotspot } from '../data/walkthrough'
import { ROMAN } from '../lib/grimoireScene'

function shortRoom(index: number) {
  return WALKTHROUGH_ROOMS[index]?.short ?? ONGOING_RENDERS[index].room.toUpperCase()
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

export default function ResidenceWalkthrough({
  startIndex,
  onClose,
}: {
  startIndex: number
  onClose: () => void
}) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const roomRefs = useRef<Map<number, HTMLElement>>(new Map())
  const lookRef = useRef({ x: 0, y: 0 })
  const activeRef = useRef(startIndex)

  const [active, setActive] = useState(startIndex)
  const [entered, setEntered] = useState(false)
  const [wideView, setWideView] = useState(false)
  const [look, setLook] = useState({ x: 0, y: 0 })
  const [progress, setProgress] = useState<number[]>(() => ONGOING_RENDERS.map(() => 0))
  const [tourProgress, setTourProgress] = useState(0)
  const [hotspot, setHotspot] = useState<{ room: number; spot: WalkthroughHotspot } | null>(null)
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768)

  activeRef.current = active
  const plate = ONGOING_RENDERS[active]
  const meta = WALKTHROUGH_ROOMS[active]
  const nextIndex = Math.min(active + 1, ONGOING_RENDERS.length - 1)
  const nextMeta = WALKTHROUGH_ROOMS[nextIndex]
  const commissionHref = whatsappLink(
    `Hello ${BRAND.name}, I walked through the Signature Residence and would like to commission a residence.`
  )

  const jumpTo = useCallback((index: number, instant = false) => {
    const root = scrollerRef.current
    const node = roomRefs.current.get(index)
    if (!root || !node) return
    root.scrollTo({ left: node.offsetLeft, behavior: instant ? 'auto' : 'smooth' })
  }, [])

  const jumpZone = useCallback(
    (zone: (typeof WALKTHROUGH_JUMPS)[number]) => {
      const index = WALKTHROUGH_ROOMS.findIndex((room) => room.jump === zone)
      if (index >= 0) jumpTo(index)
    },
    [jumpTo]
  )

  useLayoutEffect(() => {
    const root = scrollerRef.current
    if (!root) return
    const jump = () => {
      const node = roomRefs.current.get(startIndex)
      if (!node) return
      root.scrollLeft = node.offsetLeft
    }
    jump()
    const frame = window.requestAnimationFrame(jump)
    const later = window.setTimeout(jump, 80)
    const enter = window.setTimeout(() => setEntered(true), 40)
    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(later)
      window.clearTimeout(enter)
    }
  }, [startIndex])

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    const root = scrollerRef.current
    if (!root) return

    const measure = () => {
      const view = root.clientWidth || 1
      const rootLeft = root.getBoundingClientRect().left
      const next = ONGOING_RENDERS.map((_, index) => {
        const node = roomRefs.current.get(index)
        if (!node) return 0
        const left = node.getBoundingClientRect().left - rootLeft
        return clamp(-left / view, 0, 1)
      })
      setProgress(next)
      const maxScroll = Math.max(root.scrollWidth - root.clientWidth, 1)
      setTourProgress(clamp(root.scrollLeft / maxScroll, 0, 1))
      let best = 0
      let bestScore = Infinity
      ONGOING_RENDERS.forEach((_, index) => {
        const node = roomRefs.current.get(index)
        if (!node) return
        const left = node.getBoundingClientRect().left - rootLeft
        const score = Math.abs(left)
        if (score < bestScore) {
          bestScore = score
          best = index
        }
      })
      setActive(best)
    }

    let wheelLocked = false
    const onWheel = (e: WheelEvent) => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
      if (!delta) return
      e.preventDefault()
      if (wheelLocked) return
      wheelLocked = true
      const next = clamp(activeRef.current + (delta > 0 ? 1 : -1), 0, ONGOING_RENDERS.length - 1)
      jumpTo(next)
      window.setTimeout(() => {
        wheelLocked = false
      }, 480)
    }

    measure()
    root.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('resize', measure)
    return () => {
      root.removeEventListener('scroll', measure)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('resize', measure)
    }
  }, [jumpTo])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        jumpTo(Math.min(active + 1, ONGOING_RENDERS.length - 1))
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        jumpTo(Math.max(active - 1, 0))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, jumpTo])

  useEffect(() => {
    const root = scrollerRef.current
    if (!root) return

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      const rect = root.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1
      lookRef.current = { x: clamp(x, -1, 1), y: clamp(y, -1, 1) }
      setLook(lookRef.current)
    }
    const onLeave = () => {
      lookRef.current = { x: 0, y: 0 }
      setLook({ x: 0, y: 0 })
    }
    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerleave', onLeave)
    return () => {
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  const lookX = look.x
  const lookY = isMobile ? 0 : look.y

  const roomStyles = useMemo(() => {
    return ONGOING_RENDERS.map((_, index) => {
      const p = progress[index] ?? 0
      const leaving = clamp((p - 0.62) / 0.38, 0, 1)
      const dolly = 1.02 + p * 0.08 + leaving * 0.06
      const opacity = 1 - leaving * 0.18
      return { dolly, opacity, leaving }
    })
  }, [progress])

  return (
    <div
      className={`residence-walkthrough ${entered ? 'is-entered' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Inside the Signature Residence"
      data-grimoire-lightbox="true"
      data-grimoire-walkthrough="true"
      data-walkthrough-axis="horizontal"
      data-lenis-prevent
    >
      <div className="residence-portal" aria-hidden="true" />

      <div
        ref={scrollerRef}
        className="residence-scroller"
        onClick={() => setHotspot(null)}
      >
        {ONGOING_RENDERS.map((item, index) => {
          const room = WALKTHROUGH_ROOMS[index]
          const motion = roomStyles[index]
          const tiltX = lookY * -4.2
          const tiltY = lookX * 7.4
          const shiftX = lookX * (wideView ? 0 : isMobile ? -8 : -7.5)
          const shiftY = lookY * (wideView ? 0 : -3.2)
          return (
            <section
              key={item.id}
              ref={(node) => {
                if (node) roomRefs.current.set(index, node)
                else roomRefs.current.delete(index)
              }}
              data-plate-index={index}
              data-room-index={index}
              className="residence-room"
            >
              <div
                className={`residence-camera ${wideView ? 'is-wide' : ''}`}
                style={{
                  opacity: motion.opacity,
                  transform: `perspective(1200px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translate3d(${shiftX}%, ${shiftY}%, 0) scale(${motion.dolly})`,
                }}
              >
                {wideView && (
                  <img
                    src={item.image}
                    alt=""
                    aria-hidden="true"
                    className="residence-wide-fill"
                  />
                )}
                <img
                  src={item.image}
                  alt={`${ONGOING_PROJECT.title} — ${item.title}`}
                  className={`residence-photo ${wideView ? 'is-wide' : ''}`}
                  draggable={false}
                />
                {!wideView &&
                  room.hotspots.map((spot) => {
                    const x = isMobile && spot.mobileX !== undefined ? spot.mobileX : spot.x
                    const y = isMobile && spot.mobileY !== undefined ? spot.mobileY : spot.y
                    const open = hotspot?.spot.id === spot.id
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        className={`residence-hotspot ${open ? 'is-open' : ''}`}
                        style={{ left: `${x}%`, top: `${y}%` }}
                        aria-label={spot.name}
                        data-hotspot="true"
                        onClick={(e) => {
                          e.stopPropagation()
                          setHotspot(open ? null : { room: index, spot })
                        }}
                        onMouseEnter={() => setHotspot({ room: index, spot })}
                      >
                        <span className="residence-hotspot-pulse" />
                        <span className="residence-hotspot-core" />
                      </button>
                    )
                  })}
              </div>
              <div className="residence-seam residence-seam-top" />
              <div className="residence-seam residence-seam-bottom" />
            </section>
          )
        })}
      </div>

      <header className="residence-hud-top">
        <button type="button" onClick={onClose} className="residence-back" aria-label="Back to Grimoire">
          ← Back to Grimoire
        </button>
        <div className="residence-progress-wrap">
          <p className="residence-progress" data-reader-indicator="true">
            INSIDE THE RESIDENCE · {String(active + 1).padStart(2, '0')} / 16 · {shortRoom(active)}
          </p>
          <div className="residence-progress-track" aria-hidden="true">
            <div className="residence-progress-fill" style={{ width: `${Math.max(tourProgress, (active + 1) / ONGOING_RENDERS.length) * 100}%` }} />
          </div>
        </div>
        <div className="residence-hud-actions">
          <button
            type="button"
            className={`residence-wide-toggle ${wideView ? 'is-on' : ''}`}
            aria-pressed={wideView}
            onClick={() => setWideView((v) => !v)}
          >
            Wide View
          </button>
          <a
            href={commissionHref}
            target="_blank"
            rel="noopener noreferrer"
            className="residence-commission"
            title={`Commission · ${BRAND.primaryPhoneDisplay}`}
          >
            <span className="residence-commission-full">Commission · {BRAND.primaryPhoneDisplay}</span>
            <span className="residence-commission-short">Commission</span>
          </a>
          <button type="button" onClick={onClose} className="residence-close" aria-label="Close walkthrough">
            <X className="h-4 w-4" />
          </button>
        </div>
      </header>

      <button
        type="button"
        className="residence-nav residence-nav-prev"
        aria-label="Previous room"
        disabled={active <= 0}
        onClick={() => jumpTo(Math.max(active - 1, 0))}
      >
        <ArrowLeft className="h-4 w-4" />
      </button>
      <button
        type="button"
        className="residence-nav residence-nav-next"
        aria-label="Next room"
        disabled={active >= ONGOING_RENDERS.length - 1}
        onClick={() => jumpTo(Math.min(active + 1, ONGOING_RENDERS.length - 1))}
      >
        <ArrowRight className="h-4 w-4" />
      </button>

      <div className="residence-hud-bottom">
        <p className="residence-kicker">
          PLATE {ROMAN[active]} · {plate.room}
        </p>
        <h2 className="residence-title">{plate.title}</h2>
        <p className="residence-note">{plate.detail}</p>
        <div className="residence-jump" role="navigation" aria-label="Jump to a room">
          {WALKTHROUGH_JUMPS.map((zone) => (
            <button
              key={zone}
              type="button"
              onClick={() => jumpZone(zone)}
              className={meta.jump === zone ? 'is-active' : ''}
            >
              {zone}
            </button>
          ))}
        </div>
        <p className="residence-scroll-cue">Swipe / Scroll Right → Next Room</p>
      </div>

      {active < ONGOING_RENDERS.length - 1 && (
        <button
          type="button"
          className="residence-doorway"
          onClick={() => jumpTo(nextIndex)}
        >
          Next Room → <span>{nextMeta.short === meta.short ? ONGOING_RENDERS[nextIndex].room : nextMeta.short}</span>
        </button>
      )}

      {hotspot && (
        <aside
          className="residence-callout"
          onClick={(e) => e.stopPropagation()}
          data-hotspot-card="true"
        >
          <p className="residence-callout-kicker">{hotspot.spot.category}</p>
          <h3>{hotspot.spot.name}</h3>
          <p className="residence-callout-material">{hotspot.spot.material}</p>
          <p className="residence-callout-note">{hotspot.spot.note}</p>
          <a href={commissionHref} target="_blank" rel="noopener noreferrer">
            Commission this residence <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </aside>
      )}
    </div>
  )
}
