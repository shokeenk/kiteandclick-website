// Returns the 10-digit number, or null if it isn't a valid Indian mobile.
// Accepts +91, 91 or 0 in front, and spaces, dots, dashes or brackets anywhere.
export function parseIndianMobile(input) {
  const match = input.replace(/[\s().-]/g, '').match(/^(?:\+?91|0)?([6-9]\d{9})$/)
  return match ? match[1] : null
}

export const formatIndianMobile = (digits) => `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`

export const whatsappLink = (digits, text) =>
  `https://wa.me/91${digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`
