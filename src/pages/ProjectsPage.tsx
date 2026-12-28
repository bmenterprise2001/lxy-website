import { lazy, Suspense } from 'react'
import CompassSeal from '../components/CompassSeal'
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
          <div className="grimoire-stage relative h-[92dvh] min-h-[640px] w-full overflow-hidden border-b border-[#D4AF78]/25">
            <div className="grimoire-halo" />
            <div className="grimoire-vignette" />
            <CompassSeal />
          </div>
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
