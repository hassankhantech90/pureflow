export interface Web3FormsPayload {
  access_key: string
  subject: string
  from_name: string
  replyto?: string
  [key: string]: string | undefined
}

export async function submitToWeb3Forms(data: Web3FormsPayload): Promise<{ success: boolean; message: string }> {
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(data),
  })

  const result = await response.json()

  if (result.success) {
    return { success: true, message: 'Your message has been sent successfully.' }
  }

  return { success: false, message: result.message || 'Submission failed. Please try again.' }
}
