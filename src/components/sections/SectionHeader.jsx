export default function SectionHeader({ label, title, subtitle, centered = true }) {
  return (
    <div className={centered ? 'text-center max-w-2xl mx-auto mb-14 sm:mb-20' : 'mb-14 sm:mb-20'}>
      {label && (
        <span className="inline-block text-xs font-semibold uppercase tracking-[0.15em] text-primary-500 mb-4">
          {label}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-50 tracking-tight leading-[1.15]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-lg text-slate-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}
