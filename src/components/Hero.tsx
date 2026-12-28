import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { scrollToSection } from '../lib/scroll'

const SLIDES = [
  {
    src: '/images/ongoing/render-002.webp',
    alt: 'Signature Residence living room with arched fluted-glass partition by LXY Studio & Construction',
    position: '50% 55%',
    mobilePosition: '46% 50%',
  },
  {
    src: '/images/ongoing/render-003.webp',
    alt: 'Signature Residence lounge with curved bouclé sofa and arched niches',
    position: '50% 55%',
    mobilePosition: '58% 50%',
  },
  {
    src: '/images/ongoing/render-000.webp',
    alt: 'Signature Residence foyer with Krishna pooja niche and teak console',
    position: '50% 50%',
    mobilePosition: '62% 50%',
  },
]

const INTRO_KEY = 'lxy-intro-seen'

function shouldPlayIntro() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return sessionStorage.getItem(INTRO_KEY) !== '1'
  } catch {
    return true
  }
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const [slide, setSlide] = useState(0)
  const [intro, setIntro] = useState<boolean>(() => shouldPlayIntro())
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  )

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Opening reveal: plays once per session, then the curtain unmounts completely
  useEffect(() => {
    if (!intro) return
    try {
      sessionStorage.setItem(INTRO_KEY, '1')
    } catch {
      /* storage unavailable */
    }
    const timer = window.setTimeout(() => setIntro(false), 1250)
    return () => window.clearTimeout(timer)
  }, [intro])

  // Cross-fade the real Signature Residence renders
  useEffect(() => {
    const id = window.setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 6500)
    return () => window.clearInterval(id)
  }, [])

  const delay = (base: number) => ({ animationDelay: `${intro ? base + 0.42 : base}s` })

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex h-[100svh] min-h-[600px] w-full flex-col overflow-hidden bg-obsidian"
    >
      {/* Sunlit real renders + Ken Burns */}
      <div className="absolute inset-0 overflow-hidden">
        {SLIDES.map((s, i) => (
          <div
            key={s.src}
            className={`hero-slide absolute inset-0 ${i === slide ? 'is-active' : ''}`}
            aria-hidden={i !== slide}
          >
            <img
              src={s.src}
              alt={s.alt}
              className={`hero-kenburns h-full w-full object-cover ${intro && i === 0 ? 'hero-kenburns-intro' : ''}`}
              style={{ objectPosition: isMobile ? s.mobilePosition : s.position }}
              loading="eager"
              decoding="async"
            />
          </div>
        ))}

        {/* Directional scrim: darkest bottom-left behind the typography, light top fade for the navbar */}
        <div className="hero-scrim pointer-events-none absolute inset-0" />
      </div>

      {/* Copy — bottom-left, leaving the centre-right of the render luminous */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1760px] flex-1 flex-col justify-end px-6 pb-[5.5rem] pt-28 sm:px-10 sm:pb-28 lg:px-14 lg:pb-32">
        <div className="max-w-[760px]">
          <p
            className="hero-rise eyebrow mb-5 text-[9px] tracking-[0.26em] text-[#e2c79a] sm:mb-7 sm:text-[11px] sm:tracking-[0.32em]"
            style={delay(0.05)}
          >
            ARCHITECTURE • INTERIORS • TURNKEY CONSTRUCTION
          </p>

          <h1 className="hero-rise font-serif leading-[0.92] text-alabaster" style={delay(0.14)}>
            <span className="block text-[clamp(3.4rem,8.6vw,8.2rem)] font-medium tracking-[-0.01em] [text-shadow:0_2px_30px_rgba(10,9,8,0.35)]">
              Spaces Crafted
            </span>
            <span className="block font-normal italic text-[#e6c896] [text-shadow:0_2px_30px_rgba(10,9,8,0.35)] text-[clamp(3.6rem,9vw,8.6rem)]">
              to Endure.
            </span>
          </h1>

          <p
            className="hero-rise mt-5 max-w-[34rem] text-[13.5px] font-light leading-relaxed text-alabaster/90 sm:mt-7 sm:text-base"
            style={delay(0.24)}
          >
            Bespoke residential interiors &amp; turnkey construction across Ahmedabad, Gandhinagar
            &amp; Bhavnagar.
          </p>

          <div className="hero-rise mt-7 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4" style={delay(0.34)}>
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#d9b77f] px-6 py-3.5 text-[10.5px] font-semibold tracking-[0.2em] text-[#1a1611] shadow-[0_12px_36px_rgba(0,0,0,0.28)] transition-all hover:bg-[#e6c896] hover:shadow-[0_14px_44px_rgba(217,183,127,0.35)] sm:px-8 sm:py-4 sm:text-[11px]"
            >
              EXPLORE PROJECTS
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/estimator"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF78]/25 bg-[rgba(11,10,8,0.88)] px-6 py-3.5 text-[10.5px] font-semibold tracking-[0.2em] text-alabaster transition-all hover:border-white/80 hover:bg-white/20 sm:px-8 sm:py-4 sm:text-[11px]"
            >
              ESTIMATE YOUR SPACE
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom indicator */}
      <div className="absolute inset-x-0 bottom-0 z-10 mx-auto flex w-full max-w-[1760px] items-center justify-between px-6 pb-6 sm:px-10 sm:pb-8 lg:px-14">
        <p className="hero-rise eyebrow hidden text-alabaster/75 sm:block" style={delay(0.5)}>
          PLAN • DESIGN • BUILD • TRANSFORM
        </p>
        <div className="hero-rise hidden items-center gap-2" style={delay(0.5)} aria-hidden="true">
          {SLIDES.map((s, i) => (
            <span
              key={s.src}
              className={`h-px transition-all duration-700 ${i === slide ? 'w-8 bg-[#e2c79a]' : 'w-4 bg-white/40'}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => scrollToSection('showroom')}
          className="hero-rise eyebrow group inline-flex items-center gap-3 text-alabaster/80 transition-colors hover:text-[#e2c79a]"
          style={delay(0.5)}
        >
          SCROLL TO WALK THROUGH
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/35">
            <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
          </span>
        </button>
      </div>

      {/* Architectural opening reveal curtain */}
      {intro && (
        <div className="intro-curtain pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-[#0d0c0a]" aria-hidden="true">
          <div className="intro-curtain-inner flex flex-col items-center gap-5 px-6">
            <img src="/images/lxy-logo-mark.png" alt="" className="h-16 w-auto sm:h-20" />
            <span className="h-px w-16 bg-[#d4af78]/70" />
            <p className="text-center font-serif text-xl tracking-[0.28em] text-[#f4ede2] sm:text-2xl">
              LXY STUDIO &amp; CONSTRUCTION
            </p>
          </div>
          <span className="absolute inset-x-0 bottom-0 h-px bg-[#d4af78]/60" />
        </div>
      )}
    </section>
  )
}
