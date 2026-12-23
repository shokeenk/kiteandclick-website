import { INSTAGRAM_URL, LINKEDIN_URL, WHATSAPP_NUMBER } from './config.js'

// Business details for search engines. vite.config.js writes this into the
// page as JSON-LD at build time.
export const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Kite & Click',
  url: 'https://kiteandclick.com/',
  logo: 'https://kiteandclick.com/icon-512.png',
  image: 'https://kiteandclick.com/og-image.png',
  telephone: `+91-${WHATSAPP_NUMBER}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Delhi',
    addressCountry: 'IN',
  },
  openingHours: 'Mo-Sa 10:00-19:00',
  sameAs: [INSTAGRAM_URL, LINKEDIN_URL],
}
