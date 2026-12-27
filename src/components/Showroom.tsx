import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowLeft, ArrowRight, ArrowUpRight, Building2, Layers3, X } from 'lucide-react'
import { SHOWROOM_SCENES, type Hotspot, whatsappLink } from '../data/site'
import { scrollToY } from '../lib/scroll'

gsap.registerPlugin(ScrollTrigger)

interface ActiveHotspot {
  sceneIndex: number
  hotspot: Hotspot
}


interface SpotPos {
  left: number
  top: number
}

/**
 * Positions hotspots relative to the painted photograph rather than the scene box.
 * With object-fit: cover a portrait phone crops the left/right of a landscape photo,
 * so plain percentage placement drifts away from the product. We also pick an
 * object-position that keeps every hotspot of the scene inside the visible crop.
 */
function SceneMedia({
  scene,
  eager,
  onHotspot,
}: {
  scene: (typeof SHOWROOM_SCENES)[number]
  eager: boolean
  onHotspot: (h: Hotspot) => void
}) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const [posX, setPosX] = useState(50)
  const [spots, setSpots] = useState<SpotPos[] | null>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const img = imgRef.current
    if (!wrap || !img) return

    const measure = () => {
      const cw = wrap.clientWidth
      const ch = wrap.clientHeight
      const iw = img.naturalWidth
      const ih = img.naturalHeight
      if (!cw || !ch || !iw || !ih) return
      const cover = Math.max(cw / iw, ch / ih)
      const dw = iw * cover
      const dh = ih * cover
      // CSS transform scale on the <img> (scale-110), applied around its centre
      const k = img.offsetWidth ? img.getBoundingClientRect().width / img.offsetWidth : 1
      const mtx = new DOMMatrixReadOnly(getComputedStyle(img).transform)
      const tx = Number.isFinite(mtx.m41) ? mtx.m41 : 0
      const ty = Number.isFinite(mtx.m42) ? mtx.m42 : 0
      const place = (px: number, hx: number, hy: number) => {
        const ox = (cw - dw) * (px / 100)
        const oy = (ch - dh) * 0.5
        let x = ox + (hx / 100) * dw
        let y = oy + (hy / 100) * dh
        x = cw / 2 + (x - cw / 2) * k + tx
        y = ch / 2 + (y - ch / 2) * k + ty
        return { left: x, top: y }
      }
      const pad = 26
      const narrow = cw < 768
      const hx = (h: Hotspot) => (narrow && h.mobileX !== undefined ? h.mobileX : h.x)
      const hy = (h: Hotspot) => (narrow && h.mobileY !== undefined ? h.mobileY : h.y)
      const fits = (px: number) =>
        scene.hotspots.every((h) => {
          const { left } = place(px, hx(h), hy(h))
          return left >= pad && left <= cw - pad
        })
      let chosen = 50
      if (!fits(50)) {
        const overflow = (px: number) =>
          scene.hotspots.reduce((sum, h) => {
            const { left } = place(px, hx(h), hy(h))
            return sum + Math.max(0, pad - left) + Math.max(0, left - (cw - pad))
          }, 0)
        let bestScore = Infinity
        for (let cand = 0; cand <= 100; cand += 1) {
          const score = overflow(cand) * 1000 + Math.abs(cand - 50)
          if (score < bestScore) {
            bestScore = score
            chosen = cand
          }
        }
      }
      if (narrow && scene.mobileFocus !== undefined) chosen = scene.mobileFocus
      setPosX(chosen)
      setSpots(scene.hotspots.map((h) => place(chosen, hx(h), hy(h))))
    }

    measure()
    if (!img.complete) img.addEventListener('load', measure)
    const ro = new ResizeObserver(measure)
    ro.observe(wrap)
    window.addEventListener('resize', measure)
    window.addEventListener('orientationchange', measure)
    return () => {
      img.removeEventListener('load', measure)
      ro.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('orientationchange', measure)
    }
  }, [scene])

  return (
    <>
      <div ref={wrapRef} className="absolute inset-0 overflow-hidden">
        <img
          ref={imgRef}
          src={scene.image}
          alt={scene.title + ' — ' + scene.subtitle}
          loading={eager ? 'eager' : 'lazy'}
          style={{ objectPosition: posX + '% 50%' }}
          className="showroom-img h-full w-full object-cover will-change-transform md:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/25 to-obsidian/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/60 via-transparent to-obsidian/30" />
      </div>

      {/* Hotspots */}
      {scene.hotspots.map((hotspot, i) => {
        const sp = spots?.[i]
        return (
          <button
            key={hotspot.id}
            type="button"
            onClick={() => onHotspot(hotspot)}
            style={
              sp
                ? { left: sp.left + 'px', top: sp.top + 'px' }
                : { left: hotspot.x + '%', top: hotspot.y + '%' }
            }
            className="hotspot-pulse absolute z-20 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-[0_0_24px_rgba(255,255,255,0.5)] transition-transform hover:scale-125 focus:outline-none focus:ring-2 focus:ring-copper"
            aria-label={'View details for ' + hotspot.name}
            title={hotspot.name}
          >
            <span className="h-2 w-2 rounded-full bg-copper" />
          </button>
        )
      })}
    </>
  )
}

