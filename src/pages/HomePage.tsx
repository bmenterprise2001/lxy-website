import Hero from '../components/Hero'
import Showroom from '../components/Showroom'
import { OngoingShowcase, OngoingGallery } from '../components/OngoingProject'
import AboutStrip from '../components/AboutStrip'
import Projects from '../components/Projects'
import BlueprintSlider from '../components/BlueprintSlider'
import MaterialPalette from '../components/MaterialPalette'
import ServicesProcess from '../components/ServicesProcess'
import TrustFaqContact from '../components/TrustFaqContact'
import ConsultationCta from '../components/ConsultationCta'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Showroom />
      <OngoingShowcase />
      <OngoingGallery />
      <AboutStrip />
      <Projects preview />
      <BlueprintSlider />
      <MaterialPalette />
      <ServicesProcess overview />
      <TrustFaqContact faq={false} contact={false} />
      <ConsultationCta />
    </>
  )
}
