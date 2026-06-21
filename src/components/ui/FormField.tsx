import { ReactNode } from 'react'

export const inputClasses = 'w-full px-3.5 py-2.5 text-sm rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-[#168BD2] focus:border-transparent border-slate-200 bg-white hover:border-slate-300'
export const errorInputClasses = 'border-red-400 bg-red-50'

interface FormFieldProps {
  label: string
  id: string
  error?: string
  required?: boolean
  children: ReactNode
  className?: string
}

export function FormField({ label, id, error, required, children, className = '' }: FormFieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium text-[#0B2942] mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
    </div>
  )
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean
}

export function Input({ error, className = '', ...props }: InputProps) {
  return (
    <input
      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-[#168BD2] focus:border-transparent ${
        error
          ? 'border-red-400 bg-red-50'
          : 'border-slate-200 bg-white hover:border-slate-300'
      } ${className}`}
      {...props}
    />
  )
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean
}

export function Select({ error, className = '', children, ...props }: SelectProps) {
  return (
    <select
      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-[#168BD2] focus:border-transparent ${
        error
          ? 'border-red-400 bg-red-50'
          : 'border-slate-200 bg-white hover:border-slate-300'
      } ${className}`}
      {...props}
    >
      {children}
    </select>
  )
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean
}

export function Textarea({ error, className = '', ...props }: TextareaProps) {
  return (
    <textarea
      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-[#168BD2] focus:border-transparent resize-none ${
        error
          ? 'border-red-400 bg-red-50'
          : 'border-slate-200 bg-white hover:border-slate-300'
      } ${className}`}
      {...props}
    />
  )
}
