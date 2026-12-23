import { formatIndianMobile } from './phone.js'

const accessKey = import.meta.env.VITE_WEB3FORMS_KEY

// Emails the lead through Web3Forms. Does nothing when no key is set.
// A failure never reaches the visitor, because WhatsApp is the main route.
export async function sendLead(customerNumber) {
  if (!accessKey) return

  const data = new FormData()
  data.append('access_key', accessKey)
  data.append('subject', 'New free demo request')
  data.append('from_name', 'Kite & Click website')
  data.append('whatsapp_number', formatIndianMobile(customerNumber))

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
      keepalive: true, // finishes even if the visitor leaves for WhatsApp
    })
    if (!response.ok) console.warn(`Web3Forms did not accept the lead (${response.status})`)
  } catch (error) {
    console.warn('Could not reach Web3Forms', error)
  }
}
