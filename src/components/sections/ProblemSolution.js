import SectionWrapper from '@/components/shared/SectionWrapper'

const ITEMS = [
  {
    problem: 'Я не знаю, какие компании стоит рассматривать',
    solution:
      'AI находит идеи по вашим критериям и объясняет, почему они перспективны',
  },
  {
    problem: 'Годовая отчётность — это сотни страниц непонятного текста',
    solution:
      'AI формирует краткое резюме: чем занимается компания, её сильные и слабые стороны, риски',
  },
  {
    problem: 'Я боюсь принять неверное решение из-за нехватки знаний',
    solution:
      'AI выступает в роли консультанта: помогает оценить риски и потенциал',
  },
]

export default function ProblemSolution() {
  return (
    <SectionWrapper
      title="Проблема → Решение"
      subtitle="Мы знаем, с какими сложностями сталкиваются инвесторы. InvestorPath AI создан, чтобы их решить."
    >
      <div className="space-y-6 max-w-4xl mx-auto">
        {ITEMS.map((item, i) => (
          <div
            key={i}
            className="grid md:grid-cols-2 gap-4 md:gap-8 p-6 rounded-2xl bg-white border border-slate-100"
          >
            <div className="flex items-start gap-3">
              <span className="text-xl shrink-0 mt-0.5">😕</span>
              <p className="text-slate-700 font-medium">{item.problem}</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-xl shrink-0 mt-0.5">✅</span>
              <p className="text-deep-blue font-medium">{item.solution}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
