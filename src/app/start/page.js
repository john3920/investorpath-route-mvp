import StartWizard from '@/components/start/StartWizard'

export const metadata = {
  title: 'Маршрут инвестора — InvestorPath AI',
  description:
    'Ответьте на 7 коротких вопросов о цели, сроке и отношении к риску — получите последовательность первых шагов в инвестициях. Образовательный проект, без обещаний доходности.',
}

export default function StartPage() {
  return <StartWizard />
}
