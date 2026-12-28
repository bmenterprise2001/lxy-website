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
        data-site-header="true"
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? 'border-b border-white/10 bg-obsidian/[0.78] backdrop-blur-xl'
            : 'border-b border-transparent bg-gradient-to-b from-obsidian/55 via-obsidian/20 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1760px] items-center justify-between gap-3 px-4 sm:h-[84px] sm:px-6 lg:px-10">
          {/* Transparent champagne emblem + editorial wordmark, no box */}
          <Link
            to="/"
            onClick={onLogo}
            className="group flex min-w-0 items-center gap-2.5 text-left sm:gap-3.5"
            aria-label="LXY Studio & Construction — home"
          >
            <img
              src="/images/lxy-logo-mark.png"
              alt="LXY Studio & Construction emblem"
              width={420}
              height={208}
              className="h-[34px] w-auto shrink-0 drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:scale-[1.04] sm:h-[44px]"
            />
            <span className="hidden h-8 w-px bg-[#d4af78]/45 min-[360px]:block sm:h-10" />
            <span className="hidden flex-col leading-none min-[360px]:flex">
              <span className="font-serif text-[22px] font-medium tracking-[0.18em] text-[#f4ede2] sm:text-[26px]">
                LXY
              </span>
              <span className="mt-1 whitespace-nowrap text-[7.5px] font-medium tracking-[0.24em] text-[#d4af78] sm:text-[8.5px] sm:tracking-[0.28em]">
                STUDIO &amp; CONSTRUCTION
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
                  `eyebrow relative py-2 transition-colors hover:text-[#e2c79a] ${
                    isActive
                      ? 'text-[#e2c79a] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-[#e2c79a]'
                      : 'text-alabaster/85'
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
              className="hidden items-center gap-2 rounded-full border sm:inline-flex border-[#d9b77f]/70 bg-[#d9b77f]/10 px-4 py-2.5 text-[10px] font-semibold tracking-[0.2em] text-[#f1dfc0] backdrop-blur-md transition-all hover:bg-[#d9b77f] hover:text-[#1a1611] sm:px-5"
            >
              CONSULTATION
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center border border-white/20 text-alabaster xl:hidden"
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
              className="w-full rounded-full bg-copper py-4 text-xs font-semibold tracking-[0.2em] text-obsidian"
            >
              PRIVATE CONSULTATION
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
