import { useState } from 'react'
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import PageBanner from '../components/PageBanner'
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
        eyebrow="CONTACT"
        title="Private Studio"
        accent="Consultation"
        intro="Speak directly with our partners about your residence, workplace or renovation. Share a few details and we will arrange a site visit at your convenience."
        image="/images/ongoing/render-000.jpg"
        imageAlt="Foyer and pooja niche from the Signature Residence ongoing project"
      />

      <section className="section-rich border-b border-[#D4AF78]/25 text-alabaster">
        <div className="mx-auto grid max-w-[1760px] gap-12 px-5 py-20 sm:px-10 sm:py-28 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow text-copper">SPEAK DIRECTLY WITH OUR PARTNERS</p>
            <h2 className="mt-4 font-serif text-[clamp(2.3rem,4.6vw,4.2rem)] leading-[0.98]">
              Call, message, <span className="italic text-copper">or visit the studio.</span>
            </h2>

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

            <div className="mt-8 divide-y divide-[#D4AF78]/25 border-y border-[#D4AF78]/25">
              {BRAND.phones.map((p) => (
                <div key={p.digits} className="flex flex-wrap items-center justify-between gap-3 py-5">
                  <a
                    href={`tel:+${p.digits}`}
                    className="flex items-center gap-3 font-mono text-lg text-alabaster transition-colors hover:text-copper sm:text-2xl"
                  >
                    <Phone className="h-4 w-4 text-copper" />
                    {p.display}
                    {p.primary && (
                      <span className="eyebrow border border-copper px-2 py-0.5 text-[8px] text-copper">PRIMARY</span>
                    )}
                  </a>
                  <a
                    href={whatsappLink(`Hello ${BRAND.name}, I would like to inquire about a project.`, p.digits)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#D4AF78]/35 px-3 py-2 text-[10px] font-semibold tracking-[0.14em] text-alabaster transition-colors hover:border-copper hover:bg-copper hover:text-obsidian"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WHATSAPP
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={send} className="card-luxe p-6 sm:p-10">
              <p className="eyebrow text-copper">WHATSAPP ENQUIRY</p>
              <h2 className="mt-3 font-serif text-3xl text-alabaster sm:text-4xl">Tell us about your project</h2>
              <p className="mt-3 text-sm font-light leading-relaxed text-alabaster/65">
                Your enquiry opens in WhatsApp, addressed to our studio, so you can review it before sending.
              </p>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <label className="block">
                  <span className="eyebrow text-alabaster/55">YOUR NAME</span>
                  <input className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
                </label>
                <label className="block">
                  <span className="eyebrow text-alabaster/55">PHONE NUMBER</span>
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
                <span className="eyebrow text-alabaster/55">SERVICE OF INTEREST</span>
                <select className={field} value={service} onChange={(e) => setService(e.target.value)}>
                  {SERVICES.map((s) => (
                    <option key={s.name} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="mt-6 block">
                <span className="eyebrow text-alabaster/55">PROJECT NOTES</span>
                <textarea
                  className={`${field} min-h-[140px] resize-y`}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Location, approximate area, and the spaces you would like designed."
                />
              </label>

              <button
                type="submit"
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-copper py-4 text-[10px] font-semibold tracking-[0.2em] text-obsidian transition-colors hover:bg-[#E5C794]"
              >
                SEND ENQUIRY ON WHATSAPP <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
