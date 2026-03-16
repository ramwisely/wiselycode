import { Link } from 'react-router-dom'

export default function HeroSection({ badge, title, subtitle, primaryCta, secondaryCta, primaryLink = '/contact', secondaryLink = '/services' }) {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.12),transparent)]" />
      <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] bg-primary-500/8 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-slate-700/50 to-transparent" />
      <div className="relative container-narrow py-16 sm:py-20 lg:py-32">
        {badge && (
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-slate-800/60 border border-slate-700/50 text-primary-400 text-sm font-medium tracking-wide mb-8 animate-slide-up [animation-delay:0ms] [animation-fill-mode:forwards] opacity-0">
            {badge}
          </span>
        )}
        <h1 className="text-display-lg font-bold text-slate-50 max-w-4xl animate-slide-up [animation-delay:100ms] [animation-fill-mode:forwards] opacity-0">
          {title}
        </h1>
        <p className="mt-6 sm:mt-8 text-lg sm:text-xl text-slate-400 max-w-2xl leading-relaxed font-light animate-slide-up [animation-delay:200ms] [animation-fill-mode:forwards] opacity-0">
          {subtitle}
        </p>
        <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 animate-slide-up [animation-delay:300ms] [animation-fill-mode:forwards] opacity-0">
          <Link to={primaryLink} className="btn-primary">
            {primaryCta}
          </Link>
          <Link to={secondaryLink} className="btn-secondary">
            {secondaryCta}
          </Link>
        </div>
      </div>
    </section>
  )
}
