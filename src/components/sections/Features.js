import Card from '@/components/ui/Card'
import SectionWrapper from '@/components/shared/SectionWrapper'

const FEATURES = [
  {
    icon: '🔍',
    title: 'AI-поиск инвестиционных идей',
    description:
      'Анализирует рынок и предлагает перспективные компании по заданным критериям',
  },
  {
    icon: '📋',
    title: 'Интеллектуальный анализ компаний',
    description:
      'Введите название или тикер — AI сформирует понятное резюме с сильными и слабыми сторонами',
  },
  {
    icon: '🎓',
    title: 'AI-помощник по обучению',
    description:
      'Объясняет сложные инвестиционные понятия простым языком, отвечает на вопросы',
  },
  {
    icon: '⚠️',
    title: 'Оценка рисков и потенциала',
    description:
      'Помогает выявить основные риски, сценарии развития и ключевые факторы',
  },
  {
    icon: '🤖',
    title: 'Персональный ассистент',
    description:
      'Единая точка общения: вопросы, рекомендации, анализ и формирование стратегии',
  },
]

export default function Features() {
  return (
    <SectionWrapper
      id="features"
      title="Возможности InvestorPath AI"
      subtitle="Всё, что нужно для осознанных инвестиций — в одном AI-ассистенте"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {FEATURES.map((feature) => (
          <Card
            key={feature.title}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
            hoverable
          />
        ))}
      </div>
    </SectionWrapper>
  )
}
