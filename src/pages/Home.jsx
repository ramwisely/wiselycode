import {
  HeroSection,
  SectionHeader,
  ServicesGrid,
  IndustriesSection,
  CTASection,
} from '../components/sections'
import { SERVICES, INDUSTRIES, TESTIMONIALS } from '../data/constants'

export default function Home() {
  return (
    <>
      <HeroSection
        badge="Trusted AI & IT Consulting Partner"
        title={
          <>
            Transform Your Business with{' '}
            <span className="text-primary-400">Intelligent Technology</span>
          </>
        }
        subtitle="We help organizations leverage AI, automation, and digital solutions to drive growth, efficiency, and competitive advantage."
        primaryCta="Get Started"
        secondaryCta="Explore Solutions"
        primaryLink="/contact"
        secondaryLink="/solutions"
      />

      <section className="section-padding">
        <div className="container-narrow">
          <SectionHeader
            label="Services"
            title="What We Offer"
            subtitle="Comprehensive IT services and AI solutions tailored to your business needs."
          />
          <ServicesGrid services={SERVICES} showCta />
        </div>
      </section>

      <section className="section-padding bg-slate-900/20">
        <div className="container-narrow">
          <SectionHeader
            label="Industries"
            title="Industries We Serve"
            subtitle="Deep expertise across sectors with industry-specific solutions."
          />
          <IndustriesSection industries={INDUSTRIES} compact />
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow">
          <SectionHeader
            label="Testimonials"
            title="What Our Clients Say"
            subtitle="Trusted by forward-thinking organizations worldwide."
          />
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {TESTIMONIALS.map((testimonial, index) => (
              <div
                key={testimonial.author}
                className="card-base p-8 lg:p-10 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <p className="text-slate-300 text-[16px] leading-relaxed mb-8">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-500/15 flex items-center justify-center text-primary-400 font-semibold text-sm">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-50">{testimonial.author}</p>
                    <p className="text-sm text-slate-500 mt-0.5">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Transform?"
        subtitle="Let's discuss how we can help your organization achieve its technology goals."
        primaryCta="Contact Us"
        secondaryCta="View Services"
        primaryLink="/contact"
        secondaryLink="/services"
      />
    </>
  )
}
