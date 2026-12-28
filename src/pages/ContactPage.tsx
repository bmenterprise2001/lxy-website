import { useState } from 'react'
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import BrochureDownload from '../components/BrochureDownload'
import { BRAND, SERVICES, whatsappLink } from '../data/site'

export default function ContactPage() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState(SERVICES[7].name)
  const [message, setMessage] = useState('')

  const send = (e: React.FormEvent) => {
    e.preventDefault()
    const text = [
      `Hello ${BRAND.name},`,
      name.trim() ? `My name is ${name.trim()}.` : '',
      phone.trim() ? `My contact number is ${phone.trim()}.` : '',
      `I would like to discuss: ${service}.`,
      message.trim() ? `Project notes: ${message.trim()}` : '',
      'I would like to arrange a private studio consultation.',
    ]
      .filter(Boolean)
      .join('\n')
    window.open(whatsappLink(text), '_blank', 'noopener,noreferrer')
  }

  const field =
    'mt-2 w-full border border-[#D4AF78]/25 bg-[#15120E] px-4 py-3 text-sm font-light text-alabaster outline-none transition-colors placeholder:text-muted focus:border-copper'

  return (
    <>
      <PageBanner
        eyebrow="PRIVATE CONSULTATION"
        title="Commission a"
        accent="Residence"
        intro="A private audience with the studio for a residence, workplace or considered renovation. Share a brief and we will arrange a studio visit at your convenience."
        image="/images/ongoing/render-000.webp"
        imageAlt="Foyer and pooja niche from the Signature Residence ongoing project"
      />

      <section className="section-rich border-b border-[#D4AF78]/25 text-alabaster">
        <div className="mx-auto grid max-w-[1760px] gap-12 px-5 py-20 sm:px-10 sm:py-28 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow text-copper">{BRAND.studioDesk}</p>
            <h2 className="mt-4 font-serif text-[clamp(2.3rem,4.6vw,4.2rem)] leading-[0.98]">
              LXY Studio &amp; Construction
            </h2>
            <p className="mt-4 font-serif text-2xl italic text-copper sm:text-3xl">
              {BRAND.consultationLabel}, by appointment.
            </p>

            <div className="mt-10 border-t border-[#D4AF78]/25 pt-6">
              <p className="eyebrow flex items-center gap-2 text-alabaster/45">
                <MapPin className="h-3.5 w-3.5 text-copper" /> REGISTERED OFFICE
              </p>
              <p className="mt-3 max-w-md text-sm font-light leading-[1.8] text-alabaster/80">{BRAND.address}</p>
              <p className="eyebrow mt-5 text-copper">{BRAND.serviceAreas}</p>
            </div>

            <div className="mt-8 border-t border-[#D4AF78]/25 pt-6">
              <p className="eyebrow flex items-center gap-2 text-alabaster/45">
                <Clock className="h-3.5 w-3.5 text-copper" /> STUDIO HOURS
              </p>
              <p className="mt-3 text-sm font-light leading-[1.8] text-alabaster/80">
                Consultations and site visits are arranged by prior appointment.
              </p>
            </div>

            <div className="mt-8 border-t border-[#D4AF78]/25 pt-6">
              <a
                href={`mailto:${BRAND.email}`}
                className="eyebrow inline-flex items-center gap-2 text-alabaster/70 transition-colors hover:text-copper"
              >
                <Mail className="h-3.5 w-3.5 text-copper" /> {BRAND.email}
              </a>
            </div>

            <div className="mt-8">
              <BrochureDownload />
            </div>

            <div className="mt-8 border-y border-[#D4AF78]/25 py-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`tel:+${BRAND.primaryPhone}`}
                  className="flex items-center gap-3 font-mono text-lg text-alabaster transition-colors hover:text-copper sm:text-2xl"
                >
                  <Phone className="h-4 w-4 text-copper" />
                  {BRAND.primaryPhoneDisplay}
                </a>
                <a
                  href={whatsappLink(`Hello ${BRAND.name}, I would like to request a private consultation.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#D4AF78]/35 px-3 py-2 text-[10px] font-semibold tracking-[0.14em] text-alabaster transition-colors hover:border-copper hover:bg-copper hover:text-obsidian"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WHATSAPP
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={send} className="card-luxe p-6 sm:p-10">
              <p className="eyebrow text-copper">PRIVATE CONSULTATION</p>
              <h2 className="mt-3 font-serif text-3xl text-alabaster sm:text-4xl">Share a brief with the studio</h2>
              <p className="mt-3 text-sm font-light leading-relaxed text-alabaster/65">
                Your note opens in WhatsApp, addressed to the studio, so you may review it before sending.
              </p>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <label className="block">
                  <span className="eyebrow text-alabaster/55">YOUR NAME</span>
                  <input className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
                </label>
                <label className="block">
                  <span className="eyebrow text-alabaster/55">TELEPHONE</span>
                  <input
                    className={field}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    inputMode="tel"
                    autoComplete="tel"
                  />
                </label>
              </div>

              <label className="mt-6 block">
                <span className="eyebrow text-alabaster/55">DISCIPLINE OF INTEREST</span>
                <select className={field} value={service} onChange={(e) => setService(e.target.value)}>
                  {SERVICES.map((s) => (
                    <option key={s.name} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="mt-6 block">
                <span className="eyebrow text-alabaster/55">COMMISSION NOTES</span>
                <textarea
                  className={`${field} min-h-[140px] resize-y`}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Location, approximate area, and the rooms you wish considered."
                />
              </label>

              <button
                type="submit"
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-copper py-4 text-[10px] font-semibold tracking-[0.2em] text-obsidian transition-colors hover:bg-[#E5C794]"
              >
                SCHEDULE A STUDIO VISIT <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
