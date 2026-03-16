import {
  PageHeader,
  SectionHeader,
  IndustriesSection,
  CTASection,
} from '../components/sections'
import { INDUSTRIES, METHODOLOGY } from '../data/constants'

export default function Solutions() {
  return (
    <>
      <PageHeader
        title="Industry Solutions"
        subtitle="Tailored solutions for your industry with deep vertical expertise."
      />

      <section className="section-padding">
        <div className="container-narrow">
          <SectionHeader
            label="Verticals"
            title="Industries We Serve"
            subtitle="We combine technology expertise with industry knowledge to deliver solutions that fit."
          />
          <IndustriesSection industries={INDUSTRIES} />
        </div>
      </section>

      <section className="section-padding bg-slate-900/20">
        <div className="container-narrow">
          <SectionHeader
            label="Methodology"
            title="Our Approach"
            subtitle="A structured approach to delivering success."
          />
          <div className="space-y-6 max-w-3xl mx-auto">
            {METHODOLOGY.map((item, index) => (
              <div
                key={item.step}
                className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-start card-base p-6 sm:p-8 animate-fade-in"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <span className="text-3xl font-bold text-primary-500/50 shrink-0 tabular-nums">
                  {item.step}
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-slate-50 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Let's Build Your Solution"
        subtitle="Tell us about your challenges and we'll design a path forward."
        primaryCta="Start a Conversation"
        primaryLink="/contact"
      />
    </>
  )
}
