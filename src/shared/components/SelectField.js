import { AlertCircle } from 'lucide-react'

/* Labelled select input with inline validation messaging.
   Option elements are passed in as children. */
export function SelectField({ label, error, required, id, className = '', children, ...rest }) {
  const fieldId = id || rest.name

  return (
    <div className={className}>
      {label && (
        <label htmlFor={fieldId} className="mb-1.5 block text-sm font-semibold text-ink">
          {label}
          {required && <span className="text-claret"> *</span>}
        </label>
      )}
      <select
        id={fieldId}
        className={
          'h-10 w-full rounded-lg border bg-surface px-3 text-sm text-ink transition-colors ' +
          (error ? 'border-claret' : 'border-line focus:border-gray-400')
        }
        {...rest}
      >
        {children}
      </select>
      {error && (
        <p className="mt-1 flex items-center gap-1 text-xs font-medium text-claret">
          <AlertCircle size={13} />
          {error}
        </p>
      )}
    </div>
  )
}
