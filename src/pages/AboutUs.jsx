import {
  PageHeader,
  SectionHeader,
  CTASection,
} from '../components/sections'
import { VALUES, STATS } from '../data/constants'

export default function AboutUs() {
  return (
    <>
      <PageHeader
        title="About Us"
        subtitle="We help organizations make smarter technology decisions."
      />

      <section className="section-padding">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-slate-800/60 to-slate-900/60 border border-slate-700/50 flex items-center justify-center animate-fade-in">
              <span className="text-9xl text-primary-500/20">◈</span>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-50 tracking-tight mb-8">
                Our Mission
              </h2>
              <p className="text-slate-400 text-[17px] leading-relaxed mb-6">
                Wisely Technologies exists to empower businesses with technology that drives real results. We believe in choosing solutions wisely — not chasing trends, but implementing what truly moves the needle for your organization.
              </p>
              <p className="text-slate-400 text-[17px] leading-relaxed mb-6">
                Our team combines deep technical expertise with a pragmatic approach to consulting. We focus on understanding your business first, then designing and delivering solutions that align with your goals and constraints.
              </p>
              <p className="text-slate-400 text-[17px] leading-relaxed">
                Whether you're exploring AI, modernizing legacy systems, or building data capabilities, we're here to guide you every step of the way.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mt-16 sm:mt-24">
            {STATS.map((stat, index) => (
              <div
                key={stat.label}
                className="card-base p-10 text-center animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <p className="text-4xl lg:text-5xl font-bold text-primary-500 tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-3 text-slate-400 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-900/20">
        <div className="container-narrow">
          <SectionHeader
            label="Values"
            title="Our Principles"
            subtitle="The principles that guide everything we do."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {VALUES.map((value, index) => (
              <div
                key={value.title}
                className="card-base p-10 animate-fade-in"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div className="w-14 h-14 rounded-2xl bg-primary-500/10 flex items-center justify-center text-2xl mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-50 mb-3 tracking-tight">
                  {value.title}
                </h3>
                <p className="text-slate-400 text-[15px] leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Want to Work Together?"
        subtitle="We'd love to hear about your challenges and explore how we can help."
        primaryCta="Get in Touch"
        primaryLink="/contact"
      />
    </>
  )
}
