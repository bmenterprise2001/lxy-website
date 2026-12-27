import { OngoingShowcase, OngoingGallery } from '../components/OngoingProject'
import Projects from '../components/Projects'
import BlueprintSlider from '../components/BlueprintSlider'
import ConsultationCta from '../components/ConsultationCta'

export default function ProjectsPage() {
  return (
    <>
      <div className="pt-[84px] bg-obsidian" />
      <OngoingShowcase compact />
      <OngoingGallery />
      <Projects />
      <BlueprintSlider />
      <ConsultationCta title="Have a residence in mind?" accent="Let us draw it first." />
    </>
  )
}
