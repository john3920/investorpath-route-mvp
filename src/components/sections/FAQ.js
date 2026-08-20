'use client'

import { useState } from 'react'
import SectionWrapper from '@/components/shared/SectionWrapper'

const ITEMS = [
  {
    q: 'Когда состоится запуск InvestorPath AI?',
    a: 'Мы планируем открыть ранний доступ в 2026 году. Подпишитесь на лист ожидания, чтобы первыми узнать о запуске и получить привилегии ранних пользователей.',
  },
  {
    q: 'Сколько стоит использование?',
    a: 'На этапе раннего доступа сервис будет полностью бесплатным. О дальнейшей модели ценообразования мы объявим ближе к официальному запуску.',
  },
  {
    q: 'Нужны ли специальные знания для использования?',
    a: 'Нет. InvestorPath AI создан специально для начинающих инвесторов. AI объясняет сложные понятия простым языком и помогает принимать решения без глубоких финансовых знаний.',
  },
  {
    q: 'Чем InvestorPath AI отличается от других сервисов?',
    a: 'Мы объединяем AI-поиск идей, анализ компаний, оценку рисков и обучение в одном ассистенте. Вам не нужно переключаться между десятком инструментов — всё в одном диалоге с AI.',
  },
  {
    q: 'Какие рынки и компании вы охватываете?',
    a: 'На старте мы фокусируемся на крупнейших публичных компаниях США (S&P 500). В планах — расширение на международные рынки и ETF.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i)

  return (
    <SectionWrapper
      id="faq"
      title="Часто задаваемые вопросы"
      subtitle="Всё, что вы хотели узнать об InvestorPath AI"
    >
      <div className="max-w-2xl mx-auto space-y-3">
        {ITEMS.map((item, i) => (
          <div
            key={i}
            className="border border-slate-100 rounded-2xl overflow-hidden transition-all duration-200"
          >
            <button
              onClick={() => toggle(i)}
              className="w-full flex items-center justify-between px-6 py-4 text-left bg-white hover:bg-slate-50 transition-colors cursor-pointer"
              aria-expanded={openIndex === i}
            >
              <span className="text-sm font-medium text-slate-900 pr-4">{item.q}</span>
              <svg
                className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                  openIndex === i ? 'rotate-180' : ''
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div
              className={`transition-all duration-300 ease-in-out ${
                openIndex === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="px-6 pb-4 text-sm text-slate-600 leading-relaxed">
                {item.a}
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
