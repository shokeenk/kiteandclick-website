// Checks a lead from the chatbot, logs it and emails it.
const FIELDS = {
  name: 80,
  whatsapp: 20,
  business: 120,
  city: 60,
  need: 60,
  link: 200,
  manages: 300,
  page: 120,
  source: 300,
  referrer: 300,
}
const REQUIRED = ['name', 'whatsapp', 'business', 'city', 'need']
const LABELS = {
  need: 'Service',
  name: 'Name',
  whatsapp: 'WhatsApp',
  business: 'Business',
  city: 'City',
  link: 'Website or Google listing',
  manages: 'What they manage today, and how',
  page: 'Page',
  source: 'Campaign',
  referrer: 'Came from',
}

// Returns a clean copy with only the fields we know, or null.
export function checkLead(input) {
  const lead = {}
  for (const [field, max] of Object.entries(FIELDS)) {
    const value = input?.[field]
    if (typeof value === 'string') lead[field] = value.replace(/\s+/g, ' ').trim().slice(0, max)
  }
  const complete = REQUIRED.every((field) => lead[field])
  // The same rule as src/lib/phone.js, which sends numbers in this form.
  const validNumber = /^\+(?:91[6-9]\d{9}|(?!91)[1-9]\d{7,14})$/.test(lead.whatsapp)
  return complete && validNumber ? lead : null
}

// Returns true once the email is on its way. The log always gets the lead
// first, so it isn't lost if the email fails. On Render, see the Logs page.
export async function deliverLead(lead) {
  console.log('LEAD', JSON.stringify({ at: new Date().toISOString(), ...lead }))

  const { BREVO_API_KEY: key, LEAD_EMAIL: address } = process.env
  if (!key || !address) {
    console.warn('Lead not emailed: BREVO_API_KEY or LEAD_EMAIL is not set')
    return false
  }
  try {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      signal: AbortSignal.timeout(10_000),
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'api-key': key },
      body: JSON.stringify({
        sender: { name: 'Kite & Click website', email: address },
        to: [{ email: address }],
        subject: `New lead: ${lead.need} (${lead.business})`,
        htmlContent: leadEmail(lead),
      }),
    })
    if (!response.ok) throw new Error(`${response.status} ${(await response.text()).slice(0, 300)}`)
    return true
  } catch (error) {
    console.error('Lead not emailed:', error.message)
    return false
  }
}

const escapeHtml = (text) =>
  text.replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`)

function leadEmail(lead) {
  const rows = Object.entries(LABELS)
    .filter(([field]) => lead[field])
    .map(
      ([field, label]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#5c5c58">${label}</td><td style="padding:6px 0">${escapeHtml(lead[field])}</td></tr>`,
    )
    .join('')
  return `<div style="font-family:Arial,sans-serif;font-size:15px;color:#0d1d3e"><p>New lead from the website chatbot.</p><table style="border-collapse:collapse">${rows}</table><p><a href="https://wa.me/${lead.whatsapp.slice(1)}">Reply on WhatsApp</a></p></div>`
}
