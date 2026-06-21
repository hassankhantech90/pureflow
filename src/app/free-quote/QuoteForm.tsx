'use client'

import { useState } from 'react'
import { FormField, Input, Select, Textarea } from '@/components/ui/FormField'
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import { FormState } from '@/types'

interface FormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  postalCode: string
  serviceType: string
  propertyType: string
  message: string
}

interface Errors {
  firstName?: string
  lastName?: string
  email?: string
  phone?: string
  postalCode?: string
  serviceType?: string
  propertyType?: string
}

function validate(form: FormData): Errors {
  const errs: Errors = {}
  if (!form.firstName.trim()) errs.firstName = 'Required'
  if (!form.lastName.trim()) errs.lastName = 'Required'
  if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = 'Valid email required'
  if (!form.phone.match(/^[\d\s\-()+]{7,}$/)) errs.phone = 'Valid phone number required'
  if (!form.postalCode.match(/^[A-Za-z]\d[A-Za-z]\s?\d[A-Za-z]\d$|^\d{5}(-\d{4})?$/))
    errs.postalCode = 'Valid ZIP or postal code required'
  if (!form.serviceType) errs.serviceType = 'Please select a service'
  if (!form.propertyType) errs.propertyType = 'Please select a property type'
  return errs
}

const defaultForm: FormData = {
  firstName: '', lastName: '', email: '', phone: '',
  postalCode: '', serviceType: '', propertyType: '', message: '',
}

export default function QuoteForm() {
  const [form, setForm] = useState<FormData>(defaultForm)
  const [errors, setErrors] = useState<Errors>({})
  const [state, setState] = useState<FormState>({ status: 'idle' })
  const [honeypot, setHoneypot] = useState('')

  const set = (field: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }))
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (honeypot) return

    const errs = validate(form)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setState({ status: 'loading' })

    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (data.success) {
        setState({ status: 'success' })
        setForm(defaultForm)
      } else {
        setState({ status: 'error', message: data.message || 'Submission failed. Please try again.' })
      }
    } catch {
      setState({ status: 'error', message: 'Network error. Please try again.' })
    }
  }

  if (state.status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center border border-green-200 rounded-lg bg-green-50">
        <CheckCircle2 className="w-10 h-10 text-green-500 mb-4" />
        <h3 className="text-[#0B2942] font-semibold text-lg mb-2">Quote Request Received</h3>
        <p className="text-slate-500 text-sm max-w-sm">
          A confirmation email has been sent to <strong>{form.email || 'your inbox'}</strong>. Our team will contact you with pricing within one business day.
        </p>
        <button onClick={() => setState({ status: 'idle' })} className="mt-6 text-sm text-[#168BD2] hover:underline">
          Submit another request
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <input type="text" name="_honey" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="First Name" id="firstName" error={errors.firstName} required>
          <Input id="firstName" type="text" placeholder="Jane" value={form.firstName} onChange={set('firstName')} error={!!errors.firstName} autoComplete="given-name" />
        </FormField>
        <FormField label="Last Name" id="lastName" error={errors.lastName} required>
          <Input id="lastName" type="text" placeholder="Smith" value={form.lastName} onChange={set('lastName')} error={!!errors.lastName} autoComplete="family-name" />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Email Address" id="q-email" error={errors.email} required>
          <Input id="q-email" type="email" placeholder="jane@example.com" value={form.email} onChange={set('email')} error={!!errors.email} autoComplete="email" />
        </FormField>
        <FormField label="Phone Number" id="q-phone" error={errors.phone} required>
          <Input id="q-phone" type="tel" placeholder="+1 (555) 000-0000" value={form.phone} onChange={set('phone')} error={!!errors.phone} autoComplete="tel" />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="ZIP / Postal Code" id="postalCode" error={errors.postalCode} required>
          <Input id="postalCode" type="text" placeholder="M5V 2T6 or 48201" value={form.postalCode} onChange={set('postalCode')} error={!!errors.postalCode} autoComplete="postal-code" />
        </FormField>
        <FormField label="Property Type" id="propertyType" error={errors.propertyType} required>
          <Select id="propertyType" value={form.propertyType} onChange={set('propertyType')} error={!!errors.propertyType}>
            <option value="">Select property type</option>
            <option value="residential-house">Residential — House</option>
            <option value="residential-condo">Residential — Condo / Apartment</option>
            <option value="commercial-office">Commercial — Office</option>
            <option value="commercial-retail">Commercial — Retail</option>
            <option value="commercial-other">Commercial — Other</option>
          </Select>
        </FormField>
      </div>

      <FormField label="Service Requested" id="serviceType" error={errors.serviceType} required>
        <Select id="serviceType" value={form.serviceType} onChange={set('serviceType')} error={!!errors.serviceType}>
          <option value="">Select a service</option>
          <option value="residential-duct">Residential Duct Cleaning</option>
          <option value="commercial-duct">Commercial Duct Cleaning</option>
          <option value="dryer-vent">Dryer Vent Cleaning</option>
          <option value="furnace">Furnace Cleaning</option>
          <option value="combined">Combined Service (Ducts + Furnace)</option>
          <option value="other">Other / Not Sure</option>
        </Select>
      </FormField>

      <FormField label="Additional Notes" id="q-message">
        <Textarea id="q-message" rows={4} placeholder="Any additional details about your property or specific concerns..." value={form.message} onChange={set('message')} />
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
        className="inline-flex items-center gap-2 px-7 py-3 bg-[#168BD2] hover:bg-[#1279b8] text-white text-sm font-semibold rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {state.status === 'loading' ? (
          <><Loader2 className="w-4 h-4 animate-spin" /> Submitting...</>
        ) : (
          <><Send className="w-4 h-4" /> Request Free Quote</>
        )}
      </button>
    </form>
  )
}
