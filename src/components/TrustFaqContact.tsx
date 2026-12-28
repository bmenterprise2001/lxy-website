import { useState } from 'react'
import { ArrowUpRight, MessageCircle, Minus, Phone, Plus } from 'lucide-react'
import { BRAND, FAQS, TESTIMONIALS, whatsappLink } from '../data/site'

function AccordionItem({
  q,
  a,
  open,
  onClick,
}: {
  q: string
  a: string
  open: boolean
  onClick: () => void
}) {
  return (
    <div className="border-b border-[#D4AF78]/25">
      <button
        type="button"
        onClick={onClick}
        aria-expanded={open}
        className="flex w-full items-start justify-between gap-6 py-6 text-left transition-colors hover:text-copper"
      >
        <span className="font-serif text-2xl leading-snug text-alabaster sm:text-[28px]">{q}</span>
        <span
          className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center border transition-colors ${
            open ? 'border-copper bg-copper text-obsidian' : 'border-[#D4AF78]/25 text-alabaster'
          }`}
        >
          {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </span>
      </button>
      <div className="accordion-body" data-open={open}>
        <div>
          <p className="max-w-2xl pb-7 pr-10 text-sm font-light leading-[1.9] text-alabaster/70">
            {a}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function TrustFaqContact({
  testimonials = true,
  faq = true,
  contact = true,
}: {
  testimonials?: boolean
  faq?: boolean
  contact?: boolean
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <div className="section-velvet text-alabaster">
      {/* Client Testimonials */}
      {testimonials && (<section id="testimonials" className="border-b border-[#D4AF78]/25">
        <div className="mx-auto max-w-[1760px] px-5 py-20 sm:px-10 sm:py-28">
          <div className="border-b border-[#D4AF78]/25 pb-8">
            <p className="eyebrow text-copper">10 / CLIENT TRUST</p>
            <h2 className="mt-4 font-serif text-[clamp(2.6rem,5.4vw,5.2rem)] leading-[0.98] text-alabaster">
              Built on <span className="italic text-copper">confidence.</span>
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 divide-y divide-[#D4AF78]/25 border-b border-[#D4AF78]/25 md:grid-cols-3 md:divide-x md:divide-y-0">
            {TESTIMONIALS.map((item, i) => (
              <figure key={i} className="flex flex-col justify-between px-0 py-8 md:px-8 md:py-4 md:first:pl-0 md:last:pr-0">
                <div>
                  <span className="font-serif text-5xl leading-none text-copper">“</span>
                  <blockquote className="mt-2 font-serif text-[22px] italic leading-[1.38] text-alabaster sm:text-[26px]">
                    {item.quote}
                  </blockquote>
                </div>
                <figcaption className="mt-8 border-t border-[#D4AF78]/25 pt-4">
                  <p className="eyebrow text-alabaster">{item.attribution}</p>
                  <p className="mt-1 text-[11px] font-light text-alabaster/55">{item.location}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>)}

      {/* FAQ */}
      {faq && (<section id="faq" className="border-b border-[#D4AF78]/25">
        <div className="mx-auto max-w-[1760px] px-5 py-20 sm:px-10 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <p className="eyebrow text-copper">11 / FREQUENTLY ASKED</p>
                <h2 className="mt-5 font-serif text-[clamp(2.8rem,5.4vw,5.4rem)] leading-[0.98] text-alabaster">
                  Questions, <span className="italic text-copper">Clarified.</span>
                </h2>
                <p className="mt-6 max-w-sm text-sm font-light leading-[1.9] text-alabaster/65">
                  Straight answers about our services, timelines and how we work across Ahmedabad,
                  Gandhinagar &amp; Bhavnagar.
                </p>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="border-t border-[#D4AF78]/25">
                {FAQS.map((item, i) => (
                  <AccordionItem
                    key={item.q}
                    q={item.q}
                    a={item.a}
                    open={openFaq === i}
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>)}

      {/* Contact Section */}
      {contact && (<section id="contact">
        <div className="mx-auto max-w-[1760px] px-5 py-20 sm:px-10 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <p className="eyebrow text-copper">12 / PRIVATE CONSULTATION</p>
              <h2 className="mt-5 font-serif text-[clamp(2.8rem,5.8vw,5.8rem)] leading-[0.96] text-alabaster">
                Let&apos;s build <span className="italic text-copper">something lasting.</span>
              </h2>
              <p className="mt-6 max-w-lg text-sm font-light leading-[1.9] text-alabaster/70">
                {BRAND.heroTagline}
              </p>
              <p className="eyebrow mt-5 text-alabaster/55">{BRAND.tagline}</p>

              <div className="mt-10 border-t border-[#D4AF78]/25 pt-7">
                <p className="eyebrow text-alabaster/45">REGISTERED OFFICE</p>
                <p className="mt-3 max-w-md text-sm font-light leading-[1.8] text-alabaster/80">
                  {BRAND.address}
                </p>
                <p className="eyebrow mt-6 text-copper">{BRAND.serviceAreas}</p>
                <p className="mt-1 text-xs font-light text-alabaster/55">and across Gujarat</p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="card-luxe p-6 sm:p-9">
                <p className="eyebrow text-alabaster/50">SPEAK DIRECTLY WITH OUR PARTNERS</p>
                <div className="mt-6 divide-y divide-[#D4AF78]/25 border-y border-[#D4AF78]/25">
                  {BRAND.phones.map((phone) => (
                    <div key={phone.digits} className="flex flex-wrap items-center justify-between gap-3 py-5">
                      <a
                        href={`tel:+${phone.digits}`}
                        className="group flex items-center gap-3 font-mono text-lg text-alabaster transition-colors hover:text-copper sm:text-2xl"
                      >
                        <Phone className="h-4 w-4 text-copper" />
                        {phone.display}
                        {phone.primary && (
                          <span className="eyebrow border border-copper px-2 py-0.5 text-[8px] text-copper">
                            PRIMARY
                          </span>
                        )}
                      </a>
                      <a
                        href={whatsappLink(
                          `Hello ${BRAND.name}, I would like to inquire about a project.`,
                          phone.digits
                        )}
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
                <p className="mt-5 font-serif text-xl italic text-alabaster/70">
                  Private Studio Consultation
                </p>
                <a
                  href={whatsappLink(`Hello ${BRAND.name}, I would like to discuss my project.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-copper py-4 text-[10px] font-semibold tracking-[0.2em] text-obsidian transition-colors hover:bg-[#E5C794]"
                >
                  BEGIN THE CONVERSATION <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>)}
    </div>
  )
}
