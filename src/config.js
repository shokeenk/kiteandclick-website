import { formatPhone, whatsappLink } from './lib/phone.js'

// Change the studio's WhatsApp number here: 10 digits, no spaces or +91.
// Every WhatsApp link, button and printed number on the site uses it, and so
// does the business data for search engines (src/structuredData.js).
export const WHATSAPP_NUMBER = '7011467765'

const studioNumber = `+91${WHATSAPP_NUMBER}`

export const WHATSAPP_DISPLAY = formatPhone(studioNumber)
export const WHATSAPP_URL = whatsappLink(studioNumber)

export const demoRequestUrl = (customerNumber) =>
  whatsappLink(
    studioNumber,
    `Hi Kite & Click, I'd like a free website demo. My WhatsApp number is ${formatPhone(customerNumber)}.`,
  )

export const quoteUrl = (subject) =>
  whatsappLink(studioNumber, `Hi Kite & Click, I'd like a quote for ${subject}.`)

// Sent from the chatbot once the visitor has filled in the details.
export const chatLeadUrl = (lines) =>
  whatsappLink(
    studioNumber,
    `Hi Kite & Click, here are my details:\n\n${lines.join('\n')}\n\nPlease send me the catalogue and a free demo.`,
  )

export const INSTAGRAM_URL = 'https://www.instagram.com/kiteandclick/'
export const LINKEDIN_URL = 'https://www.linkedin.com/company/kiteandclick/'
