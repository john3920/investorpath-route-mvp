'use client'

import { useState, useEffect } from 'react'
import Button from '@/components/ui/Button'

const NAV_LINKS = [
  { label: 'Возможности', href: '#features' },
  { label: 'Ранний доступ', href: '#waitlist' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold text-deep-blue">InvestorPath</span>
            <span className="text-xs font-semibold bg-gradient-to-r from-blue-500 to-violet-500 text-white px-1.5 py-0.5 rounded">
              AI
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-deep-blue transition-colors"
              >
                {link.label}
              </a>
            ))}
            <Button
              variant="gradient"
              size="sm"
              onClick={() => {
                document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Получить доступ
            </Button>
          </nav>

          <button
            className="md:hidden p-2 text-slate-600"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Меню"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block text-sm font-medium text-slate-600 hover:text-deep-blue py-2"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <Button
            variant="gradient"
            size="sm"
            className="w-full"
            onClick={() => {
              setMobileOpen(false)
              document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Получить доступ
          </Button>
        </div>
      )}
    </header>
  )
}
