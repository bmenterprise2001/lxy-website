import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { BRAND } from '../data/site'
import { scrollToSection } from '../lib/scroll'

const NAV = [
  { label: 'SHOWROOM', id: 'showroom' },
  { label: 'PROJECTS', id: 'projects' },
  { label: 'BLUEPRINT', id: 'blueprint' },
  { label: 'MATERIALS', id: 'materials' },
  { label: 'ESTIMATOR', id: 'estimator' },
  { label: 'STUDIO', id: 'studio' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    scrollToSection(id)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-obsidian/92 backdrop-blur-xl border-b border-darkline'
            : 'bg-gradient-to-b from-obsidian/80 to-transparent border-b border-white/10'
        }`}
      >
        <div className="mx-auto flex h-[84px] max-w-[1760px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* Left: official logo in warm-alabaster pill + wordmark */}
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-3 text-left group"
            aria-label="LXY Studio & Construction — back to top"
          >
            <span className="logo-pill h-[58px] w-[64px] sm:h-[68px] sm:w-[74px]">
              <img
                src={BRAND.logo}
                alt="LXY Studio & Construction"
                width={52}
                height={52}
                className="h-full w-full object-contain"
              />
            </span>
            <span className="hidden sm:flex flex-col leading-none">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-alabaster">
                LXY STUDIO
              </span>
              <span className="mt-1 text-[9px] font-medium tracking-[0.22em] text-muted">
                &amp; CONSTRUCTION
              </span>
            </span>
          </button>

          {/* Center: navigation */}
          <nav className="hidden xl:flex items-center gap-6 2xl:gap-8" aria-label="Primary">
            {NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className="eyebrow text-alabaster/75 transition-colors hover:text-copper"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right: inquire + mobile menu */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => go('contact')}
              className="inline-flex items-center gap-2 rounded-full bg-copper px-4 py-2.5 text-[10px] font-semibold tracking-[0.2em] text-white transition-all hover:bg-[#d17b5b] hover:shadow-[0_0_28px_rgba(192,107,76,0.35)] sm:px-5"
            >
              INQUIRE
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center border border-darkline text-alabaster xl:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / tablet drawer */}
      <div
        className={`fixed inset-0 z-40 bg-obsidian/98 backdrop-blur-2xl transition-all duration-500 xl:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="flex h-full flex-col justify-between px-6 pb-10 pt-28">
          <nav className="flex flex-col border-t border-darkline" aria-label="Mobile">
            {NAV.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className="flex items-center justify-between border-b border-darkline py-4 text-left"
              >
                <span className="font-serif text-3xl text-alabaster">{item.label}</span>
                <span className="eyebrow text-muted">0{i + 1}</span>
              </button>
            ))}
          </nav>
          <div className="space-y-3">
            <p className="eyebrow text-muted">{BRAND.tagline}</p>
            <button
              type="button"
              onClick={() => go('contact')}
              className="w-full rounded-full bg-copper py-4 text-xs font-semibold tracking-[0.2em] text-white"
            >
              INQUIRE ON WHATSAPP
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
