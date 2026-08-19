import Card from '@/components/ui/Card'
import SectionWrapper from '@/components/shared/SectionWrapper'

const SEGMENTS = [
  {
    icon: '🌱',
    title: 'Начинающие инвесторы',
    description:
      'Вы только начинаете изучать инвестиции и хотите делать это осознанно, без риска потерять деньги из-за незнания',
  },
  {
    icon: '📈',
    title: 'Частные инвесторы',
    description:
      'У вас уже есть портфель, но вы тратите слишком много времени на анализ и хотите ускорить этот процесс',
  },
  {
    icon: '🔍',
    title: 'Любознательные',
    description:
      'Вам интересно узнать об инвестициях больше, и вы хотите иметь под рукой надёжного AI-помощника',
  },
]

export default function ForWhom() {
  return (
    <SectionWrapper
      title="Для кого создан InvestorPath AI"
      subtitle="Продукт подходит всем, кто хочет принимать более взвешенные инвестиционные решения"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SEGMENTS.map((segment) => (
          <Card
            key={segment.title}
            icon={segment.icon}
            title={segment.title}
            description={segment.description}
            hoverable
          />
        ))}
      </div>
    </SectionWrapper>
  )
}
