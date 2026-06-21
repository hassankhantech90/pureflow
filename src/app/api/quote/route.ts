import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { firstName, lastName, email, phone, postalCode, serviceType, propertyType, message } = body

    // Server-side validation
    if (!firstName?.trim() || !lastName?.trim() || !email?.trim() || !phone?.trim() || !postalCode?.trim() || !serviceType || !propertyType) {
      return NextResponse.json({ success: false, message: 'Missing required fields.' }, { status: 400 })
    }

    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      return NextResponse.json({ success: false, message: 'Invalid email address.' }, { status: 400 })
    }

    const postalValid =
      /^[A-Za-z]\d[A-Za-z]\s?\d[A-Za-z]\d$/.test(postalCode) ||
      /^\d{5}(-\d{4})?$/.test(postalCode)

    if (!postalValid) {
      return NextResponse.json({ success: false, message: 'Invalid ZIP or postal code.' }, { status: 400 })
    }

    const accessKey = process.env.WEB3FORMS_ACCESS_KEY
    if (!accessKey) {
      console.error('WEB3FORMS_ACCESS_KEY is not set')
      return NextResponse.json({ success: false, message: 'Server configuration error.' }, { status: 500 })
    }

    const serviceLabels: Record<string, string> = {
      'residential-duct': 'Residential Duct Cleaning',
      'commercial-duct': 'Commercial Duct Cleaning',
      'dryer-vent': 'Dryer Vent Cleaning',
      'furnace': 'Furnace Cleaning',
      'combined': 'Combined Service (Ducts + Furnace)',
      'other': 'Other / Not Sure',
    }

    const propertyLabels: Record<string, string> = {
      'residential-house': 'Residential — House',
      'residential-condo': 'Residential — Condo / Apartment',
      'commercial-office': 'Commercial — Office',
      'commercial-retail': 'Commercial — Retail',
      'commercial-other': 'Commercial — Other',
    }

    const payload = {
      access_key: accessKey,
      subject: `New Quote Request — ${serviceLabels[serviceType] ?? serviceType}`,
      from_name: 'PureFlow Duct Care Website',
      replyto: email,
      to: process.env.CONTACT_EMAIL || 'hello@pureflowductcare.com',
      // Auto-confirmation to customer
      confirmation_email: email,
      confirmation_subject: 'Your quote request has been received — PureFlow Duct Care',
      confirmation_body: `Hi ${firstName},\n\nThank you for requesting a free quote from PureFlow Duct Care!\n\nHere is a summary of your request:\n- Service: ${serviceLabels[serviceType] ?? serviceType}\n- Property: ${propertyLabels[propertyType] ?? propertyType}\n- Location: ${postalCode}\n\nOur team will review your request and contact you within one business day with pricing details.\n\nFor immediate assistance, call us at 1-800-555-5555.\n\n— PureFlow Duct Care Team`,
      // Form data for business inbox
      'First Name': firstName,
      'Last Name': lastName,
      Email: email,
      Phone: phone,
      'ZIP / Postal Code': postalCode,
      'Service Requested': serviceLabels[serviceType] ?? serviceType,
      'Property Type': propertyLabels[propertyType] ?? propertyType,
      'Additional Notes': message || 'None',
    }

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    })

    const result = await response.json()

    if (result.success) {
      return NextResponse.json({ success: true })
    }

    return NextResponse.json(
      { success: false, message: result.message || 'Submission failed.' },
      { status: 500 }
    )
  } catch (err) {
    console.error('Quote API error:', err)
    return NextResponse.json({ success: false, message: 'Internal server error.' }, { status: 500 })
  }
}
