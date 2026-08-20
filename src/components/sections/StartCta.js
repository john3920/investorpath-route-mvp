import Link from 'next/link'

export default function StartCta() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-500 to-violet-500 px-6 py-12 sm:px-12 sm:py-16 text-center shadow-xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Получите свой маршрут инвестора
          </h2>
          <p className="text-lg text-blue-50 max-w-2xl mx-auto mb-8 leading-relaxed">
            Ответьте на несколько вопросов о вашей цели, сроке и отношении к
            риску — InvestorPath AI подготовит последовательность первых шагов.
          </p>
          <Link
            href="/start"
            className="inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 bg-white text-deep-blue px-8 py-4 text-lg hover:bg-blue-50 active:bg-blue-100 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white outline-none"
          >
            Составить мой маршрут →
          </Link>
          <p className="mt-6 text-sm text-blue-100">
            Бесплатно · около 2 минут · без регистрации
          </p>
        </div>
      </div>
    </section>
  )
}
