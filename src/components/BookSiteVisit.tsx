import { useEffect, useState, type FormEvent } from 'react'
import { useLocation } from 'react-router-dom'
import { CalendarCheck, X } from 'lucide-react'
import { BRAND, whatsappLink } from '../data/site'
import { getEstimatorArea } from '../lib/estimatorBridge'

const CITIES = ['Ahmedabad', 'Gandhinagar', 'Bhavnagar'] as const
const SCOPES = ['Architecture', 'Interior', 'Turnkey', 'Renovation'] as const

export default function BookSiteVisit() {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const [city, setCity] = useState<(typeof CITIES)[number]>('Ahmedabad')
  const [scope, setScope] = useState<(typeof SCOPES)[number]>('Turnkey')
  const [area, setArea] = useState('')

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!open) return
    if (location.pathname.startsWith('/estimator')) {
      setArea(String(getEstimatorArea()))
    }
  }, [open, location.pathname])

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const lines = [
      `Hello ${BRAND.name},`,
      'I would like to book a free site visit.',
      `City: ${city}`,
      `Scope: ${scope}`,
      area.trim() ? `Approximate area: ${area.trim()} sq.ft.` : '',
      'Please share a convenient appointment window.',
    ].filter(Boolean)
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
    setOpen(false)
  }

  return (
    <>
      <button
        type="button"
        data-book-site-visit="true"
        onClick={() => setOpen(true)}
        className="fixed bottom-5 left-4 z-[65] inline-flex items-center gap-2 rounded-full border border-[#D4AF78]/55 bg-[#0B0A08]/88 px-4 py-3 text-[9px] font-semibold tracking-[0.16em] text-[#f1dfc0] shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-md transition-colors hover:border-[#D4AF78] hover:bg-[#D4AF78] hover:text-[#0B0A08] sm:bottom-7 sm:left-7 sm:text-[10px]"
      >
        <CalendarCheck className="h-3.5 w-3.5" />
        BOOK SITE VISIT
      </button>

      {open && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/65 p-0 backdrop-blur-sm sm:items-center sm:p-6">
          <form
            onSubmit={submit}
            className="w-full max-w-md border border-[#D4AF78]/35 bg-[#0B0A08] p-5 text-alabaster shadow-[0_0_60px_rgba(0,0,0,0.45)] sm:p-7"
            data-site-visit-drawer="true"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow text-copper">LXY STUDIO &amp; CONSTRUCTION</p>
                <h2 className="mt-2 font-serif text-3xl">Book a free site visit</h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-9 w-9 items-center justify-center border border-[#D4AF78]/30 text-alabaster/80"
                aria-label="Close site visit form"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <fieldset className="mt-6">
              <legend className="eyebrow text-copper">CITY</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {CITIES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCity(item)}
                    className={`rounded-full border px-3 py-2 text-[10px] tracking-[0.12em] ${
                      city === item ? 'border-copper bg-copper text-obsidian' : 'border-darkline text-alabaster/75'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-5">
              <legend className="eyebrow text-copper">SCOPE</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {SCOPES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setScope(item)}
                    className={`rounded-full border px-3 py-2 text-[10px] tracking-[0.12em] ${
                      scope === item ? 'border-copper bg-copper text-obsidian' : 'border-darkline text-alabaster/75'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="mt-5 block">
              <span className="eyebrow text-copper">APPROXIMATE AREA · OPTIONAL</span>
              <input
                type="number"
                min={1}
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="sq.ft."
                className="mt-3 w-full border border-[#D4AF78]/25 bg-[#15120E] px-4 py-3 text-sm text-alabaster outline-none focus:border-copper"
              />
            </label>

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center rounded-full bg-copper py-3.5 text-[10px] font-semibold tracking-[0.18em] text-obsidian"
            >
              SEND ON WHATSAPP
            </button>
          </form>
        </div>
      )}
    </>
  )
}
