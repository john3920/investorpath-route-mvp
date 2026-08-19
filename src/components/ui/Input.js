export default function Input({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  required,
  className = '',
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-slate-700">
          {label}
          {required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`w-full px-4 py-3 rounded-xl border text-base transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2
          ${
            error
              ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
              : 'border-slate-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100'
          }
          placeholder:text-slate-400`}
      />
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  )
}
