export interface Service {
  id: string
  title: string
  slug: string
  shortDesc: string
  icon: string
}

export interface FAQ {
  question: string
  answer: string
  category?: string
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  date: string
  readTime: string
  category: string
  imagePlaceholder: string
}

export interface ServiceArea {
  province?: string
  state?: string
  country: 'CA' | 'US'
  cities: string[]
}

export interface FormState {
  status: 'idle' | 'loading' | 'success' | 'error'
  message?: string
}

export interface QuoteFormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  postalCode: string
  serviceType: string
  propertyType: string
  message: string
}

export interface ContactFormData {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}
