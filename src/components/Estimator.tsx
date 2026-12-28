import { useMemo, useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { BRAND, ESTIMATOR_OPTIONS, SERVICES, whatsappLink } from '../data/site'

const SERVICE_NAMES = SERVICES.map((s) => s.name)
const areaFormat = (n: number) => n.toLocaleString('en-IN')

function formatINR(amount: number): string {
  if (amount >= 1e7) return `₹${(amount / 1e7).toFixed(2)} Cr`
  if (amount >= 1e5) {
    const lakhs = amount / 1e5
    return `₹${lakhs >= 10 ? Math.round(lakhs) : lakhs.toFixed(1).replace(/\.0$/, '')} L`
  }
  return `₹${Math.round(amount / 1000)}K`
}

export default function Estimator() {
  const [service, setService] = useState<string>('Turnkey Solutions')
  const [area, setArea] = useState<number>(2400)
  const [tierId, setTierId] = useState<string>('signature')
  const [addons, setAddons] = useState<string[]>(['cad3d'])

  const tier = ESTIMATOR_OPTIONS.tiers.find((t) => t.id === tierId) ?? ESTIMATOR_OPTIONS.tiers[1]

  const estimate = useMemo(() => {
    const baseRate = ESTIMATOR_OPTIONS.rates[service] ?? 1000
    const base = area * baseRate * tier.multiplier
    const addonRate = ESTIMATOR_OPTIONS.addons
      .filter((a) => addons.includes(a.id))
      .reduce((sum, a) => sum + a.rate, 0)
    const total = base * (1 + addonRate)
    const low = Math.round((total * 0.92) / 10000) * 10000
    const high = Math.round((total * 1.24) / 10000) * 10000

    const isBuild = ['Construction & Civil Works', 'Renovations & Modernization', 'Turnkey Solutions'].includes(service)
    const isInterior = service === 'Interior Design'
    const scale = area / 2500
    const minMonths = Math.max(1, Math.min(14, Math.round(isBuild ? 4 + scale * 1.6 : isInterior ? 2 + scale : 1.5 + scale * 0.6)))
    const maxMonths = Math.max(minMonths + 1, Math.min(14, Math.round(isBuild ? 6 + scale * 2.6 : isInterior ? 4 + scale * 1.6 : 3 + scale * 1.2)))

    const designShare = ESTIMATOR_OPTIONS.designShare[service] ?? 50
    return {
      low,
      high,
      rangeLabel: `${formatINR(low)} – ${formatINR(high)}`,
      timeline: `${minMonths} – ${maxMonths} ${maxMonths === 1 ? 'Month' : 'Months'}`,
      designShare,
      buildShare: 100 - designShare,
    }
  }, [service, area, tier, addons])

  const toggleAddon = (id: string) =>
    setAddons((prev) => (prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]))

  const selectedAddonNames = ESTIMATOR_OPTIONS.addons
    .filter((a) => addons.includes(a.id))
    .map((a) => a.name)

  const message = [
    `Hello ${BRAND.name},`,
    'I would like to share my project investment estimate:',
    `Service / Project Type: ${service}`,
    `Approximate Built-Up Area: ${areaFormat(area)} sq.ft.`,
    `Material & Craft Tier: ${tier.name}`,
    `Scope Add-ons: ${selectedAddonNames.length ? selectedAddonNames.join(', ') : 'None selected'}`,
    `Indicative Investment Range: ${estimate.rangeLabel}`,
    `Estimated Timeline: ${estimate.timeline}`,
    'Please guide me on the next steps.',
  ].join('\n')

  return (
    <section id="estimator" className="section-velvet border-b border-darkline text-alabaster">
      <div className="mx-auto max-w-[1760px] px-5 py-20 sm:px-10 sm:py-28">
        <div className="flex flex-col gap-4 border-b border-darkline pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-copper">09 / LIVE PROJECT INVESTMENT ESTIMATOR</p>
            <h2 className="mt-4 font-serif text-[clamp(2.6rem,5.4vw,5.2rem)] leading-[0.98] text-alabaster">
              Know your <span className="italic text-brass">starting point.</span>
            </h2>
          </div>
          <p className="max-w-sm text-xs font-light leading-relaxed text-muted">
            Configure your requirements for an indicative Indian-rupee range before you speak with
            our team. Final quotation follows a site survey and detailed scope.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
          {/* Left column: inputs */}
          <div className="space-y-10 lg:col-span-7 lg:border-r lg:border-darkline lg:pr-12">
            {/* Service / Project Type */}
            <div>
              <p className="eyebrow text-copper">01 / SERVICE / PROJECT TYPE</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {SERVICE_NAMES.map((name) => {
                  const active = service === name
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => setService(name)}
                      aria-pressed={active}
                      className={`rounded-full border px-4 py-2.5 text-[11px] font-medium tracking-wide transition-all ${
                        active
                          ? 'border-copper bg-copper text-obsidian shadow-[0_0_22px_rgba(212,175,120,0.28)]'
                          : 'border-darkline bg-white/[0.02] text-alabaster/70 hover:border-brass/60 hover:text-alabaster'
                      }`}
                    >
                      {name}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Approximate Built-Up Area */}
            <div className="border-t border-darkline pt-8">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="eyebrow text-copper">02 / APPROXIMATE BUILT-UP AREA</p>
                  <p className="mt-2 text-xs font-light text-muted">Slide to match your carpet / built-up area</p>
                </div>
                <p className="font-mono text-2xl text-alabaster sm:text-3xl">
                  {areaFormat(area)} <span className="text-sm text-muted">sq.ft.</span>
                </p>
              </div>
              <input
                type="range"
                min={500}
                max={15000}
                step={100}
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="lxy-range mt-7"
                aria-label="Approximate built-up area in square feet"
              />
              <div className="mt-3 flex justify-between font-mono text-[10px] text-muted">
                <span>500 SQ.FT.</span>
                <span>15,000 SQ.FT.</span>
              </div>
            </div>

            {/* Material & Craft Tier */}
            <div className="border-t border-darkline pt-8">
              <p className="eyebrow text-copper">03 / MATERIAL &amp; CRAFT TIER</p>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {ESTIMATOR_OPTIONS.tiers.map((t) => {
                  const active = t.id === tierId
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTierId(t.id)}
                      aria-pressed={active}
                      className={`border p-4 text-left transition-all ${
                        active
                          ? 'border-copper bg-copper/15'
                          : 'border-darkline bg-white/[0.02] hover:border-brass/50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-xl text-alabaster">{t.name}</span>
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                            active ? 'border-copper bg-copper text-obsidian' : 'border-muted/60'
                          }`}
                        >
                          {active && <Check className="h-2.5 w-2.5" />}
                        </span>
                      </div>
                      <p className="mt-2 text-[11px] font-light leading-relaxed text-muted">
                        {t.note}
                      </p>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Scope Add-ons */}
            <div className="border-t border-darkline pt-8">
              <p className="eyebrow text-copper">04 / SCOPE ADD-ONS</p>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ESTIMATOR_OPTIONS.addons.map((addon) => {
                  const checked = addons.includes(addon.id)
                  return (
                    <label
                      key={addon.id}
                      className={`flex cursor-pointer items-center gap-3 border px-4 py-3.5 text-xs transition-colors ${
                        checked
                          ? 'border-copper bg-copper/10 text-alabaster'
                          : 'border-darkline text-alabaster/70 hover:border-brass/40'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAddon(addon.id)}
                        className="sr-only"
                      />
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center border ${
                          checked ? 'border-copper bg-copper text-obsidian' : 'border-muted/60'
                        }`}
                      >
                        {checked && <Check className="h-3 w-3" />}
                      </span>
                      {addon.name}
                    </label>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right column: live outputs */}
          <div className="lg:col-span-5 lg:pl-12">
            <div className="lg:sticky lg:top-28 border border-darkline bg-[#15120E] p-6 sm:p-8">
              <p className="eyebrow text-muted">INDICATIVE INVESTMENT RANGE</p>
              <p className="mt-4 font-serif text-[clamp(2.6rem,5vw,4.4rem)] leading-[1.02] text-alabaster">
                {estimate.rangeLabel}
              </p>
              <p className="mt-2 text-[11px] font-light text-muted">
                For {service} · {areaFormat(area)} sq.ft. · {tier.name}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-4 border-y border-darkline py-5">
                <div>
                  <p className="eyebrow text-muted">ESTIMATED TIMELINE</p>
                  <p className="mt-2 font-mono text-lg text-brass">{estimate.timeline}</p>
                </div>
                <div>
                  <p className="eyebrow text-muted">SELECTED ADD-ONS</p>
                  <p className="mt-2 font-mono text-lg text-alabaster">
                    {selectedAddonNames.length.toString().padStart(2, '0')}
                  </p>
                </div>
              </div>

              {/* Segmented allocation bar */}
              <div className="mt-7">
                <p className="eyebrow text-muted">ALLOCATION SPLIT</p>
                <div className="mt-4 flex h-3 w-full overflow-hidden border border-darkline">
                  <div
                    className="bg-copper transition-all duration-500"
                    style={{ width: `${estimate.designShare}%` }}
                  />
                  <div
                    className="bg-brass transition-all duration-500"
                    style={{ width: `${estimate.buildShare}%` }}
                  />
                </div>
                <div className="mt-4 flex justify-between gap-4 text-[10px]">
                  <div>
                    <span className="inline-block h-2 w-2 bg-copper" />
                    <span className="ml-2 text-alabaster/80">
                      Design &amp; Engineering · {estimate.designShare}%
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-alabaster/80">
                      Materials &amp; Build Execution · {estimate.buildShare}%
                    </span>
                    <span className="ml-2 inline-block h-2 w-2 bg-brass" />
                  </div>
                </div>
              </div>

              <a
                href={whatsappLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-copper py-4 text-[10px] font-semibold tracking-[0.2em] text-obsidian transition-all hover:bg-[#E5C794] hover:shadow-[0_0_30px_rgba(212,175,120,0.35)]"
              >
                SEND THIS ESTIMATE ON WHATSAPP
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="mt-4 text-center text-[10px] font-light leading-relaxed text-muted">
                Indicative range only. Not a final quotation — subject to site conditions and
                detailed scope. {BRAND.serviceAreas}.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
