import { formatIndianMobile, whatsappLink } from './lib/phone.js'

// Change the studio's WhatsApp number here: 10 digits, no spaces or +91.
// Every WhatsApp link, button and printed number on the site uses it.
const WHATSAPP_NUMBER = '7011467765'

export const WHATSAPP_DISPLAY = formatIndianMobile(WHATSAPP_NUMBER)
export const WHATSAPP_URL = whatsappLink(WHATSAPP_NUMBER)

export const demoRequestUrl = (customerNumber) =>
  whatsappLink(
    WHATSAPP_NUMBER,
    `Hi Kite & Click, I'd like a free website demo. My WhatsApp number is ${formatIndianMobile(customerNumber)}.`,
  )
