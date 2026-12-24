// Everything listed on the /services page. `quoteFor` completes the WhatsApp
// message "Hi Kite & Click, I'd like a quote for ...".
export const serviceGroups = [
  {
    title: 'Websites',
    quoteFor: 'a website',
    services: [
      {
        name: 'Business website',
        text: '1 to 5 pages, mobile-friendly, WhatsApp button and contact form.',
      },
      {
        name: 'Website with online payments',
        text: 'Take UPI and card payments on your site.',
      },
      { name: 'Online store', text: 'Products, cart, orders and payments.' },
      {
        name: 'Campaign landing page',
        text: 'For festival offers, admissions or a new branch.',
      },
      {
        name: 'Custom web app',
        text: 'Logins, dashboards and portals, like our MBA Safar course platform.',
      },
    ],
  },
  {
    title: 'Systems to run your business',
    quoteFor: 'a system to run my business',
    services: [
      { name: 'Online booking', text: 'Customers pick a slot and pay in advance.' },
      {
        name: 'Management dashboard',
        text: 'Fees, attendance, members and staff in one place.',
      },
      {
        name: 'Digital menu and QR code',
        text: 'A price list customers open on their phone.',
      },
      {
        name: 'App version of your site',
        text: 'Customers install it on their phone like an app.',
      },
    ],
  },
  {
    title: 'WhatsApp automation',
    quoteFor: 'WhatsApp automation',
    services: [
      {
        name: 'WhatsApp Business setup',
        text: 'Profile, catalogue, auto-replies and quick replies.',
      },
      {
        name: 'Automated reminders',
        text: 'Booking confirmations and fee or appointment reminders sent automatically.',
      },
    ],
  },
  {
    title: 'Google and marketing',
    quoteFor: 'Google and marketing',
    services: [
      {
        name: 'Google Business Profile setup',
        text: 'Show up on Google Maps and local searches.',
      },
      {
        name: 'Google profile management',
        text: 'Weekly posts, photos and review replies.',
      },
      { name: 'Local SEO', text: 'Rank for searches like "salon near me".' },
      { name: 'Instagram setup', text: 'Profile, highlights and post templates.' },
      { name: 'Ads management', text: 'Meta and Google ads that bring enquiries.' },
    ],
  },
  {
    title: 'Care and maintenance',
    quoteFor: 'care and maintenance',
    services: [
      {
        name: 'Hosting and maintenance',
        text: 'Updates, backups and small changes every month.',
      },
    ],
  },
]

export const packages = [
  {
    name: 'Starter',
    items: ['Business website', 'Google Business Profile setup', 'WhatsApp button and auto-reply'],
  },
  {
    name: 'Growth',
    popular: true,
    items: ['Everything in Starter', 'Online booking or payments', '3 months of maintenance'],
  },
  {
    name: 'Pro',
    items: [
      'Everything in Growth',
      'A management dashboard',
      '3 months of Google profile management',
    ],
  },
]
