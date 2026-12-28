import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { PROCESS_PHASES, PROCESS_TIMELINE, SERVICES } from '../data/site'

export default function ServicesProcess({ overview = false }: { overview?: boolean }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="services" className="section-velvet border-b border-[#D4AF78]/25 text-alabaster">
      <div className="mx-auto max-w-[1760px] px-5 py-20 sm:px-10 sm:py-28">
        {/* Part A — Our Services */}
        <div className="border-b border-[#D4AF78]/25 pb-8">
          <p className="eyebrow text-copper">07 / OUR SERVICES</p>
          <h2 className="mt-4 font-serif text-[clamp(2.6rem,5.4vw,5.2rem)] leading-[0.98] text-alabaster">
            All disciplines. <span className="italic text-copper">One roof.</span>
          </h2>
        </div>

        <div className="mt-10 border-t border-[#D4AF78]/25">
          {SERVICES.map((service, i) => {
            const isOpen = openIndex === i
            return (
              <div key={service.name} className="border-b border-[#D4AF78]/25">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:bg-white/[0.04] sm:py-6"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-baseline gap-4 sm:gap-8">
                    <span className="eyebrow text-copper">0{i + 1}</span>
                    <h3 className="font-serif text-2xl leading-tight text-alabaster sm:text-[34px]">
                      {service.name}
                    </h3>
                  </div>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-colors ${
                      isOpen
                        ? 'border-copper bg-copper text-obsidian'
                        : 'border-[#D4AF78]/25 text-alabaster'
                    }`}
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <div className="accordion-body" data-open={isOpen}>
                  <div>
                    <div className="grid gap-6 pb-7 sm:grid-cols-12 sm:items-center">
                      <div className="sm:col-span-7 sm:pl-12 lg:pl-[72px]">
                        <p className="eyebrow text-alabaster/45">{service.tag}</p>
                        <p className="mt-3 max-w-xl text-sm font-light leading-[1.85] text-alabaster/75">
                          {service.description}
                        </p>
                      </div>
                      <div className="sm:col-span-5">
                        <div className="h-[180px] overflow-hidden border border-[#D4AF78]/25 sm:h-[150px]">
                          <img
                            src={service.image}
                            alt={`${service.name} — architectural detail`}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {overview && (
          <div className="mt-10 flex justify-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 border border-[#D4AF78]/45 px-7 py-3.5 text-[10px] font-semibold tracking-[0.2em] text-alabaster transition-colors hover:border-copper hover:bg-copper hover:text-obsidian"
            >
              EXPLORE ALL SERVICES <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}

        {/* Part B — From Sketch to Structure */}
        <div className="mt-24 border-t border-[#D4AF78]/25 pt-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="eyebrow text-copper">08 / FROM SKETCH TO STRUCTURE</p>
                <p className="mt-6 font-mono text-[clamp(2.4rem,4vw,3.8rem)] leading-none tracking-tight text-alabaster">
                  {PROCESS_TIMELINE}
                </p>
                <p className="eyebrow mt-3 text-alabaster/55">TYPICAL DELIVERY WINDOW</p>
                <p className="mt-6 max-w-sm text-sm font-light leading-[1.85] text-alabaster/65">
                  A clear, disciplined sequence — so you always know what is happening on site,
                  what is being approved, and what comes next.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="border-t border-[#D4AF78]/25">
                {PROCESS_PHASES.map((phase) => (
                  <div
                    key={phase.number}
                    className="grid gap-3 border-b border-[#D4AF78]/25 py-7 sm:grid-cols-12 sm:gap-6 sm:py-8"
                  >
                    <div className="sm:col-span-2">
                      <span className="font-mono text-2xl text-copper">{phase.number}</span>
                    </div>
                    <div className="sm:col-span-5">
                      <h3 className="font-serif text-2xl leading-tight text-alabaster sm:text-[28px]">
                        {phase.title}
                      </h3>
                    </div>
                    <div className="sm:col-span-5">
                      <p className="text-xs font-light leading-[1.85] text-alabaster/65 sm:text-sm">
                        {phase.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
