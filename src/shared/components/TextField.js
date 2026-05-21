import { AlertCircle } from 'lucide-react'

/* Labelled text input with inline validation messaging. */
export function TextField({ label, error, required, hint, id, className = '', ...rest }) {
  const fieldId = id || rest.name

  return (
    <div className={className}>
      {label && (
        <label htmlFor={fieldId} className="mb-1.5 block text-sm font-semibold text-ink">
          {label}
          {required && <span className="text-claret"> *</span>}
        </label>
      )}
      <input
        id={fieldId}
        className={
          'h-10 w-full rounded-lg border bg-surface px-3 text-sm text-ink transition-colors ' +
          'placeholder:text-gray-400 ' +
          (error ? 'border-claret' : 'border-line focus:border-gray-400')
        }
        {...rest}
      />
      {error && (
        <p className="mt-1 flex items-center gap-1 text-xs font-medium text-claret">
          <AlertCircle size={13} />
          {error}
        </p>
      )}
      {hint && !error && <p className="mt-1 text-xs text-gray-400">{hint}</p>}
    </div>
  )
}
