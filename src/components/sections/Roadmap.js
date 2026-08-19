import Badge from '@/components/ui/Badge'
import SectionWrapper from '@/components/shared/SectionWrapper'

const MILESTONES = [
  {
    period: 'Сейчас',
    icon: '🚀',
    title: 'Ранний доступ',
    items: ['AI-поиск идей', 'Анализ компаний', 'AI-ассистент', 'Оценка рисков'],
    badge: { text: 'Активно', variant: 'success' },
    active: true,
  },
  {
    period: 'Q3 2026',
    icon: '🔄',
    title: 'В разработке',
    items: ['Личный кабинет', 'Мониторинг портфеля'],
    badge: { text: 'В разработке', variant: 'warning' },
    active: false,
  },
  {
    period: 'Q4 2026',
    icon: '📋',
    title: 'В планах',
    items: ['Сравнение компаний', 'Push-уведомления', 'Мобильное приложение'],
    badge: { text: 'В планах', variant: 'info' },
    active: false,
  },
  {
    period: '2027',
    icon: '🌐',
    title: 'Перспектива',
    items: ['API для интеграций', 'Инвестиционные стратегии под ваш профиль'],
    badge: { text: 'Перспектива', variant: 'default' },
    active: false,
  },
]

export default function Roadmap() {
  return (
    <SectionWrapper
      title="Дорожная карта"
      subtitle="Мы только начинаем. Вот что ждёт InvestorPath AI в ближайшее время"
      className="bg-bg-secondary"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {MILESTONES.map((m) => (
          <div
            key={m.period}
            className={`rounded-2xl p-6 border transition-all duration-300
              ${m.active
                ? 'bg-gradient-to-b from-blue-50 to-white border-blue-200 shadow-lg shadow-blue-100 scale-[1.02]'
                : 'bg-white border-slate-100 shadow-sm hover:shadow-md'
              }`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl">{m.icon}</span>
              <Badge text={m.badge.text} variant={m.badge.variant} />
            </div>
            <span className={`text-xs font-semibold uppercase tracking-wider ${m.active ? 'text-blue-500' : 'text-slate-400'}`}>
              {m.period}
            </span>
            <h3 className={`text-lg font-semibold mt-1 mb-3 ${m.active ? 'text-blue-900' : 'text-slate-900'}`}>
              {m.title}
            </h3>
            <ul className="space-y-2">
              {m.items.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="text-emerald-500 mt-0.5 shrink-0">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
