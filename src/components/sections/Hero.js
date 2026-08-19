'use client'

import Button from '@/components/ui/Button'

export default function Hero() {
  const scrollToWaitlist = () => {
    document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-40 lg:pb-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Ранний доступ открыт
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
              Ваш AI-ассистент для{' '}
              <span className="bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">
                умных инвестиций
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              Анализируйте компании, оценивайте риски и находите идеи — с помощью ИИ. Без сложных отчётов и лишнего шума.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="gradient" size="lg" onClick={scrollToWaitlist}>
                Получить ранний доступ
              </Button>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-3 mt-6 text-sm text-slate-500">
              <span className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-violet-400 border-2 border-white flex items-center justify-center text-white text-xs font-medium"
                  >
                    {['A', 'M', 'K'][i - 1]}
                  </span>
                ))}
              </span>
              <span>
                Присоединяйтесь к сообществу первых пользователей
              </span>
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-center" style={{ perspective: '1000px' }}>
            <div
              className="relative w-full max-w-lg"
              style={{ transform: 'rotateY(-3deg) rotateX(2deg)', transition: 'transform 0.3s' }}
            >
              <div className="absolute -inset-1 bg-gradient-to-br from-blue-500/20 to-violet-500/20 rounded-3xl blur-xl" />
              <div className="relative bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-xs text-slate-400 font-mono">investorpath.ai</span>
                  <div className="w-4" />
                </div>

                <div className="p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white font-bold text-sm">
                        A
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">Apple Inc.</h3>
                        <span className="text-xs text-slate-400 font-mono">AAPL · NASDAQ</span>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-emerald-600">$178.72 ▲</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-50 rounded-xl p-3">
                      <span className="text-xs text-slate-400">Уровень риска</span>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        <span className="text-sm font-semibold text-emerald-600">Низкий</span>
                      </div>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-3">
                      <span className="text-xs text-slate-400">Потенциал роста</span>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="text-sm font-semibold text-blue-600">Высокий</span>
                        <span className="text-xs text-blue-500">▲</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    Apple — технологический гигант с сильным брендом и высокой маржинальностью. Ключевые драйверы: сервисный сегмент, экосистема и инновации в AI.
                  </p>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-emerald-50 rounded-xl p-3">
                      <span className="text-xs font-semibold text-emerald-700">✓ Сильные стороны</span>
                      <ul className="text-xs text-emerald-600 mt-1.5 space-y-1">
                        <li>Сильный потребительский бренд</li>
                        <li>Высокая маржинальность</li>
                        <li>Растущий сервисный сегмент</li>
                      </ul>
                    </div>
                    <div className="bg-amber-50 rounded-xl p-3">
                      <span className="text-xs font-semibold text-amber-700">⚠ Риски</span>
                      <ul className="text-xs text-amber-600 mt-1.5 space-y-1">
                        <li>Зависимость от iPhone</li>
                        <li>Регуляторные риски в ЕС</li>
                      </ul>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[10px] text-slate-400 font-mono">AI-анализ · обновлено сегодня</span>
                    <span className="text-[10px] text-blue-500 font-medium">Подробнее →</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
