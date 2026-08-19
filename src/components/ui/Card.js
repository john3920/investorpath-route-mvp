export default function Card({ icon, title, description, hoverable, className = '' }) {
  return (
    <div
      className={`bg-white rounded-2xl p-6 border border-slate-100 transition-all duration-300
        ${hoverable ? 'hover:shadow-lg hover:border-slate-200 hover:-translate-y-1' : 'shadow-sm'}
        ${className}`}
    >
      {icon && <div className="text-3xl mb-4">{icon}</div>}
      {title && <h3 className="text-xl font-semibold text-slate-900 mb-2">{title}</h3>}
      {description && <p className="text-slate-600 leading-relaxed">{description}</p>}
    </div>
  )
}
