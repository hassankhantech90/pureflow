'use client'

import { useState } from 'react'
import { FormField, Input, Textarea } from '@/components/ui/FormField'
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import { FormState } from '@/types'

interface Errors {
  name?: string
  email?: string
  phone?: string
  subject?: string
  message?: string
}

function validate(form: { name: string; email: string; phone: string; subject: string; message: string }): Errors {
  const errs: Errors = {}
  if (!form.name.trim()) errs.name = 'Name is required'
  if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = 'Valid email is required'
  if (!form.subject.trim()) errs.subject = 'Subject is required'
  if (form.message.trim().length < 10) errs.message = 'Please enter a message (min 10 characters)'
  return errs
}

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [state, setState] = useState<FormState>({ status: 'idle' })
  const [honeypot, setHoneypot] = useState('')

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (honeypot) return // spam protection

    const errs = validate(form)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setState({ status: 'loading' })

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (data.success) {
        setState({ status: 'success' })
        setForm({ name: '', email: '', phone: '', subject: '', message: '' })
      } else {
        setState({ status: 'error', message: data.message || 'Submission failed. Please try again.' })
      }
    } catch {
      setState({ status: 'error', message: 'Network error. Please check your connection and try again.' })
    }
  }

  if (state.status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center border border-green-200 rounded-lg bg-green-50">
        <CheckCircle2 className="w-10 h-10 text-green-500 mb-4" />
        <h3 className="text-[#0B2942] font-semibold text-lg mb-2">Message Sent</h3>
        <p className="text-slate-500 text-sm max-w-sm">
          Thank you for reaching out. We will get back to you within one business day.
        </p>
        <button
          onClick={() => setState({ status: 'idle' })}
          className="mt-6 text-sm text-[#168BD2] hover:underline"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Full Name" id="name" error={errors.name} required>
          <Input id="name" type="text" placeholder="Jane Smith" value={form.name} onChange={set('name')} error={!!errors.name} autoComplete="name" />
        </FormField>
        <FormField label="Email Address" id="email" error={errors.email} required>
          <Input id="email" type="email" placeholder="jane@example.com" value={form.email} onChange={set('email')} error={!!errors.email} autoComplete="email" />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Phone Number" id="phone" error={errors.phone}>
          <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" value={form.phone} onChange={set('phone')} autoComplete="tel" />
        </FormField>
        <FormField label="Subject" id="subject" error={errors.subject} required>
          <Input id="subject" type="text" placeholder="How can we help?" value={form.subject} onChange={set('subject')} error={!!errors.subject} />
        </FormField>
      </div>

      <FormField label="Message" id="message" error={errors.message} required>
        <Textarea id="message" rows={5} placeholder="Tell us about your needs..." value={form.message} onChange={set('message')} error={!!errors.message} />
      </FormField>

      {state.status === 'error' && (
        <div className="flex items-center gap-2 p-3.5 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {state.message}
        </div>
      )}

      <button
        type="submit"
        disabled={state.status === 'loading'}
        className="inline-flex items-center gap-2 px-7 py-3 bg-[#168BD2] hover:bg-[#1279b8] text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {state.status === 'loading' ? (
          <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>
        ) : (
          <><Send className="w-4 h-4" /> Send Message</>
        )}
      </button>
    </form>
  )
}
