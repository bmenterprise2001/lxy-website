import PageBanner from '../components/PageBanner'
import Estimator from '../components/Estimator'
import TrustFaqContact from '../components/TrustFaqContact'

export default function EstimatorPage() {
  return (
    <>
      <PageBanner
        eyebrow="LIVE PROJECT INVESTMENT ESTIMATOR"
        title="An informed"
        accent="starting point."
        intro="Select the service, approximate area, material tier and scope to receive an indicative investment range. A precise quotation follows a site survey and a detailed scope."
        image="/images/ongoing/render-005.jpg"
        imageAlt="Dining area from the Signature Residence ongoing project"
      />
      <Estimator />
      <TrustFaqContact testimonials={false} contact={false} />
    </>
  )
}
