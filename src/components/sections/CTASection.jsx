import { Link } from 'react-router-dom'

export default function CTASection({ title, subtitle, primaryCta = 'Contact Us', secondaryCta, primaryLink = '/contact', secondaryLink }) {
  return (
    <section className="section-padding">
      <div className="container-narrow">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-slate-800/80 via-slate-800/60 to-slate-900/80 border border-slate-700/60 p-10 sm:p-14 lg:p-24 text-center animate-fade-in">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(16,185,129,0.08),transparent)]" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-slate-50 tracking-tight">
              {title}
            </h2>
            <p className="mt-6 text-lg text-slate-400 max-w-xl mx-auto leading-relaxed">
              {subtitle}
            </p>
            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <Link to={primaryLink} className="btn-primary">
                {primaryCta}
              </Link>
              {secondaryCta && secondaryLink && (
                <Link to={secondaryLink} className="btn-secondary">
                  {secondaryCta}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
