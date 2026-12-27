// Returns the number as +<country code><number>, or null if it isn't valid.
// Indian numbers can have +91, 91, 0 or nothing in front. Any other country
// has to start with + and its code. Spaces, dashes, dots and brackets are fine.
export function parsePhone(input) {
  const number = input.replace(/[\s().-]/g, '')

  const indian = number.match(/^(?:\+?91|0)?([6-9]\d{9})$/)
  if (indian) return `+91${indian[1]}`

  // Anything else in +91 already failed the Indian rule above.
  if (number.startsWith('+91')) return null
  return /^\+[1-9]\d{7,14}$/.test(number) ? number : null
}

// +919812345678 becomes +91 98123 45678. Other countries group their numbers
// in many different ways, so those are left as they are.
export const formatPhone = (number) => number.replace(/^\+91(\d{5})(\d{5})$/, '+91 $1 $2')

export const whatsappLink = (number, text) =>
  `https://wa.me/${number.slice(1)}${text ? `?text=${encodeURIComponent(text)}` : ''}`
