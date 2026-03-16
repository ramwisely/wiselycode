import { Link } from 'react-router-dom'

export default function ServicesGrid({ services, showCta = false }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {services.map((service, index) => (
        <div
          key={service.id || service.title}
          id={service.id}
          className="group relative card-base p-6 sm:p-8 lg:p-10 hover:-translate-y-1 animate-fade-in overflow-hidden scroll-mt-28"
          style={{ animationDelay: `${index * 60}ms` }}
        >
          <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-primary-500/0 via-primary-500/50 to-primary-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="w-14 h-14 rounded-2xl bg-primary-500/10 flex items-center justify-center text-2xl mb-6 group-hover:bg-primary-500/15 transition-colors duration-300">
            {service.icon}
          </div>
          <h3 className="text-xl font-semibold text-slate-50 mb-3 tracking-tight">
            {service.title}
          </h3>
          <p className="text-slate-400 text-[15px] leading-relaxed">
            {service.description}
          </p>
          {showCta && (
            <Link
              to="/contact"
              className="inline-flex items-center mt-6 text-primary-400 text-sm font-medium hover:text-primary-300 transition-colors gap-1.5 group/link"
            >
              Learn more
              <span className="group-hover/link:translate-x-0.5 transition-transform">→</span>
            </Link>
          )}
        </div>
      ))}
    </div>
  )
}
