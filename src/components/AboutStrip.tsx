import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { BRAND, VALUE_PILLARS } from '../data/site'

export default function AboutStrip() {
  return (
    <section id="studio" className="section-rich border-b border-[#D4AF78]/25 text-alabaster">
      <div className="mx-auto max-w-[1760px] px-5 py-20 sm:px-10 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="eyebrow text-copper">03 / THE STUDIO</p>
            <h2 className="mt-6 font-serif text-[clamp(2.5rem,5.4vw,5.2rem)] leading-[0.98] tracking-tight text-alabaster">
              One atelier for{' '}
              <span className="italic text-copper">architecture,</span> interiors &amp; making.
            </h2>
            <p className="mt-5 text-xs font-semibold tracking-[0.16em] text-alabaster/70 sm:text-sm">
              BRICKS, WIRES, PIPES &amp; PERFECTION. ALL UNDER ONE ROOF.
            </p>
            <p className="mt-6 max-w-2xl text-sm font-light leading-[1.9] text-alabaster/70 sm:text-base">
              {BRAND.name} is an architecture, interior, bespoke furniture and civil construction
              atelier in Satellite, Ahmedabad. Design intent and site execution are held under one
              roof, so the residence or workplace that is drawn is the one that is made, down to the
              last joint and finish.
            </p>
            <p className="eyebrow mt-7 text-alabaster/50">{BRAND.tagline}</p>
            <Link
              to="/studio"
              className="eyebrow mt-7 inline-flex items-center gap-2 text-copper transition-colors hover:text-alabaster"
            >
              ENTER THE STUDIO <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-[300px] overflow-hidden border border-[#D4AF78]/25 sm:h-[420px]">
              <img
                src="/images/about-studio.jpg"
                alt="Architectural detailing by LXY Studio & Construction"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 flex items-center justify-between bg-charcoal/85 px-4 py-3 text-alabaster backdrop-blur-sm">
                <span className="eyebrow text-alabaster/85">SATELLITE, AHMEDABAD</span>
                <span className="eyebrow text-brass">23.0225° N, 72.5714° E</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Value Pillars — 1px architectural strip */}
        <div className="mt-16 grid grid-cols-1 border-t border-l border-[#D4AF78]/25 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_PILLARS.map((pillar, i) => (
            <div key={pillar.title} className="border-r border-b border-[#D4AF78]/25 p-6 sm:p-7">
              <p className="eyebrow text-copper">0{i + 1}</p>
              <h3 className="mt-4 font-serif text-2xl text-alabaster">{pillar.title}</h3>
              <p className="mt-2 text-xs font-light leading-relaxed text-alabaster/60">
                {pillar.note}
              </p>
            </div>
          ))}
        </div>

        {/* Firm identity + service areas */}
        <div className="mt-10 flex flex-col gap-6 border-t border-[#D4AF78]/25 pt-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-muted">{BRAND.studioDesk}</p>
            <p className="mt-3 font-serif text-2xl text-alabaster sm:text-3xl">
              LXY Studio &amp; Construction
            </p>
            <p className="mt-2 text-xs font-light text-alabaster/60">{BRAND.consultationLabel}</p>
          </div>
          <div className="md:text-right">
            <p className="eyebrow text-copper">{BRAND.serviceAreas}</p>
            <p className="mt-2 text-xs font-light text-alabaster/60">and across Gujarat</p>
          </div>
        </div>
      </div>
    </section>
  )
}
