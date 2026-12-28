import { useCallback, useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, X } from 'lucide-react'
import { ONGOING_PROJECT, ONGOING_RENDERS, BRAND, whatsappLink } from '../data/site'

const ZONES = ['All', 'Foyer', 'Living', 'Kitchen & Dining', 'Bedrooms'] as const

export function StatusBadge({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 border px-3 py-1.5 ${
        dark ? 'border-copper/60 bg-copper/10' : 'border-copper/50 bg-copper/10'
      }`}
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-copper opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-copper" />
      </span>
      <span className="eyebrow text-copper">{ONGOING_PROJECT.status}</span>
    </span>
  )
}

/** Hero showcase for the real ongoing project. */
export function OngoingShowcase({ compact = false }: { compact?: boolean }) {
  const feature = ONGOING_RENDERS[1]
  const side = [ONGOING_RENDERS[0], ONGOING_RENDERS[3], ONGOING_RENDERS[9]]
  return (
    <section id="ongoing" className="section-velvet border-b border-darkline text-alabaster">
      <div className={`mx-auto max-w-[1760px] px-5 sm:px-10 ${compact ? 'py-16 sm:py-20' : 'py-20 sm:py-28'}`}>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="eyebrow text-copper">{ONGOING_PROJECT.kicker}</p>
            <h2 className="mt-5 font-serif text-[clamp(2.5rem,5vw,4.8rem)] leading-[0.98] text-alabaster">
              Signature Residence <span className="italic text-brass">— Ongoing Project</span>
            </h2>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <StatusBadge dark />
              <span className="eyebrow text-muted">{ONGOING_PROJECT.scope}</span>
            </div>
            <p className="mt-6 max-w-xl text-sm font-light leading-[1.9] text-alabaster/75 sm:text-base">
              {ONGOING_PROJECT.summary}
            </p>
            <dl className="mt-8 grid grid-cols-3 border-y border-darkline">
              {[
                { label: 'RENDERS', value: '16 Views' },
                { label: 'SPACES', value: 'Foyer to Bedrooms' },
                { label: 'STATUS', value: 'In Execution' },
              ].map((row) => (
                <div key={row.label} className="border-r border-darkline py-4 pr-3 last:border-r-0 [&:not(:first-child)]:pl-3">
                  <dt className="eyebrow text-muted">{row.label}</dt>
                  <dd className="mt-2 text-xs font-medium text-alabaster sm:text-sm">{row.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#gallery"
                className="inline-flex items-center gap-2 rounded-full bg-copper px-6 py-3.5 text-[10px] font-semibold tracking-[0.2em] text-obsidian transition-colors hover:bg-[#E5C794]"
              >
                VIEW THE 16-RENDER GALLERY <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={whatsappLink(
                  `Hello ${BRAND.name}, I saw the Signature Residence ongoing project and would like to discuss a similar interior.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-[10px] font-semibold tracking-[0.2em] text-alabaster transition-colors hover:border-copper hover:text-copper"
              >
                DISCUSS A SIMILAR RESIDENCE
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <figure className="relative col-span-3 overflow-hidden border border-darkline sm:col-span-2 sm:row-span-3">
                <img
                  src={feature.image}
                  alt={`${ONGOING_PROJECT.title} — ${feature.title}`}
                  loading="lazy"
                  className="aspect-[5/4] h-full w-full object-cover sm:aspect-auto"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian/85 to-transparent p-4 sm:p-6">
                  <p className="eyebrow text-brass">{feature.room}</p>
                  <p className="mt-1 font-serif text-2xl italic text-alabaster sm:text-3xl">{feature.title}</p>
                </figcaption>
              </figure>
              {side.map((item) => (
                <figure key={item.id} className="relative overflow-hidden border border-darkline">
                  <img
                    src={item.image}
                    alt={`${ONGOING_PROJECT.title} — ${item.title}`}
                    loading="lazy"
                    className="aspect-[4/3] h-full w-full object-cover"
                  />
                  <figcaption className="absolute bottom-2 left-2 bg-obsidian/75 px-2 py-1 backdrop-blur-sm">
                    <span className="eyebrow text-[8px] text-alabaster sm:text-[9px]">{item.room}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Full 16-render room-by-room gallery with lightbox. */
export function OngoingGallery() {
  const [zone, setZone] = useState<(typeof ZONES)[number]>('All')
  const [lightbox, setLightbox] = useState<number | null>(null)
  const items = ONGOING_RENDERS.filter((r) => zone === 'All' || r.zone === zone)

  const step = useCallback(
    (dir: -1 | 1) => {
      setLightbox((cur) => (cur === null ? cur : (cur + dir + items.length) % items.length))
    },
    [items.length]
  )

  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [lightbox, step])

  const current = lightbox === null ? null : items[lightbox]

  return (
    <section id="gallery" className="section-rich border-b border-[#D4AF78]/25 text-alabaster">
      <div className="mx-auto max-w-[1760px] px-5 py-20 sm:px-10 sm:py-28">
        <div className="flex flex-col gap-6 border-b border-[#D4AF78]/25 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow text-copper">ROOM-BY-ROOM GALLERY · 16 RENDERS</p>
            <h2 className="mt-4 font-serif text-[clamp(2.4rem,5vw,4.8rem)] leading-[0.98] text-alabaster">
              Signature Residence, <span className="italic text-copper">room by room.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm font-light leading-[1.85] text-alabaster/65">
              Approved design renders of the residence currently in execution. Select any view to open it
              full screen.
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter renders by space">
            {ZONES.map((z) => (
              <button
                key={z}
                type="button"
                onClick={() => {
                  setZone(z)
                  setLightbox(null)
                }}
                aria-pressed={zone === z}
                className={`rounded-full border px-4 py-2 text-[10px] font-semibold tracking-[0.16em] transition-colors ${
                  zone === z
                    ? 'border-copper bg-copper text-obsidian'
                    : 'border-[#D4AF78]/25 text-alabaster/70 hover:border-copper hover:text-copper'
                }`}
              >
                {z.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightbox(i)}
              className="group block overflow-hidden card-luxe text-left"
              aria-label={`Open ${item.title} full screen`}
            >
              <div className="relative aspect-[5/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={`${ONGOING_PROJECT.title} — ${item.title}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute left-3 top-3 bg-obsidian/75 px-2.5 py-1 backdrop-blur-sm">
                  <span className="eyebrow text-[9px] text-alabaster">
                    {String(ONGOING_RENDERS.indexOf(item) + 1).padStart(2, '0')} / 16
                  </span>
                </span>
                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center bg-[#15120E]/90 text-alabaster opacity-90 transition-colors group-hover:bg-copper group-hover:text-obsidian">
                  <Expand className="h-4 w-4" />
                </span>
              </div>
              <div className="p-5">
                <p className="eyebrow text-copper">{item.room}</p>
                <h3 className="mt-2 font-serif text-2xl leading-tight text-alabaster">{item.title}</h3>
                <p className="mt-2 text-xs font-light leading-relaxed text-alabaster/65">{item.detail}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {current && lightbox !== null && (
        <div
          className="fixed inset-0 z-[80] flex flex-col bg-obsidian/[0.97] text-alabaster backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={() => setLightbox(null)}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-8">
            <div className="min-w-0">
              <p className="eyebrow text-copper">
                {ONGOING_PROJECT.title} · {String(lightbox + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/20 text-alabaster transition-colors hover:bg-copper hover:text-obsidian"
              aria-label="Close gallery"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-20" onClick={(e) => e.stopPropagation()}>
            <img
              src={current.image}
              alt={`${ONGOING_PROJECT.title} — ${current.title}`}
              className="max-h-full max-w-full object-contain"
            />
            <button
              type="button"
              onClick={() => step(-1)}
              className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-obsidian/70 text-alabaster transition-colors hover:bg-copper hover:text-obsidian sm:left-6"
              aria-label="Previous render"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-obsidian/70 text-alabaster transition-colors hover:bg-copper hover:text-obsidian sm:right-6"
              aria-label="Next render"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
          <div className="px-5 py-5 text-center sm:px-8" onClick={(e) => e.stopPropagation()}>
            <p className="eyebrow text-brass">{current.room}</p>
            <p className="mt-2 font-serif text-2xl italic sm:text-3xl">{current.title}</p>
            <p className="mx-auto mt-2 max-w-2xl text-xs font-light leading-relaxed text-alabaster/70">{current.detail}</p>
          </div>
        </div>
      )}
    </section>
  )
}
