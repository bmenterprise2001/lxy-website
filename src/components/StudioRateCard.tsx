import { useMemo, useState, type FormEvent } from 'react'
import { Check, Copy, RotateCcw, Save, X } from 'lucide-react'
import {
  ESTIMATOR_STUDIO_PIN,
  SERVICE_RATE_KEYS,
  defaultRateCard,
  encodeRateCard,
  isStudioUnlocked,
  setStudioUnlocked,
  type EstimatorRateCard,
} from '../data/estimatorRates'

type StudioRateCardProps = {
  card: EstimatorRateCard
  onChange: (card: EstimatorRateCard) => void
  onSave: () => void
  onReset: () => void
  onClose: () => void
}

function parseNumber(value: string, fallback: number) {
  const next = Number(value)
  return Number.isFinite(next) ? next : fallback
}

export default function StudioRateCard({ card, onChange, onSave, onReset, onClose }: StudioRateCardProps) {
  const [unlocked, setUnlocked] = useState(() => isStudioUnlocked())
  const [pin, setPin] = useState('')
  const [pinError, setPinError] = useState(false)
  const [savedNote, setSavedNote] = useState('')
  const [copied, setCopied] = useState(false)

  const shareUrl = useMemo(() => {
    const url = new URL('/estimator/', window.location.origin)
    url.searchParams.set('rates', encodeRateCard(card))
    return url.toString()
  }, [card])

  const unlock = (event: FormEvent) => {
    event.preventDefault()
    if (pin.trim() === ESTIMATOR_STUDIO_PIN) {
      setStudioUnlocked(true)
      setUnlocked(true)
      setPinError(false)
      setPin('')
      return
    }
    setPinError(true)
  }

  const updateRate = (service: (typeof SERVICE_RATE_KEYS)[number], value: string) => {
    const parsed = parseNumber(value, card.rates[service])
    onChange({
      ...card,
      rates: { ...card.rates, [service]: parsed },
    })
  }

  const updateTier = (id: string, value: string) => {
    onChange({
      ...card,
      tiers: card.tiers.map((tier) =>
        tier.id === id ? { ...tier, multiplier: parseNumber(value, tier.multiplier) } : tier
      ),
    })
  }

  const updateAddon = (id: string, value: string) => {
    onChange({
      ...card,
      addons: card.addons.map((addon) =>
        addon.id === id ? { ...addon, rate: parseNumber(value, addon.rate) / 100 } : addon
      ),
    })
  }

  const save = () => {
    onSave()
    setSavedNote('Rates saved in this browser.')
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
      return
    } catch {
      /* fall through to the visible field */
    }
    const field = document.getElementById('studio-rate-share-url') as HTMLInputElement | null
    if (field) {
      field.focus()
      field.select()
      try {
        document.execCommand('copy')
        setCopied(true)
        window.setTimeout(() => setCopied(false), 2200)
      } catch {
        setCopied(false)
      }
    }
  }

  const reset = () => {
    onReset()
    onChange(defaultRateCard())
    setSavedNote('Restored Ahmedabad baseline rates.')
  }

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      data-studio-rate-card="true"
      role="dialog"
      aria-modal="true"
      aria-labelledby="studio-rate-card-title"
    >
      <div className="flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden border border-[#D4AF78]/35 bg-[#0B0A08] text-alabaster shadow-[0_0_80px_rgba(0,0,0,0.55)] sm:max-h-[88dvh]">
        <div className="flex items-start justify-between gap-4 border-b border-[#D4AF78]/25 px-5 py-4 sm:px-7">
          <div>
            <p className="eyebrow text-copper">LXY STUDIO &amp; CONSTRUCTION</p>
            <h2 id="studio-rate-card-title" className="mt-2 font-serif text-3xl text-alabaster">
              Partner Rate Card
            </h2>
            <p className="mt-2 text-[11px] font-light text-muted">Partner PIN required to edit studio rates</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center border border-[#D4AF78]/30 text-alabaster/80 hover:border-[#D4AF78] hover:text-[#e2c79a]"
            aria-label="Close partner rate card"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!unlocked ? (
          <form onSubmit={unlock} className="space-y-5 px-5 py-8 sm:px-7">
            <label className="block">
              <span className="eyebrow text-copper">STUDIO PIN</span>
              <input
                type="password"
                inputMode="numeric"
                autoComplete="off"
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value)
                  setPinError(false)
                }}
                className="mt-3 w-full border border-[#D4AF78]/30 bg-[#15120E] px-4 py-3 font-mono text-lg tracking-[0.3em] text-alabaster outline-none focus:border-[#D4AF78]"
                aria-label="Studio PIN"
              />
            </label>
            {pinError && <p className="text-xs text-[#e2c79a]">That PIN is not recognised. Please try again.</p>}
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-copper px-6 py-3 text-[10px] font-semibold tracking-[0.2em] text-obsidian"
            >
              UNLOCK RATE CARD
            </button>
          </form>
        ) : (
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="min-h-0 flex-1 space-y-8 overflow-y-auto px-5 py-6 sm:px-7">
              <section>
                <p className="eyebrow text-copper">SERVICE RATES · ₹ / SQ.FT.</p>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {SERVICE_RATE_KEYS.map((service) => (
                    <label key={service} className="border border-[#D4AF78]/20 bg-[#15120E] px-4 py-3">
                      <span className="block text-[11px] text-alabaster/80">{service}</span>
                      <input
                        type="number"
                        min={1}
                        step={1}
                        value={card.rates[service]}
                        onChange={(e) => updateRate(service, e.target.value)}
                        onFocus={(e) => e.currentTarget.select()}
                        className="mt-2 w-full bg-transparent font-mono text-lg text-alabaster outline-none"
                        aria-label={`${service} rate per square foot`}
                      />
                    </label>
                  ))}
                </div>
              </section>

              <section>
                <p className="eyebrow text-copper">TIER MULTIPLIERS</p>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {card.tiers.map((tier) => (
                    <label key={tier.id} className="border border-[#D4AF78]/20 bg-[#15120E] px-4 py-3">
                      <span className="block text-[11px] text-alabaster/80">{tier.name}</span>
                      <input
                        type="number"
                        min={0.1}
                        step={0.01}
                        value={tier.multiplier}
                        onChange={(e) => updateTier(tier.id, e.target.value)}
                        className="mt-2 w-full bg-transparent font-mono text-lg text-alabaster outline-none"
                        aria-label={`${tier.name} multiplier`}
                      />
                    </label>
                  ))}
                </div>
              </section>

              <section>
                <p className="eyebrow text-copper">ADD-ON UPLIFT · %</p>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {card.addons.map((addon) => (
                    <label key={addon.id} className="border border-[#D4AF78]/20 bg-[#15120E] px-4 py-3">
                      <span className="block text-[11px] text-alabaster/80">{addon.name}</span>
                      <input
                        type="number"
                        min={0}
                        step={0.1}
                        value={Number((addon.rate * 100).toFixed(2))}
                        onChange={(e) => updateAddon(addon.id, e.target.value)}
                        className="mt-2 w-full bg-transparent font-mono text-lg text-alabaster outline-none"
                        aria-label={`${addon.name} uplift percent`}
                      />
                    </label>
                  ))}
                </div>
              </section>

              <section>
                <p className="eyebrow text-copper">INDICATIVE RANGE BAND</p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <label className="border border-[#D4AF78]/20 bg-[#15120E] px-4 py-3">
                    <span className="block text-[11px] text-alabaster/80">Low factor</span>
                    <input
                      type="number"
                      min={0.5}
                      step={0.01}
                      value={card.rangeLow}
                      onChange={(e) => onChange({ ...card, rangeLow: parseNumber(e.target.value, card.rangeLow) })}
                      className="mt-2 w-full bg-transparent font-mono text-lg text-alabaster outline-none"
                      aria-label="Range low factor"
                    />
                  </label>
                  <label className="border border-[#D4AF78]/20 bg-[#15120E] px-4 py-3">
                    <span className="block text-[11px] text-alabaster/80">High factor</span>
                    <input
                      type="number"
                      min={0.5}
                      step={0.01}
                      value={card.rangeHigh}
                      onChange={(e) => onChange({ ...card, rangeHigh: parseNumber(e.target.value, card.rangeHigh) })}
                      className="mt-2 w-full bg-transparent font-mono text-lg text-alabaster outline-none"
                      aria-label="Range high factor"
                    />
                  </label>
                </div>
              </section>
            </div>

            <div className="border-t border-[#D4AF78]/25 px-5 py-4 sm:px-7">
              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={save}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-copper px-4 py-3 text-[10px] font-semibold tracking-[0.18em] text-obsidian"
                >
                  <Save className="h-3.5 w-3.5" />
                  SAVE RATES
                </button>
                <button
                  type="button"
                  onClick={copyLink}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#D4AF78]/50 px-4 py-3 text-[10px] font-semibold tracking-[0.18em] text-[#f1dfc0]"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'LINK COPIED' : 'COPY CUSTOM RATE LINK'}
                </button>
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#D4AF78]/30 px-4 py-3 text-[10px] font-semibold tracking-[0.18em] text-alabaster/80"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  RESET TO DEFAULTS
                </button>
              </div>
              <label className="mt-3 block">
                <span className="sr-only">Custom rate link</span>
                <input
                  id="studio-rate-share-url"
                  readOnly
                  value={shareUrl}
                  className="w-full border border-[#D4AF78]/20 bg-[#15120E] px-3 py-2 font-mono text-[10px] text-muted outline-none"
                />
              </label>
              {savedNote && <p className="mt-3 text-center text-[11px] text-muted">{savedNote}</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