export default function Showroom() {
  const sectionRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const stRef = useRef<ScrollTrigger | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [activeFloor, setActiveFloor] = useState<1 | 2>(1)
  const [activeHotspot, setActiveHotspot] = useState<ActiveHotspot | null>(null)
  // True when the pinned, scroll-driven walkthrough is active
  // (all screen sizes; disabled solely for prefers-reduced-motion).
  const [pinned, setPinned] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) {
      stRef.current = null
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPinned(false)
      return
    }

    const ctx = gsap.context(() => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setActiveIndex(Math.min(SHOWROOM_SCENES.length - 1, Math.round(self.progress * (SHOWROOM_SCENES.length - 1))))
          },
        },
      })
      stRef.current = tween.scrollTrigger ?? null
      setPinned(true)

      // Subtle horizontal parallax on each scene photograph
      if (window.innerWidth >= 768) gsap.utils.toArray<HTMLElement>('.showroom-img').forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -4 },
          {
            xPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('.showroom-scene'),
              containerAnimation: tween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          }
        )
      })
    }, section)

    return () => {
      ctx.revert()
      stRef.current = null
      setPinned(false)
    }
  }, [])

  // Avoid ScrollTrigger jumps when the mobile browser chrome shows / hides
  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true })
  }, [])

  const jumpToScene = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(SHOWROOM_SCENES.length - 1, index))
      setActiveIndex(clamped)
      setActiveFloor(clamped === 4 ? 2 : 1)
      setActiveHotspot(null)

      if (stRef.current) {
        const st = stRef.current
        const target = st.start + (st.end - st.start) * (clamped / (SHOWROOM_SCENES.length - 1))
        scrollToY(target)
      } else if (viewportRef.current) {
        const sceneEl = viewportRef.current.querySelectorAll<HTMLElement>('.showroom-scene')[clamped]
        if (sceneEl) {
          viewportRef.current.scrollTo({ left: sceneEl.offsetLeft, behavior: 'smooth' })
        }
      }
    },
    []
  )

  const selectFloor = (floor: 1 | 2) => {
    setActiveFloor(floor)
    setActiveHotspot(null)
    jumpToScene(floor === 1 ? 0 : 4)
  }

  const stepScene = (dir: -1 | 1) => {
    const floorIndices = activeFloor === 1 ? [0, 1, 2, 3] : [4]
    const pos = floorIndices.indexOf(activeIndex)
    const nextPos = (pos + dir + floorIndices.length) % floorIndices.length
    jumpToScene(floorIndices[nextPos])
  }

  const onMobileScroll = () => {
    if (pinned || !viewportRef.current) return
    const scenes = viewportRef.current.querySelectorAll<HTMLElement>('.showroom-scene')
    const left = viewportRef.current.scrollLeft
    let closest = 0
    let min = Infinity
    scenes.forEach((el, i) => {
      const d = Math.abs(el.offsetLeft - left)
      if (d < min) {
        min = d
        closest = i
      }
    })
    setActiveIndex(closest)
    setActiveFloor(closest === 4 ? 2 : 1)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveHotspot(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <section
      id="showroom"
      ref={sectionRef}
      className="relative h-[100svh] w-full overflow-hidden bg-obsidian"
      aria-label="Interactive Showroom Walkthrough"
    >
      {/* Section title / HUD */}
      <div className="pointer-events-none absolute inset-x-0 top-[74px] z-20 flex items-start justify-between px-5 pt-4 sm:px-10">
        <div>
          <p className="eyebrow text-copper">02 / THE SHOWROOM WALKTHROUGH</p>
          <p className="mt-1 font-serif text-2xl italic text-alabaster sm:text-3xl">
            Signature Residence, room by room.
          </p>
        </div>
        <div className="text-right">
          <p className="eyebrow text-muted">ONGOING · IN EXECUTION</p>
          <p className="eyebrow mt-1 text-alabaster">
            {SHOWROOM_SCENES[activeIndex].number} / 0{SHOWROOM_SCENES.length}
          </p>
        </div>
      </div>

      {/* Horizontal viewport */}
      <div
        ref={viewportRef}
        onScroll={onMobileScroll}
        className={'no-scrollbar flex h-full w-full overflow-y-hidden ' + (
          pinned ? 'overflow-x-hidden' : 'snap-x snap-mandatory overflow-x-auto'
        )}
      >
        <div ref={trackRef} className="flex h-full w-max will-change-transform">
          {SHOWROOM_SCENES.map((scene, index) => {
            const sameFloor =
              (activeFloor === 1 && scene.division === 'Living Spaces') ||
              (activeFloor === 2 && scene.division === 'Private Suites')
            return (
              <article
                key={scene.number}
                className={`showroom-scene relative h-full w-screen shrink-0 snap-center border-r border-darkline ${
                  sameFloor ? '' : 'opacity-55'
                } transition-opacity duration-500`}
              >
                <SceneMedia
                  scene={scene}
                  eager={index < 2}
                  onHotspot={(hotspot) => setActiveHotspot({ sceneIndex: index, hotspot })}
                />

                {/* Scene architectural header */}
                <div className="pointer-events-none absolute left-5 top-[196px] z-10 sm:left-10 sm:top-[160px]">
                  <div className="inline-flex items-center gap-3 border border-white/20 bg-obsidian/45 px-3 py-1.5 backdrop-blur-md">
                    <span className="eyebrow text-copper">{scene.number} / 05</span>
                    <span className="h-3 w-px bg-white/25" />
                    <span className="eyebrow text-alabaster/85">{scene.elevation}</span>
                  </div>
                </div>

                {/* Scene caption & copy */}
                <div className="absolute inset-x-5 bottom-[6.5rem] z-10 sm:inset-x-10 sm:bottom-28">
                  <div className="max-w-xl border-l border-copper pl-4 sm:pl-6">
                    <p className="eyebrow text-alabaster/70">{scene.divisionShort}</p>
                    <h2 className="mt-2 font-serif text-[clamp(2.1rem,5vw,4.6rem)] leading-[0.95] text-alabaster">
                      {scene.title}
                    </h2>
                    <p className="mt-3 text-xs font-light tracking-wide text-alabaster/75 sm:text-sm">
                      {scene.subtitle}
                    </p>
                    <p className="mt-3 max-w-md text-xs leading-relaxed text-alabaster/60">
                      {scene.description}
                    </p>
                  </div>
                  <p className="eyebrow mt-4 max-w-[15rem] leading-relaxed text-copper/90 sm:mt-5 sm:max-w-none">
                    SELECT A MARKER TO VIEW MATERIALS &amp; DETAILS
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Floating bottom-left Floor Switcher (kept clear of the WhatsApp button on phones) */}
      <div className="absolute bottom-5 left-3 z-30 max-w-[calc(100%-5.25rem)] sm:bottom-7 sm:left-10 sm:max-w-none">
        <div className="border border-white/15 bg-obsidian/80 p-2 backdrop-blur-xl">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => selectFloor(1)}
              className={`flex items-center gap-2 px-2 py-2 text-left transition-colors sm:px-3 ${
                activeFloor === 1 ? 'bg-copper text-white' : 'text-alabaster/70 hover:text-alabaster'
              }`}
            >
              <Layers3 className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden flex-col leading-tight sm:flex">
                <span className="eyebrow text-[9px]">ZONE 01</span>
                <span className="text-[10px] font-medium">Living, Kitchen &amp; Foyer</span>
              </span>
              <span className="whitespace-nowrap text-[10px] font-medium sm:hidden">LIVING SPACES</span>
            </button>
            <button
              type="button"
              onClick={() => selectFloor(2)}
              className={`flex items-center gap-2 px-2 py-2 text-left transition-colors sm:px-3 ${
                activeFloor === 2 ? 'bg-copper text-white' : 'text-alabaster/70 hover:text-alabaster'
              }`}
            >
              <Building2 className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden flex-col leading-tight sm:flex">
                <span className="eyebrow text-[9px]">ZONE 02</span>
                <span className="text-[10px] font-medium">Bedrooms &amp; Private Suites</span>
              </span>
              <span className="whitespace-nowrap text-[10px] font-medium sm:hidden">PRIVATE SUITES</span>
            </button>
            <div className="flex border-l border-white/15 pl-1">
              <button
                type="button"
                onClick={() => stepScene(-1)}
                className="flex h-9 w-8 items-center justify-center sm:w-9 text-alabaster/75 transition-colors hover:bg-white/10 hover:text-alabaster"
                aria-label="Previous scene"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepScene(1)}
                className="flex h-9 w-8 items-center justify-center sm:w-9 text-alabaster/75 transition-colors hover:bg-white/10 hover:text-alabaster"
                aria-label="Next scene"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Progress indicator */}
      <div className="pointer-events-none absolute right-5 top-[124px] z-20 flex md:bottom-8 md:top-auto md:right-10 items-center gap-2 md:bottom-8 md:right-10">
        {SHOWROOM_SCENES.map((s, i) => (
          <span
            key={s.number}
            className={`h-px transition-all duration-500 ${
              i === activeIndex ? 'w-12 bg-copper' : 'w-5 bg-white/25'
            }`}
          />
        ))}
      </div>

      {/* Glassmorphic hotspot detail card */}
      {activeHotspot && (
        <div
          role="dialog"
          aria-label={activeHotspot.hotspot.name}
          className="fixed inset-x-4 bottom-4 z-[60] border border-white/20 bg-obsidian/[0.88] p-5 text-alabaster shadow-[0_24px_80px_rgba(0,0,0,0.7)] backdrop-blur-2xl sm:inset-x-auto sm:bottom-24 sm:right-8 sm:w-[390px] sm:p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow text-copper">
                {SHOWROOM_SCENES[activeHotspot.sceneIndex].number} /{' '}
                {activeHotspot.hotspot.category}
              </p>
              <h3 className="mt-2 font-serif text-3xl leading-tight text-alabaster">
                {activeHotspot.hotspot.name}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setActiveHotspot(null)}
              className="flex h-8 w-8 shrink-0 items-center justify-center border border-white/20 text-alabaster/70 hover:text-alabaster"
              aria-label="Close detail"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <dl className="mt-5 space-y-2.5 border-t border-white/15 pt-4 text-xs">
            <div className="flex justify-between gap-4">
              <dt className="eyebrow shrink-0 text-muted">MATERIAL</dt>
              <dd className="text-right text-alabaster/85">{activeHotspot.hotspot.material}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="eyebrow shrink-0 text-muted">SPECIFICATION</dt>
              <dd className="text-right text-alabaster/85">{activeHotspot.hotspot.specs}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="eyebrow shrink-0 text-muted">PROJECT</dt>
              <dd className="text-right font-medium text-brass">
                {activeHotspot.hotspot.indicativePrice}
              </dd>
            </div>
          </dl>
          <a
            href={whatsappLink(
              `Hello LXY Studio & Construction, I would like to inquire about "${activeHotspot.hotspot.name}" seen in the ${SHOWROOM_SCENES[activeHotspot.sceneIndex].title} showroom scene (${activeHotspot.hotspot.material}). Please share details.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-copper py-3 text-[10px] font-semibold tracking-[0.18em] text-white transition-colors hover:bg-[#d17b5b]"
          >
            INQUIRE ON WHATSAPP
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </section>
  )
}
