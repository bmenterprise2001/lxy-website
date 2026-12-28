import { lazy, Suspense } from 'react'
import { OngoingGallery } from '../components/OngoingProject'
import Projects from '../components/Projects'
import BlueprintSlider from '../components/BlueprintSlider'
import ConsultationCta from '../components/ConsultationCta'

const ArchitecturalGrimoire = lazy(() => import('../components/ArchitecturalGrimoire'))

export default function ProjectsPage() {
  return (
    <>
      <div className="bg-obsidian pt-[72px] sm:pt-[84px]" />
      <Suspense
        fallback={
          <img
            src="/grimoire-poster.webp"
            alt="Signature Residence architectural grimoire"
            className="grimoire-poster is-visible"
            decoding="async"
          />
        }
      >
        <ArchitecturalGrimoire mode="feature" />
      </Suspense>
      <OngoingGallery />
      <Projects />
      <BlueprintSlider />
      <ConsultationCta title="Commission a residence," accent="drawn before it is built." />
    </>
  )
}
