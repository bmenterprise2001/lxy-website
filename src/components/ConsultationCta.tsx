import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { BRAND, whatsappLink } from '../data/site'

export default function ConsultationCta({
  eyebrow = 'PRIVATE STUDIO CONSULTATION',
  title = 'Let us shape your next space',
  accent = 'together.',
}: {
  eyebrow?: string
  title?: string
  accent?: string
}) {
  return (
    <section className="section-rich border-b border-[#D4AF78]/25 text-alabaster">
      <div className="mx-auto flex max-w-[1760px] flex-col gap-8 px-5 py-20 sm:px-10 sm:py-24 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow text-copper">{eyebrow}</p>
          <h2 className="mt-5 max-w-3xl font-serif text-[clamp(2.4rem,5vw,4.8rem)] leading-[0.98] text-alabaster">
            {title} <span className="italic text-copper">{accent}</span>
          </h2>
          <p className="eyebrow mt-5 text-alabaster/55">{BRAND.tagline}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-copper px-7 py-4 text-[10px] font-semibold tracking-[0.2em] text-obsidian transition-colors hover:bg-[#E5C794]"
          >
            SCHEDULE A SITE VISIT <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <a
            href={whatsappLink(`Hello ${BRAND.name}, I would like to schedule a private studio consultation.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF78]/35 px-7 py-4 text-[10px] font-semibold tracking-[0.2em] text-alabaster transition-colors hover:border-copper hover:text-copper"
          >
            MESSAGE US ON WHATSAPP
          </a>
        </div>
      </div>
    </section>
  )
}
