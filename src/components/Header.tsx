import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { BRAND } from '../data/site'
import { scrollToTop } from '../lib/scroll'

export const NAV = [
  { label: 'HOME', to: '/' },
  { label: 'SERVICES', to: '/services' },
  { label: 'PROJECTS', to: '/projects' },
  { label: 'STUDIO', to: '/studio' },
  { label: 'ESTIMATOR', to: '/estimator' },
  { label: 'CONTACT', to: '/contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const onLogo = (e: React.MouseEvent) => {
    setOpen(false)
    if (location.pathname === '/') {
      e.preventDefault()
      scrollToTop(true)
    }
  }

  const goContact = () => {
    setOpen(false)
    navigate('/contact')
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? 'bg-obsidian/[0.92] backdrop-blur-xl border-b border-darkline'
            : 'bg-gradient-to-b from-obsidian/80 to-transparent border-b border-white/10'
        }`}
      >
        <div className="mx-auto flex h-[84px] max-w-[1760px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* Left: official logo in warm-alabaster pill + wordmark */}
          <Link
            to="/"
            onClick={onLogo}
            className="flex items-center gap-3 text-left group"
            aria-label="LXY Studio & Construction — home"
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
            <span className="flex flex-col leading-none">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-alabaster">
                LXY STUDIO
              </span>
              <span className="mt-1 text-[9px] font-medium tracking-[0.22em] text-muted">
                &amp; CONSTRUCTION
              </span>
            </span>
          </Link>

          {/* Center: navigation */}
          <nav className="hidden xl:flex items-center gap-6 2xl:gap-8" aria-label="Primary">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `eyebrow relative py-2 transition-colors hover:text-copper ${
                    isActive
                      ? 'text-copper after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-copper'
                      : 'text-alabaster/75'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right: consultation + mobile menu */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={goContact}
              className="inline-flex items-center gap-2 rounded-full bg-copper px-4 py-2.5 text-[10px] font-semibold tracking-[0.2em] text-white transition-all hover:bg-[#d17b5b] hover:shadow-[0_0_28px_rgba(192,107,76,0.35)] sm:px-5"
            >
              CONSULT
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
        className={`fixed inset-0 z-40 bg-obsidian/[0.98] backdrop-blur-2xl transition-all duration-500 xl:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div className="flex h-full flex-col justify-between overflow-y-auto px-6 pb-10 pt-28">
          <nav className="flex flex-col border-t border-darkline" aria-label="Mobile">
            {NAV.map((item, i) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className={({ isActive }) =>
                  `flex items-center justify-between border-b border-darkline py-4 text-left ${
                    isActive ? 'text-copper' : 'text-alabaster'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className={`font-serif text-3xl ${isActive ? 'italic text-copper' : 'text-alabaster'}`}>
                      {item.label.charAt(0) + item.label.slice(1).toLowerCase()}
                    </span>
                    <span className="eyebrow text-muted">0{i + 1}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          <div className="mt-8 space-y-3">
            <p className="eyebrow text-muted">{BRAND.tagline}</p>
            <button
              type="button"
              onClick={goContact}
              tabIndex={open ? 0 : -1}
              className="w-full rounded-full bg-copper py-4 text-xs font-semibold tracking-[0.2em] text-white"
            >
              PRIVATE STUDIO CONSULTATION
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
