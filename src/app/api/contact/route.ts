import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, phone, subject, message } = body

    // Basic server-side validation
    if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
      return NextResponse.json({ success: false, message: 'Missing required fields.' }, { status: 400 })
    }

    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      return NextResponse.json({ success: false, message: 'Invalid email address.' }, { status: 400 })
    }

    const accessKey = process.env.WEB3FORMS_ACCESS_KEY
    if (!accessKey) {
      console.error('WEB3FORMS_ACCESS_KEY is not set')
      return NextResponse.json({ success: false, message: 'Server configuration error.' }, { status: 500 })
    }

    const payload = {
      access_key: accessKey,
      subject: `Contact Form: ${subject}`,
      from_name: 'PureFlow Duct Care Website',
      replyto: email,
      to: process.env.CONTACT_EMAIL || 'hello@pureflowductcare.com',
      // Auto-confirmation email to customer
      confirmation_email: email,
      confirmation_subject: 'We received your message — PureFlow Duct Care',
      confirmation_body: `Hi ${name},\n\nThank you for contacting PureFlow Duct Care. We have received your message and will get back to you within one business day.\n\nYour message:\n"${message}"\n\nIf you need immediate assistance, please call us at 1-800-555-5555.\n\n— PureFlow Duct Care Team`,
      // Form data
      Name: name,
      Email: email,
      Phone: phone || 'Not provided',
      Subject: subject,
      Message: message,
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
    console.error('Contact API error:', err)
    return NextResponse.json({ success: false, message: 'Internal server error.' }, { status: 500 })
  }
}
