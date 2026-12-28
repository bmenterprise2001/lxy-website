import { useEffect, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PROJECTS, whatsappLink, type Project } from '../data/site'

export default function Projects({ preview = false }: { preview?: boolean }) {
  const [activeId, setActiveId] = useState(PROJECTS[0].id)
  const [modalProject, setModalProject] = useState<Project | null>(null)
  const active = PROJECTS.find((p) => p.id === activeId) ?? PROJECTS[0]

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalProject(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <section id="projects" className="section-rich border-b border-[#D4AF78]/25 text-alabaster">
      <div className="mx-auto max-w-[1760px] px-5 py-20 sm:px-10 sm:py-28">
        <div className="flex flex-col gap-4 border-b border-[#D4AF78]/25 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-copper">04 / CURATED PROJECTS</p>
            <h2 className="mt-4 font-serif text-[clamp(2.6rem,5.4vw,5.2rem)] leading-[0.98] text-alabaster">
              Spaces with <span className="italic text-copper">a point of view.</span>
            </h2>
          </div>
          <p className="max-w-sm text-xs font-light leading-relaxed text-alabaster/60">
            Design studies illustrating our approach to planning, materials and execution.
            Our Signature Residence, currently in execution, is presented above.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12">
          {/* Left 60%: crossfading feature photograph */}
          <div className="relative h-[380px] overflow-hidden border border-[#D4AF78]/25 lg:col-span-7 lg:h-[720px] lg:border-r-0">
            {PROJECTS.map((project, i) => (
              <img
                key={project.id}
                src={project.image}
                alt={`${project.title} — ${project.location}`}
                loading={i === 0 ? 'eager' : 'lazy'}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out ${
                  project.id === active.id ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/80 to-transparent p-5 sm:p-8">
              <p className="eyebrow text-alabaster/75">DESIGN STUDY · {active.number}</p>
              <p className="mt-2 font-serif text-3xl italic text-alabaster sm:text-4xl">
                {active.title}
              </p>
            </div>
            <div className="pointer-events-none absolute right-4 top-4 border border-white/25 bg-charcoal/65 px-3 py-1.5 backdrop-blur-sm">
              <span className="eyebrow text-alabaster">{active.area}</span>
            </div>
          </div>

          {/* Right 40%: interactive project list + metadata */}
          <div className="flex flex-col border-t border-l border-r border-[#D4AF78]/25 lg:col-span-5 lg:border-t lg:border-l lg:border-r-0">
            <div className="flex-1">
              {PROJECTS.map((project, i) => {
                const isActive = project.id === active.id
                return (
                  <button
                    key={project.id}
                    type="button"
                    onMouseEnter={() => setActiveId(project.id)}
                    onFocus={() => setActiveId(project.id)}
                    onClick={() => setActiveId(project.id)}
                    className={`group flex w-full items-start justify-between gap-4 border-b border-[#D4AF78]/25 px-5 py-5 text-left transition-colors sm:px-7 sm:py-6 ${
                      isActive ? 'bg-[#1D1914]' : 'hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="eyebrow text-copper">0{i + 1}</p>
                      <h3 className="mt-1.5 font-serif text-2xl leading-tight text-alabaster sm:text-[28px]">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-[11px] font-light tracking-wide text-alabaster/60">
                        {project.location} · {project.area} · {project.typology}
                      </p>
                    </div>
                    <ArrowUpRight
                      className={`mt-1 h-4 w-4 shrink-0 transition-all ${
                        isActive
                          ? 'translate-x-0.5 -translate-y-0.5 text-copper'
                          : 'text-alabaster/30 group-hover:text-copper'
                      }`}
                    />
                  </button>
                )
              })}
            </div>

            {/* Structured metadata grid for active project */}
            <div className="border-t border-[#D4AF78]/25 bg-[#15120E] p-5 sm:p-7">
              <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                {[
                  { label: 'LOCATION', value: active.location },
                  { label: 'AREA (SQ FT)', value: active.area },
                  { label: 'TYPOLOGY', value: active.typology },
                  { label: 'DIVISION', value: active.division },
                ].map((item) => (
                  <div key={item.label} className="border-t border-[#D4AF78]/25 pt-3">
                    <p className="eyebrow text-alabaster/45">{item.label}</p>
                    <p className="mt-1.5 text-xs font-medium text-alabaster">{item.value}</p>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setModalProject(active)}
                className="mt-7 inline-flex w-full items-center justify-center gap-2 border border-[#D4AF78]/45 bg-charcoal py-3.5 text-[10px] font-semibold tracking-[0.2em] text-alabaster transition-colors hover:bg-copper hover:border-copper hover:text-obsidian"
              >
                VIEW CASE STUDY <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
        {preview && (
        <div className="mt-10 flex justify-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 border border-[#D4AF78]/45 px-7 py-3.5 text-[10px] font-semibold tracking-[0.2em] text-alabaster transition-colors hover:border-copper hover:bg-copper hover:text-obsidian"
          >
            VIEW ALL PROJECTS <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      </div>

      {/* Case study modal */}
      {modalProject && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-obsidian/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`${modalProject.title} case study`}
          onClick={() => setModalProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#D4AF78]/25 bg-[#15120E] text-alabaster shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalProject(null)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center bg-[#15120E]/90 text-alabaster transition-colors hover:bg-copper hover:text-obsidian"
              aria-label="Close case study"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="h-[260px] w-full overflow-hidden sm:h-[380px]">
              <img
                src={modalProject.image}
                alt={modalProject.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-10">
              <p className="eyebrow text-copper">CONCEPT BRIEF · {modalProject.number}</p>
              <h3 className="mt-3 font-serif text-4xl leading-tight text-alabaster sm:text-5xl">
                {modalProject.title}
              </h3>
              <p className="mt-5 max-w-2xl text-sm font-light leading-[1.85] text-alabaster/75">
                {modalProject.brief}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-5 border-y border-[#D4AF78]/25 py-6 sm:grid-cols-3">
                <div>
                  <p className="eyebrow text-alabaster/45">LOCATION</p>
                  <p className="mt-1.5 text-xs font-medium">{modalProject.location}</p>
                </div>
                <div>
                  <p className="eyebrow text-alabaster/45">AREA (SQ FT)</p>
                  <p className="mt-1.5 text-xs font-medium">{modalProject.area}</p>
                </div>
                <div>
                  <p className="eyebrow text-alabaster/45">TYPOLOGY</p>
                  <p className="mt-1.5 text-xs font-medium">{modalProject.typology}</p>
                </div>
                {modalProject.specs.map((spec) => (
                  <div key={spec.label}>
                    <p className="eyebrow text-alabaster/45">{spec.label}</p>
                    <p className="mt-1.5 text-xs font-medium">{spec.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <p className="eyebrow text-alabaster/45">SCOPE</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {modalProject.scope.map((item) => (
                    <span
                      key={item}
                      className="border border-[#D4AF78]/25 px-3 py-1.5 text-[10px] tracking-wide text-alabaster/75"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={whatsappLink(
                  `Hello LXY Studio & Construction, I liked the "${modalProject.title}" concept (${modalProject.typology}, ${modalProject.area}). I would like to discuss a similar project.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 inline-flex items-center gap-2 rounded-full bg-copper px-6 py-3.5 text-[10px] font-semibold tracking-[0.2em] text-obsidian hover:bg-[#E5C794]"
              >
                DISCUSS A SIMILAR PROJECT <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
