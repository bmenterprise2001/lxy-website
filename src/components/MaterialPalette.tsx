import { useState } from 'react'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { BRAND, MATERIALS, whatsappLink } from '../data/site'

export default function MaterialPalette() {
  const [activeIndex, setActiveIndex] = useState(0)
  const material = MATERIALS[activeIndex]

  return (
    <section id="materials" className="section-velvet border-b border-darkline text-alabaster">
      <div className="mx-auto max-w-[1760px] px-5 py-20 sm:px-10 sm:py-28">
        <div className="flex flex-col gap-4 border-b border-darkline pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-copper">06 / TACTILE MATERIAL PALETTE</p>
            <h2 className="mt-4 font-serif text-[clamp(2.6rem,5.4vw,5.2rem)] leading-[0.98] text-alabaster">
              Materials that <span className="italic text-brass">age beautifully.</span>
            </h2>
          </div>
          <p className="eyebrow text-muted">SELECT A MATERIAL TO EXPLORE ITS CHARACTER</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
          {/* Left: vertical list separated by 1px lines */}
          <div className="lg:col-span-6 lg:border-r lg:border-darkline lg:pr-10">
            <div className="border-t border-darkline">
              {MATERIALS.map((item, i) => {
                const isActive = i === activeIndex
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    className={`flex w-full items-center justify-between gap-4 border-b border-darkline px-4 py-5 text-left transition-colors duration-300 sm:px-6 sm:py-6 ${
                      isActive ? 'bg-copper text-obsidian' : 'text-alabaster hover:bg-white/[0.04]'
                    }`}
                    aria-pressed={isActive}
                  >
                    <div className="flex items-center gap-4 sm:gap-6">
                      <span
                        className={`eyebrow ${isActive ? 'text-obsidian/80' : 'text-muted'}`}
                      >
                        0{i + 1}
                      </span>
                      <div>
                        <h3 className="font-serif text-2xl leading-tight sm:text-[30px]">
                          {item.name}
                        </h3>
                        <p
                          className={`mt-1 text-[11px] font-light ${
                            isActive ? 'text-obsidian/80' : 'text-muted'
                          }`}
                        >
                          Origin: {item.origin}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        isActive ? 'translate-x-0.5 -translate-y-0.5' : 'opacity-40'
                      }`}
                    />
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right: large square material texture + metadata */}
          <div className="lg:col-span-6 lg:pl-10">
            <div className="lg:sticky lg:top-28">
              <div className="relative aspect-square w-full overflow-hidden border border-darkline bg-charcoal">
                <img
                  key={material.image}
                  src={material.image}
                  alt={`${material.name} architectural material texture`}
                  loading="lazy"
                  className="h-full w-full object-cover animate-[fadeIn_0.6s_ease-out]"
                />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
                <div className="absolute bottom-4 left-4 border border-white/20 bg-obsidian/75 px-3 py-2 backdrop-blur-md">
                  <p className="eyebrow text-alabaster">0{activeIndex + 1} / 0{MATERIALS.length}</p>
                </div>
              </div>

              <div className="mt-6 border-t border-darkline pt-6">
                <h3 className="font-serif text-3xl text-alabaster sm:text-4xl">{material.name}</h3>
                <p className="mt-2 text-xs font-light leading-relaxed text-muted">
                  {material.description}
                </p>
                <dl className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
                  {[
                    { label: 'ORIGIN', value: material.origin },
                    { label: 'FINISH', value: material.finish },
                    { label: 'APPLICATION', value: material.application },
                  ].map((row) => (
                    <div key={row.label} className="border-t border-darkline pt-3">
                      <dt className="eyebrow text-copper">{row.label}</dt>
                      <dd className="mt-2 text-xs font-light leading-relaxed text-alabaster/85">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <a
                  href={whatsappLink(
                    `Hello ${BRAND.name}, I would like to know more about using "${material.name}" (${material.finish}) in my project.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="eyebrow mt-6 inline-flex items-center gap-2 text-brass transition-colors hover:text-copper"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  DISCUSS THIS MATERIAL WITH OUR STUDIO
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
