export default function PageHeader({ title, subtitle }) {
  return (
    <section className="pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-32 lg:pb-20">
      <div className="container-narrow text-center animate-fade-in">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.25rem] font-bold text-slate-50 tracking-tight leading-[1.15]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-light">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
