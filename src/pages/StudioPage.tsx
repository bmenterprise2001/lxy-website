import PageBanner from '../components/PageBanner'
import AboutStrip from '../components/AboutStrip'
import MaterialPalette from '../components/MaterialPalette'
import ConsultationCta from '../components/ConsultationCta'
import { BRAND } from '../data/site'

export default function StudioPage() {
  return (
    <>
      <PageBanner
        eyebrow="THE STUDIO"
        title="Design intent and site execution,"
        accent="under one roof."
        intro={`${BRAND.name} is an integrated architecture, interior design, bespoke furniture and civil construction practice rooted in Satellite, Ahmedabad.`}
        image="/images/about-studio.jpg"
        imageAlt="Architectural detailing by LXY Studio & Construction"
      >
        <p className="eyebrow mt-8 text-brass">{BRAND.tagline}</p>
      </PageBanner>

      <AboutStrip />

      <section className="section-rich border-b border-[#D4AF78]/25 text-alabaster">
        <div className="mx-auto max-w-[1760px] px-5 py-20 sm:px-10 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow text-copper">FOUNDING PARTNERS</p>
              <h2 className="mt-4 font-serif text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.98]">
                Led personally, <span className="italic text-copper">from first sketch to handover.</span>
              </h2>
            </div>
            <div className="lg:col-span-7">
              <div className="border-t border-[#D4AF78]/25">
                {BRAND.foundingPartners.map((name, i) => (
                  <div key={name} className="flex items-baseline justify-between gap-6 border-b border-[#D4AF78]/25 py-6">
                    <p className="font-serif text-3xl text-alabaster sm:text-4xl">{name}</p>
                    <span className="eyebrow text-copper">PARTNER · 0{i + 1}</span>
                  </div>
                ))}
              </div>
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                <div className="border-t border-[#D4AF78]/25 pt-4">
                  <p className="eyebrow text-alabaster/45">REGISTERED OFFICE</p>
                  <p className="mt-3 text-sm font-light leading-[1.8] text-alabaster/80">{BRAND.address}</p>
                </div>
                <div className="border-t border-[#D4AF78]/25 pt-4">
                  <p className="eyebrow text-alabaster/45">SERVICE REGIONS</p>
                  <p className="mt-3 font-serif text-2xl text-alabaster">Ahmedabad, Gandhinagar &amp; Bhavnagar</p>
                  <p className="mt-1 text-xs font-light text-alabaster/60">and across Gujarat</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MaterialPalette />
      <ConsultationCta eyebrow="MEET THE STUDIO" title="Speak directly" accent="with our partners." />
    </>
  )
}
