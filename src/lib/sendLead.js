import { formatPhone } from './phone.js'
import { getVisitSource } from './visitSource.js'

const leadsUrl = import.meta.env.VITE_LEADS_URL
const web3formsKey = import.meta.env.VITE_WEB3FORMS_KEY

// Saves the lead. Don't await this before opening WhatsApp: the browser would
// block the new tab. Failures stay silent because WhatsApp is the main route.
// `website` is the hidden honeypot field, which only bots fill in.
export function sendLead({ whatsapp, website }) {
  if (website) return
  if (leadsUrl) saveToSheet({ whatsapp, website })
  if (web3formsKey) sendEmail(whatsapp)
}

// The Google Sheet receiver in docs/leads-apps-script.gs. Its reply can't be
// read in no-cors mode, so never tell the visitor that the number was saved.
async function saveToSheet(lead) {
  try {
    await fetch(leadsUrl, {
      method: 'POST',
      mode: 'no-cors',
      keepalive: true, // finishes even if the visitor leaves for WhatsApp
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ ...lead, page: window.location.pathname, ...getVisitSource() }),
    })
  } catch (error) {
    console.warn('Could not reach the leads sheet', error)
  }
}

// Optional email through Web3Forms.
async function sendEmail(whatsapp) {
  const data = new FormData()
  data.append('access_key', web3formsKey)
  data.append('subject', 'New free demo request')
  data.append('from_name', 'Kite & Click website')
  data.append('whatsapp_number', formatPhone(whatsapp))

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
      keepalive: true,
    })
    if (!response.ok) console.warn(`Web3Forms did not accept the lead (${response.status})`)
  } catch (error) {
    console.warn('Could not reach Web3Forms', error)
  }
}
