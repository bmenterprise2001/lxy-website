/**
 * LXY Studio & Construction — Estimator rate card
 *
 * Indicative Ahmedabad / Gujarat residential baselines in INR per sq.ft.
 * Signature tier uses these figures directly (multiplier 1.0). Essential and
 * Bespoke Luxury scale from the same baseline.
 *
 * These are studio starting points for Ahmedabad, Gandhinagar and Bhavnagar
 * residential interiors and civil / turnkey work — calibrated to local Gujarat
 * market ranges rather than inflated metro luxury rates.
 *
 * Partners open the private editor at `/estimator/?rates=edit`.
 * The public `/estimator/` page never shows a rate editor.
 * Overrides persist in localStorage and can be shared as `?rates=` links.
 */

export const ESTIMATOR_RATES_STORAGE_KEY = 'lxy-studio-estimator-rates'
export const ESTIMATOR_RATES_SESSION_KEY = 'lxy-studio-rates-unlocked'
export const ESTIMATOR_STUDIO_PIN = '2026'

export const SERVICE_RATE_KEYS = [
  'Architectural Design',
  'Interior Design',
  '3D Visualization',
  'Space Planning & Layout',
  'Construction & Civil Works',
  'Renovations & Modernization',
  'Project Management',
  'Turnkey Solutions',
] as const

export type ServiceRateKey = (typeof SERVICE_RATE_KEYS)[number]

export type EstimatorTier = {
  id: string
  name: string
  multiplier: number
  note: string
}

export type EstimatorAddon = {
  id: string
  name: string
  rate: number
}

export type EstimatorRateCard = {
  rates: Record<ServiceRateKey, number>
  tiers: EstimatorTier[]
  addons: EstimatorAddon[]
  rangeLow: number
  rangeHigh: number
  designShare: Record<ServiceRateKey, number>
}

/** Compact URL keys for shareable partner rate links. */
const SERVICE_URL_KEYS: Record<ServiceRateKey, string> = {
  'Architectural Design': 'ad',
  'Interior Design': 'id',
  '3D Visualization': 'viz',
  'Space Planning & Layout': 'sp',
  'Construction & Civil Works': 'cv',
  'Renovations & Modernization': 'rn',
  'Project Management': 'pm',
  'Turnkey Solutions': 'tk',
}

const URL_KEY_TO_SERVICE = Object.fromEntries(
  Object.entries(SERVICE_URL_KEYS).map(([name, key]) => [key, name])
) as Record<string, ServiceRateKey>

/**
 * Default Ahmedabad / Gujarat Signature baselines (₹ / sq.ft.).
 *
 * Typical local bands used to set these figures:
 * - Architectural design fees: ₹70–120
 * - Interior execution, mid-premium: ₹700–1,100
 * - RCC civil construction: ₹1,450–1,850
 * - Renovation: ₹950–1,350
 * - Turnkey villa / apartment: ₹2,100–2,600
 */
export const DEFAULT_ESTIMATOR_RATES: EstimatorRateCard = {
  rates: {
    'Architectural Design': 85,
    'Interior Design': 780,
    '3D Visualization': 45,
    'Space Planning & Layout': 55,
    'Construction & Civil Works': 1650,
    'Renovations & Modernization': 1180,
    'Project Management': 120,
    'Turnkey Solutions': 2350,
  },
  tiers: [
    {
      id: 'essential',
      name: 'Essential',
      multiplier: 0.82,
      note: 'Quiet, durable specifications with disciplined value.',
    },
    {
      id: 'signature',
      name: 'Signature',
      multiplier: 1.0,
      note: 'The studio standard: refined finishes and tailored joinery.',
    },
    {
      id: 'bespoke',
      name: 'Bespoke Luxury',
      multiplier: 1.38,
      note: 'Imported stone, artisan hardware and fully custom millwork.',
    },
  ],
  addons: [
    { id: 'cad3d', name: 'Architectural CAD & 3D', rate: 0.04 },
    { id: 'furniture', name: 'Custom Furniture', rate: 0.1 },
    { id: 'lighting', name: 'Lighting & Automation', rate: 0.06 },
    { id: 'supervision', name: 'Turnkey Site Supervision', rate: 0.05 },
  ],
  rangeLow: 0.92,
  rangeHigh: 1.24,
  designShare: {
    'Architectural Design': 82,
    'Interior Design': 62,
    '3D Visualization': 90,
    'Space Planning & Layout': 85,
    'Construction & Civil Works': 22,
    'Renovations & Modernization': 32,
    'Project Management': 72,
    'Turnkey Solutions': 26,
  },
}

/** Back-compat alias used by the estimator UI. */
export const ESTIMATOR_OPTIONS = DEFAULT_ESTIMATOR_RATES

function cloneRateCard(card: EstimatorRateCard): EstimatorRateCard {
  return {
    rates: { ...card.rates },
    tiers: card.tiers.map((tier) => ({ ...tier })),
    addons: card.addons.map((addon) => ({ ...addon })),
    rangeLow: card.rangeLow,
    rangeHigh: card.rangeHigh,
    designShare: { ...card.designShare },
  }
}

