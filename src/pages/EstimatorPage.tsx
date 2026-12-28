import PageBanner from '../components/PageBanner'
import Estimator from '../components/Estimator'
import TrustFaqContact from '../components/TrustFaqContact'

export default function EstimatorPage() {
  return (
    <>
      <PageBanner
        eyebrow="INDICATIVE INVESTMENT RANGE"
        title="A considered"
        accent="starting point."
        intro="Select the discipline, approximate area, material tier and scope for an indicative range. A precise quotation follows a site survey and a detailed brief."
        image="/images/ongoing/render-005.webp"
        imageAlt="Dining area from the Signature Residence ongoing project"
      />
      <Estimator />
      <TrustFaqContact testimonials={false} contact={false} />
    </>
  )
}
