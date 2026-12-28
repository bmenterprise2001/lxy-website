import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import ConsultationCta from '../components/ConsultationCta'
import { BRAND, PROCESS_PHASES, PROCESS_TIMELINE, SERVICES, VALUE_PILLARS } from '../data/site'

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        eyebrow="OUR SERVICES"
        title="Eight disciplines."
        accent="One accountable roof."
        intro="Architecture, interiors, visualisation, planning, civil construction, renovation, project management and turnkey delivery — coordinated by one studio from Satellite, Ahmedabad."
        image="/images/ongoing/render-003.jpg"
        imageAlt="Living room interior from the Signature Residence ongoing project"
      />

      <section className="section-velvet border-b border-[#D4AF78]/25 text-alabaster">
        <div className="mx-auto max-w-[1760px] px-5 py-20 sm:px-10 sm:py-28">
          <div className="grid grid-cols-1 gap-px border border-[#D4AF78]/25 bg-[#D4AF78]/25 md:grid-cols-2">
            {SERVICES.map((service, i) => (
              <article key={service.name} className="grid bg-[#15120E] sm:grid-cols-5">
                <div className="relative h-[220px] overflow-hidden sm:col-span-2 sm:h-auto sm:min-h-[280px]">
                  <img
                    src={service.image}
                    alt={`${service.name} — LXY Studio & Construction`}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center p-6 sm:col-span-3 sm:p-8">
                  <p className="eyebrow text-copper">0{i + 1} · {service.tag.split(' / ')[1]}</p>
                  <h2 className="mt-3 font-serif text-3xl leading-tight text-alabaster sm:text-[34px]">{service.name}</h2>
                  <p className="mt-4 text-sm font-light leading-[1.85] text-alabaster/70">{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-rich border-b border-[#D4AF78]/25 text-alabaster">
        <div className="mx-auto max-w-[1760px] px-5 py-20 sm:px-10 sm:py-24">
          <p className="eyebrow text-copper">OUR COMMITMENT</p>
          <h2 className="mt-4 font-serif text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.98]">
            Four principles, <span className="italic text-copper">held throughout.</span>
          </h2>
          <div className="mt-10 grid grid-cols-1 border-l border-t border-[#D4AF78]/25 sm:grid-cols-2 lg:grid-cols-4">
            {VALUE_PILLARS.map((pillar, i) => (
              <div key={pillar.title} className="border-b border-r border-[#D4AF78]/25 p-6 sm:p-7">
                <p className="eyebrow text-copper">0{i + 1}</p>
                <h3 className="mt-4 font-serif text-2xl text-alabaster">{pillar.title}</h3>
                <p className="mt-2 text-xs font-light leading-relaxed text-alabaster/65">{pillar.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-velvet border-b border-[#D4AF78]/25 text-alabaster">
        <div className="mx-auto max-w-[1760px] px-5 py-20 sm:px-10 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="eyebrow text-copper">FROM SKETCH TO STRUCTURE</p>
              <p className="mt-6 font-mono text-[clamp(2.4rem,4vw,3.8rem)] leading-none tracking-tight text-alabaster">
                {PROCESS_TIMELINE}
              </p>
              <p className="eyebrow mt-3 text-alabaster/55">TYPICAL DELIVERY WINDOW</p>
              <p className="mt-6 max-w-sm text-sm font-light leading-[1.85] text-alabaster/65">
                A clear, disciplined sequence — so you always know what is happening on site, what is
                being approved, and what comes next.
              </p>
              <Link
                to="/estimator"
                className="eyebrow mt-8 inline-flex items-center gap-2 text-copper transition-colors hover:text-alabaster"
              >
                ESTIMATE YOUR INVESTMENT <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="lg:col-span-8">
              <div className="border-t border-[#D4AF78]/25">
                {PROCESS_PHASES.map((phase) => (
                  <div key={phase.number} className="grid gap-3 border-b border-[#D4AF78]/25 py-7 sm:grid-cols-12 sm:gap-6 sm:py-8">
                    <div className="sm:col-span-2">
                      <span className="font-mono text-2xl text-copper">{phase.number}</span>
                    </div>
                    <div className="sm:col-span-5">
                      <h3 className="font-serif text-2xl leading-tight text-alabaster sm:text-[28px]">{phase.title}</h3>
                    </div>
                    <div className="sm:col-span-5">
                      <p className="text-xs font-light leading-[1.85] text-alabaster/65 sm:text-sm">{phase.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className="sr-only">{BRAND.name}</p>
        </div>
      </section>

      <ConsultationCta title="Commission a service," accent="or the complete project." />
    </>
  )
}
