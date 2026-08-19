export function validateEmail(email) {
  if (!email) return 'Введите email'
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!re.test(email)) return 'Введите корректный email'
  return ''
}

export function validateName(name) {
  if (!name || !name.trim()) return ''
  if (name.trim().length < 2) return 'Имя должно содержать минимум 2 символа'
  return ''
}
