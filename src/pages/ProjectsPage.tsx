import ArchitecturalGrimoire from '../components/ArchitecturalGrimoire'
import { OngoingGallery } from '../components/OngoingProject'
import Projects from '../components/Projects'
import BlueprintSlider from '../components/BlueprintSlider'
import ConsultationCta from '../components/ConsultationCta'

export default function ProjectsPage() {
  return (
    <>
      <div className="bg-obsidian pt-[72px] sm:pt-[84px]" />
      <ArchitecturalGrimoire mode="feature" />
      <OngoingGallery />
      <Projects />
      <BlueprintSlider />
      <ConsultationCta title="Commission a residence," accent="drawn before it is built." />
    </>
  )
}
