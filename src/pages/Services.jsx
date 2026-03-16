import {
  PageHeader,
  SectionHeader,
  ServicesGrid,
  CTASection,
} from '../components/sections'
import { SERVICES } from '../data/constants'

export default function Services() {
  return (
    <>
      <PageHeader
        title="Our Services"
        subtitle="Comprehensive IT services, AI solutions, and digital transformation expertise."
      />

      <section className="section-padding">
        <div className="container-narrow">
          <SectionHeader
            label="Overview"
            title="Full-Spectrum Technology Solutions"
            subtitle="From AI chatbots to enterprise integration — we deliver solutions that drive real business value."
          />
          <ServicesGrid services={SERVICES} showCta />
        </div>
      </section>

      <CTASection
        title="Need a Custom Solution?"
        subtitle="Every business is unique. Let's discuss how we can tailor our services to your needs."
        primaryCta="Get in Touch"
        primaryLink="/contact"
      />
    </>
  )
}
