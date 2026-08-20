import SectionWrapper from '@/components/shared/SectionWrapper'

const STEPS = [
  {
    num: 1,
    icon: '🔎',
    title: 'Выберите компанию или задайте вопрос',
    description:
      'Найдите интересующую вас компанию по названию или тикеру, либо опишите, что ищете',
  },
  {
    num: 2,
    icon: '⚡',
    title: 'AI анализирует данные',
    description:
      'Искусственный интеллект обрабатывает финансовые отчёты, новости и рыночные данные',
  },
  {
    num: 3,
    icon: '📄',
    title: 'Получите понятное объяснение',
    description:
      'Читайте краткое резюме на понятном языке: сильные стороны, риски, потенциал',
  },
  {
    num: 4,
    icon: '✅',
    title: 'Принимайте обоснованные решения',
    description:
      'Используйте полученную информацию для более уверенных инвестиционных шагов',
  },
]

export default function HowItWorks() {
  return (
    <SectionWrapper
      id="how-it-works"
      title="Как это работает"
      subtitle="Всего 4 шага — от поиска идеи до взвешенного решения"
      className="bg-bg-secondary"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
        {STEPS.map((step, i) => (
          <div key={step.num} className="relative flex flex-col items-center text-center group">
            <div className="relative z-10 w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white text-xl font-bold mb-4 shadow-lg transition-transform duration-300 group-hover:scale-110">
              {step.num}
            </div>

            {i < STEPS.length - 1 && (
              <div className="hidden lg:block absolute top-7 left-[calc(50%+3.5rem)] w-[calc(100%-3.5rem)] h-0.5">
                <div className="w-full h-full bg-gradient-to-r from-blue-400/40 to-violet-400/40 rounded-full" />
                <div className="absolute top-1/2 right-0 w-2 h-2 -translate-y-1/2 rounded-full bg-violet-400" />
              </div>
            )}

            <span className="text-3xl mb-3">{step.icon}</span>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">{step.title}</h3>
            <p className="text-slate-600 text-sm leading-relaxed max-w-xs">{step.description}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
