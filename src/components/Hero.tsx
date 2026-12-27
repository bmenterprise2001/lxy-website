import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown } from 'lucide-react'
import { BRAND } from '../data/site'
import { scrollToSection } from '../lib/scroll'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { yPercent: -6, scale: 1.08 },
          {
            yPercent: 10,
            scale: 1.12,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        )
      }
      gsap.fromTo(
        '.hero-anim',
        { y: 34, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.15, stagger: 0.12, ease: 'power3.out', delay: 0.15 }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-obsidian"
    >
      {/* Background photograph + dark vignette */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          ref={bgRef}
          src="/images/hero.jpg"
          alt="Luxury architectural interior by LXY Studio & Construction"
          className="h-full w-full object-cover object-center will-change-transform"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/45 to-obsidian/95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(17,17,16,0.72)_100%)]" />
      </div>

      {/* Architectural framing lines */}
      <div className="pointer-events-none absolute inset-x-6 top-[74px] bottom-6 border-x border-white/10 sm:inset-x-10" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1760px] flex-1 flex-col items-center justify-center px-6 pb-16 pt-28 text-center sm:px-10">
        <p className="hero-anim eyebrow mb-7 text-alabaster/80 sm:mb-9">
          {BRAND.name} <span className="mx-2 text-copper">·</span> {BRAND.tagline}
        </p>

        <h1 className="hero-anim max-w-[1150px] leading-[0.9]">
          <span className="block font-sans text-[clamp(3.1rem,10.4vw,9.4rem)] font-light tracking-[0.14em] text-alabaster">
            FORM
          </span>
          <span className="block font-serif text-[clamp(4rem,13vw,11.5rem)] font-normal italic leading-[0.82] text-[#e6d2bb]">
            sculpts
          </span>
          <span className="block font-sans text-[clamp(3.1rem,10.4vw,9.4rem)] font-light tracking-[0.14em] text-alabaster">
            SILENCE
          </span>
        </h1>

        {/* Official tagline, featured prominently */}
        <div className="hero-anim mt-8 max-w-3xl border-y border-white/20 px-4 py-5 sm:mt-10 sm:px-8 sm:py-6">
          <p className="text-[clamp(0.85rem,1.7vw,1.25rem)] font-semibold tracking-[0.12em] text-alabaster sm:tracking-[0.18em]">
            BRICKS, WIRES, PIPES &amp; PERFECTION.{' '}
            <span className="font-serif text-[1.25em] font-normal italic text-[#d9a484]">
              ALL UNDER ONE ROOF.
            </span>
          </p>
        </div>

        <p className="hero-anim mt-7 max-w-2xl text-xs font-light leading-relaxed tracking-[0.04em] text-alabaster/75 sm:text-sm">
          Architecture, Interiors, Bespoke Furniture &amp; Turnkey Civil Construction — Serving
          Ahmedabad, Gandhinagar &amp; Bhavnagar.
        </p>
      </div>

      {/* Bottom architectural metadata bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1760px] flex-col gap-4 px-6 pb-7 sm:flex-row sm:items-end sm:justify-between sm:px-10">
        <p className="eyebrow text-alabaster/70">{BRAND.coordinates}</p>
        <button
          type="button"
          onClick={() => scrollToSection('showroom')}
          className="eyebrow group inline-flex items-center gap-3 text-alabaster/80 transition-colors hover:text-copper"
        >
          SCROLL TO WALK THROUGH
          <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-1" />
        </button>
      </div>
    </section>
  )
}
