export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-deep-blue">InvestorPath</span>
            <span className="text-xs font-semibold bg-gradient-to-r from-blue-500 to-violet-500 text-white px-1.5 py-0.5 rounded">
              AI
            </span>
          </div>

          <nav className="flex items-center gap-6">
            <a href="#features" className="text-sm text-slate-500 hover:text-deep-blue transition-colors">
              Возможности
            </a>
            <a href="#waitlist" className="text-sm text-slate-500 hover:text-deep-blue transition-colors">
              Ранний доступ
            </a>
            <a href="mailto:hello@investorpath.ai" className="text-sm text-slate-500 hover:text-deep-blue transition-colors">
              Контакты
            </a>
          </nav>

          <div className="flex items-center gap-4">
            {['Twitter', 'LinkedIn', 'Telegram', 'GitHub'].map((social) => (
              <a
                key={social}
                href="#"
                className="text-slate-400 hover:text-deep-blue transition-colors"
                aria-label={social}
              >
                <span className="text-sm">{social[0]}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 pt-6 border-t border-slate-50">
          <p className="text-xs text-slate-400">
            © 2026 InvestorPath AI. Все права защищены.
          </p>
          <a href="/privacy" className="text-xs text-slate-400 hover:text-slate-600 transition-colors">
            Политика конфиденциальности
          </a>
        </div>
      </div>
    </footer>
  )
}
