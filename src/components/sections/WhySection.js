import Card from '@/components/ui/Card'
import SectionWrapper from '@/components/shared/SectionWrapper'

const ITEMS = [
  {
    icon: '⏱',
    title: 'Экономия времени',
    description: 'Анализ компаний за секунды, а не часы',
  },
  {
    icon: '🧠',
    title: 'Понятный язык',
    description: 'Сложные термины — простыми словами',
  },
  {
    icon: '📊',
    title: 'Объективный взгляд',
    description: 'AI рассматривает актив со всех сторон',
  },
  {
    icon: '🎯',
    title: 'Персонально для вас',
    description: 'Рекомендации под ваш уровень и цели',
  },
]

export default function WhySection() {
  return (
    <SectionWrapper
      title="Почему InvestorPath AI?"
      subtitle="Четыре причины, по которым инвесторы выбирают наш сервис"
      className="bg-bg-secondary"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {ITEMS.map((item) => (
          <Card
            key={item.title}
            icon={item.icon}
            title={item.title}
            description={item.description}
            hoverable
          />
        ))}
      </div>
    </SectionWrapper>
  )
}
