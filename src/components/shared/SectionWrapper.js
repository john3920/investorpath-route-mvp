export default function SectionWrapper({ id, title, subtitle, children, className = '' }) {
  return (
    <section id={id} className={`py-16 sm:py-20 lg:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {title && (
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 text-center mb-4">
            {title}
          </h2>
        )}
        {subtitle && (
          <p className="text-lg text-slate-600 text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            {subtitle}
          </p>
        )}
        {children}
      </div>
    </section>
  )
}