export function defaultRateCard(): EstimatorRateCard {
  return cloneRateCard(DEFAULT_ESTIMATOR_RATES)
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

function clampRate(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

export function sanitizeRateCard(input: unknown): EstimatorRateCard | null {
  if (!input || typeof input !== 'object') return null
  const raw = input as Partial<EstimatorRateCard>
  const next = defaultRateCard()

  if (raw.rates && typeof raw.rates === 'object') {
    for (const key of SERVICE_RATE_KEYS) {
      const value = (raw.rates as Record<string, unknown>)[key]
      if (isFiniteNumber(value) && value > 0) next.rates[key] = clampRate(value, 1, 50000)
    }
  }

  if (Array.isArray(raw.tiers)) {
    for (const tier of next.tiers) {
      const match = raw.tiers.find((item) => item && item.id === tier.id)
      if (match && isFiniteNumber(match.multiplier) && match.multiplier > 0) {
        tier.multiplier = clampRate(match.multiplier, 0.1, 5)
      }
    }
  }

  if (Array.isArray(raw.addons)) {
    for (const addon of next.addons) {
      const match = raw.addons.find((item) => item && item.id === addon.id)
      if (match && isFiniteNumber(match.rate) && match.rate >= 0) {
        addon.rate = clampRate(match.rate, 0, 1)
      }
    }
  }

  if (isFiniteNumber(raw.rangeLow) && raw.rangeLow > 0) next.rangeLow = clampRate(raw.rangeLow, 0.5, 1.5)
  if (isFiniteNumber(raw.rangeHigh) && raw.rangeHigh > 0) next.rangeHigh = clampRate(raw.rangeHigh, 0.5, 2.5)
  if (next.rangeHigh < next.rangeLow) next.rangeHigh = next.rangeLow

  return next
}

export function encodeRateCard(card: EstimatorRateCard): string {
  const parts: string[] = []
  for (const key of SERVICE_RATE_KEYS) {
    parts.push(`${SERVICE_URL_KEYS[key]}:${trimNumber(card.rates[key])}`)
  }
  for (const tier of card.tiers) {
    parts.push(`${tier.id[0]}:${trimNumber(tier.multiplier)}`)
  }
  for (const addon of card.addons) {
    parts.push(`${addon.id}:${trimNumber(addon.rate)}`)
  }
  parts.push(`lo:${trimNumber(card.rangeLow)}`)
  parts.push(`hi:${trimNumber(card.rangeHigh)}`)
  return parts.join(',')
}

function trimNumber(value: number) {
  return String(Number(value.toFixed(4)))
}

export function decodeRateCard(encoded: string | null | undefined): EstimatorRateCard | null {
  if (!encoded) return null
  const next = defaultRateCard()
  const tokens = encoded.split(',').map((token) => token.trim()).filter(Boolean)
  if (!tokens.length) return null

  let matched = 0
  for (const token of tokens) {
    const [rawKey, rawValue] = token.split(':')
    if (!rawKey || rawValue === undefined) continue
    const value = Number(rawValue)
    if (!Number.isFinite(value)) continue
    const key = rawKey.trim()

    const service = URL_KEY_TO_SERVICE[key]
    if (service) {
      next.rates[service] = clampRate(value, 1, 50000)
      matched += 1
      continue
    }

    const tier = next.tiers.find((item) => item.id[0] === key && item.id.startsWith(key))
    if (tier && (key === 'e' || key === 's' || key === 'b')) {
      tier.multiplier = clampRate(value, 0.1, 5)
      matched += 1
      continue
    }

    const addon = next.addons.find((item) => item.id === key)
    if (addon) {
      addon.rate = clampRate(value, 0, 1)
      matched += 1
      continue
    }

    if (key === 'lo') {
      next.rangeLow = clampRate(value, 0.5, 1.5)
      matched += 1
    } else if (key === 'hi') {
      next.rangeHigh = clampRate(value, 0.5, 2.5)
      matched += 1
    }
  }

  if (!matched) return null
  if (next.rangeHigh < next.rangeLow) next.rangeHigh = next.rangeLow
  return next
}

export function readStoredRateCard(): EstimatorRateCard | null {
  try {
    const raw = localStorage.getItem(ESTIMATOR_RATES_STORAGE_KEY)
    if (!raw) return null
    return sanitizeRateCard(JSON.parse(raw))
  } catch {
    return null
  }
}

export function writeStoredRateCard(card: EstimatorRateCard) {
  localStorage.setItem(ESTIMATOR_RATES_STORAGE_KEY, JSON.stringify(card))
}

export function clearStoredRateCard() {
  localStorage.removeItem(ESTIMATOR_RATES_STORAGE_KEY)
}

export function isRateEditorSearch(search = window.location.search) {
  return new URLSearchParams(search).get('rates') === 'edit'
}

export function readUrlRateCard(search = window.location.search): EstimatorRateCard | null {
  const params = new URLSearchParams(search)
  const encoded = params.get('rates')
  if (!encoded || encoded === 'edit') return null
  return decodeRateCard(encoded)
}

export function resolveInitialRateCard(search = window.location.search): EstimatorRateCard {
  return readUrlRateCard(search) ?? readStoredRateCard() ?? defaultRateCard()
}

export function isStudioUnlocked() {
  try {
    return sessionStorage.getItem(ESTIMATOR_RATES_SESSION_KEY) === '1'
  } catch {
    return false
  }
}

export function setStudioUnlocked(unlocked: boolean) {
  try {
    if (unlocked) sessionStorage.setItem(ESTIMATOR_RATES_SESSION_KEY, '1')
    else sessionStorage.removeItem(ESTIMATOR_RATES_SESSION_KEY)
  } catch {
    /* storage unavailable */
  }
}

export function ratesAreDefault(card: EstimatorRateCard) {
  return encodeRateCard(card) === encodeRateCard(DEFAULT_ESTIMATOR_RATES)
}
