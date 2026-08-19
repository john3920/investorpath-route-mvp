export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  loading,
  disabled,
  className = '',
  type = 'button',
}) {
  const base = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 cursor-pointer'

  const variants = {
    primary:
      'bg-deep-blue text-white hover:bg-blue-800 active:bg-blue-900 disabled:opacity-50 disabled:cursor-not-allowed',
    secondary:
      'bg-white text-deep-blue border-2 border-deep-blue hover:bg-blue-50 active:bg-blue-100 disabled:opacity-50 disabled:cursor-not-allowed',
    gradient:
      'bg-gradient-to-r from-blue-500 to-violet-500 text-white hover:from-blue-600 hover:to-violet-600 active:from-blue-700 active:to-violet-700 disabled:opacity-50 disabled:cursor-not-allowed',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${base} ${variants[variant]} ${sizes[size]} focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 outline-none ${className}`}
    >
      {loading && (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      )}
      {children}
    </button>
  )
}
