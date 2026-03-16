export default function IndustriesSection({ industries, compact = false }) {
  return (
    <div
      className={`grid ${
        compact
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6'
          : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8'
      }`}
    >
      {industries.map((industry, index) => (
        <div
          key={industry.id || industry.name}
          className={`flex ${compact ? 'flex-col items-center' : 'gap-5'} card-base p-8 lg:p-10 hover:-translate-y-0.5 animate-fade-in`}
          style={{ animationDelay: `${index * 80}ms` }}
        >
          <span className={`${compact ? 'text-4xl mb-3' : 'text-4xl'} shrink-0`}>
            {industry.icon}
          </span>
          <div>
            <span className="font-semibold text-slate-50 text-[17px] tracking-tight">
              {industry.name}
            </span>
            {industry.description && !compact && (
              <p className="mt-2 text-slate-400 text-[15px] leading-relaxed">
                {industry.description}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
