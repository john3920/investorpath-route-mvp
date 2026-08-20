'use client'

import { useState, useEffect } from 'react'
import Button from '@/components/ui/Button'
import { QUESTIONS, computeRoute } from '@/lib/investorRoute'

export default function StartWizard() {
  const [stepIndex, setStepIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [stepIndex, finished])

  const selectOption = (value) => {
    const nextAnswers = { ...answers, [QUESTIONS[stepIndex].id]: value }
    setAnswers(nextAnswers)

    if (stepIndex === QUESTIONS.length - 1) {
      setFinished(true)
    } else {
      setStepIndex(stepIndex + 1)
    }
  }

  const goBack = () => {
    if (finished) {
      setFinished(false)
      return
    }
    if (stepIndex > 0) {
      setStepIndex(stepIndex - 1)
    }
  }

  const restart = () => {
    setStepIndex(0)
    setAnswers({})
    setFinished(false)
  }

  if (finished) {
    return <Result answers={answers} onRestart={restart} />
  }

  const question = QUESTIONS[stepIndex]
  const progress = Math.round((stepIndex / QUESTIONS.length) * 100)

  return (
    <section className="pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-40 lg:pb-24">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex items-center justify-between text-sm text-slate-500 mb-2">
            <span>
              Вопрос {stepIndex + 1} из {QUESTIONS.length}
            </span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full transition-all duration-300"
              style={{ width: `${Math.max(progress, 4)}%` }}
            />
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3 leading-snug">
          {question.title}
        </h1>
        {question.hint && (
          <p className="text-sm text-slate-500 mb-6">{question.hint}</p>
        )}

        <div className="space-y-3 mb-8">
          {question.options.map((option) => {
            const isSelected = answers[question.id] === option.value
            return (
              <button
                key={option.value}
                onClick={() => selectOption(option.value)}
                className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/50'
                }`}
              >
                <span className="font-medium text-slate-900">{option.label}</span>
              </button>
            )
          })}
        </div>

        <Button variant="secondary" size="sm" onClick={goBack} disabled={stepIndex === 0 && !finished}>
          ← Назад
        </Button>
      </div>
    </section>
  )
}

function Result({ answers, onRestart }) {
  const route = computeRoute(answers)

  return (
    <section className="pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-40 lg:pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-8 mb-10">
          <span className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            Ваш стартовый профиль
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            {route.profileName}
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">{route.summary}</p>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mb-6">Ваши первые шаги</h2>
        <ol className="space-y-4 mb-12">
          {route.steps.map((step, i) => (
            <li
              key={step.title}
              className="flex gap-4 bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-6"
            >
              <span className="shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white font-bold">
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>

        <h2 className="text-2xl font-bold text-slate-900 mb-6">Что изучить в первую очередь</h2>
        <ul className="space-y-3 mb-12">
          {route.studyFirst.map((topic) => (
            <li key={topic} className="flex gap-3 items-start">
              <span className="mt-1.5 w-2 h-2 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 shrink-0" />
              <span className="text-slate-600 leading-relaxed">{topic}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-bold text-slate-900 mb-6">
          Полезные материалы InvestorPath
        </h2>
        <div className="grid sm:grid-cols-3 gap-4 mb-12">
          {route.materials.map((material) => (
            <a
              key={material.href}
              href={material.href}
              className="block bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-lg hover:border-slate-200 hover:-translate-y-1 transition-all duration-300"
            >
              <h3 className="font-semibold text-slate-900 mb-1">{material.label}</h3>
              <p className="text-sm text-slate-600">{material.description}</p>
            </a>
          ))}
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 sm:p-6 mb-10">
          <p className="text-sm text-amber-800 leading-relaxed">
            ⚠️ {route.disclaimer}
          </p>
        </div>

        <div className="text-center">
          <Button variant="gradient" size="lg" onClick={onRestart}>
            Пройти заново
          </Button>
        </div>
      </div>
    </section>
  )
}
