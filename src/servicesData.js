// The five things we do, in the order they appear on the homepage, in the menu
// and in the footer. `href` is the service's own page, or its section on
// /services. Keep server/knowledge.md in step when this list changes.
export const mainServices = [
  {
    title: 'Website design & development',
    label: 'Website design',
    href: '/services#websites',
    phone: 'Business sites and online stores with payments, made for phones.',
    desktop:
      'Business sites, online stores and online payments. Built to load in a blink and look sharp on every phone.',
  },
  {
    title: 'AI Automation',
    label: 'AI Automation',
    href: '/ai-automation',
    hasPage: true,
    phone: 'WhatsApp bots, website chatbots and automatic follow-ups.',
    desktop:
      'WhatsApp bots, website chatbots and automatic follow-ups that reply while you work.',
  },
  {
    title: 'SEO Optimization',
    label: 'SEO Optimization',
    href: '/seo',
    hasPage: true,
    phone: 'Google search, your Business Profile and local searches.',
    desktop:
      'Google search, your Google Business Profile and local SEO, so people nearby can find you.',
  },
  {
    title: 'Business Management Systems',
    label: 'Management Systems',
    href: '/management-systems',
    hasPage: true,
    phone: 'Fees, billing, stock and staff in software made for you.',
    desktop: 'Fees, billing, stock, bookings and staff, in software made for how you work.',
  },
  {
    title: 'Ads & growth',
    label: 'Ads & growth',
    href: '/services#ads',
    phone: 'Google and Meta ads, and growth work every month.',
    desktop: 'Google and Meta ads that bring enquiries, and growth work every month.',
  },
]

// Everything listed on the /services page. `quoteFor` completes the WhatsApp
// message "Hi Kite & Click, I'd like a quote for ...". `more` links to the
// service's own page.
export const serviceGroups = [
  {
    id: 'websites',
    title: 'Website design & development',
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
    id: 'ai-automation',
    title: 'AI Automation',
    quoteFor: 'AI automation',
    more: '/ai-automation',
    services: [
      {
        name: 'WhatsApp bot',
        text: 'Answers common questions and takes orders and bookings, day and night.',
      },
      {
        name: 'Website chatbot',
        text: 'Explains what you do and collects enquiries, like the one on this site.',
      },
      {
        name: 'Automatic follow-ups',
        text: 'A message to enquiries that went quiet, and a review request after a sale.',
      },
      {
        name: 'Automated reminders',
        text: 'Booking confirmations and fee or appointment reminders sent automatically.',
      },
      {
        name: 'WhatsApp Business setup',
        text: 'Profile, catalogue, auto-replies and quick replies.',
      },
    ],
  },
  {
    id: 'seo',
    title: 'SEO Optimization',
    quoteFor: 'SEO',
    more: '/seo',
    services: [
      {
        name: 'Google Business Profile setup',
        text: 'Show up on Google Maps and local searches.',
      },
      {
        name: 'Google profile management',
        text: 'Weekly posts, photos and review replies.',
      },
      { name: 'Local SEO', text: 'Work on searches like "salon near me".' },
      {
        name: 'On-page and technical SEO',
        text: 'Titles, speed, indexing and schema, so Google can read your site.',
      },
      {
        name: 'Content and blog pages',
        text: 'Pages that answer what your customers search for.',
      },
    ],
  },
  {
    id: 'management-systems',
    title: 'Business Management Systems',
    quoteFor: 'a system to run my business',
    more: '/management-systems',
    services: [
      {
        name: 'Management dashboard',
        text: 'Fees, attendance, members and staff in one place.',
      },
      { name: 'Billing and stock', text: 'Invoices, payments and what is left on the shelf.' },
      {
        name: 'Customer records (CRM)',
        text: 'Every customer, what they bought and when to call them next.',
      },
      { name: 'Online booking', text: 'Customers pick a slot and pay in advance.' },
    ],
  },
  {
    id: 'ads',
    title: 'Ads & growth',
    quoteFor: 'ads and growth',
    services: [
      { name: 'Ads management', text: 'Meta and Google ads that bring enquiries.' },
      { name: 'Instagram setup', text: 'Profile, highlights and post templates.' },
      {
        name: 'Monthly growth work',
        text: 'Regular improvements to your site, profile and ads, with a monthly update.',
      },
    ],
  },
  {
    id: 'care',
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
