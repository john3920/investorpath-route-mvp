'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import SectionWrapper from '@/components/shared/SectionWrapper'
import { validateEmail, validateName } from '@/utils/validate'

export default function Waitlist() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success

  const handleSubmit = (e) => {
    e.preventDefault()

    const nameError = validateName(name)
    const emailError = validateEmail(email)

    if (emailError || nameError) {
      setErrors({ name: nameError, email: emailError })
      return
    }

    setErrors({})
    setStatus('loading')

    setTimeout(() => {
      setStatus('success')
    }, 1200)
  }

  if (status === 'success') {
    return (
      <SectionWrapper id="waitlist" className="bg-gradient-to-b from-bg-secondary to-white">
        <div className="max-w-lg mx-auto text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
            <span className="text-3xl">🎉</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Спасибо{name ? `, ${name}` : ''}!
          </h2>
          <p className="text-lg text-slate-600">
            Вы в списке раннего доступа. Мы сообщим вам первыми о запуске 🚀
          </p>
        </div>
      </SectionWrapper>
    )
  }

  return (
    <SectionWrapper
      id="waitlist"
      title="Получите ранний доступ"
      subtitle="Первым узнайте о запуске и получите привилегии ранних пользователей"
      className="bg-gradient-to-b from-bg-secondary to-white"
    >
      <div className="max-w-lg mx-auto">
        <form onSubmit={handleSubmit} className="space-y-5 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <Input
            label="Имя"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Как к вам обращаться?"
          />
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
            error={errors.email}
          />
          <Button
            type="submit"
            variant="gradient"
            size="lg"
            className="w-full"
            loading={status === 'loading'}
          >
            Получить ранний доступ
          </Button>
        </form>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="text-center p-4">
            <span className="text-2xl block mb-2">🔑</span>
            <p className="text-sm text-slate-600">Эксклюзивный доступ к первым версиям продукта</p>
          </div>
          <div className="text-center p-4">
            <span className="text-2xl block mb-2">💎</span>
            <p className="text-sm text-slate-600">Бесплатное использование на этапе раннего доступа</p>
          </div>
          <div className="text-center p-4">
            <span className="text-2xl block mb-2">📬</span>
            <p className="text-sm text-slate-600">Еженедельные инсайты и новости проекта</p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
