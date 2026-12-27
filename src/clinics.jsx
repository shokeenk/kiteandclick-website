import IndustryPage from './IndustryPage.jsx'
import { mount } from './mount.jsx'

// All the words on /website-design-for-clinics. The page title and
// description are in website-design-for-clinics.html.
// Don't mention any clinic clients or results here.
const content = {
  hero: {
    eyebrow: 'Dental · Physio · Small clinics',
    title: 'Website design for',
    highlight: 'clinics in\u00a0Delhi.', // \u00a0 keeps "in Delhi" on one line
    text: 'A clear, fast website where patients can see your treatments, find your clinic and book a visit. We make a working demo first, and it costs you nothing to look.',
  },
  problems: {
    heading: 'Why patients go elsewhere',
    items: [
      {
        title: "The phone rings while you're with a patient",
        text: 'People call to ask about timings and free slots. If nobody picks up, they may call the next clinic.',
      },
      {
        title: "People nearby can't find you",
        text: 'Someone with a toothache or back pain searches on Google Maps. If your clinic is not there, they will not know about it.',
      },
      {
        title: 'Patients forget their appointment',
        text: 'The slot stays empty, and calling everyone the day before takes up your front desk.',
      },
      {
        title: 'The same questions, every day',
        text: 'Are you open on Sunday? Do you do root canals? Your staff give the same answers again and again.',
      },
    ],
  },
  // Only use services that are listed on /services, with the same names.
  build: {
    title: 'What we build for clinics',
    quoteFor: 'a clinic website',
    services: [
      {
        name: 'Business website',
        text: 'Your treatments, doctors, timings and a map, on pages that are easy to read on a phone.',
      },
      {
        name: 'Online booking',
        text: 'Patients pick a free slot and pay in advance, without calling you.',
      },
      {
        name: 'Automated reminders',
        text: 'Booking confirmations and appointment reminders are sent on WhatsApp for you.',
      },
      {
        name: 'WhatsApp Business setup',
        text: 'Auto-replies and quick replies for timings, directions and common questions.',
      },
      {
        name: 'Google Business Profile setup',
        text: 'Your clinic on Google Maps, with the right phone number and opening hours.',
      },
      {
        name: 'Local SEO',
        text: 'Work on showing up for searches like "dentist near me" or "physio near me".',
      },
    ],
  },
  steps: [
    {
      title: 'Tell us about your clinic',
      text: 'A 10-minute WhatsApp chat about your treatments, your timings and how patients book today.',
    },
    {
      title: 'Open your demo',
      text: "We build your clinic's homepage and send you a live link. Check it on your phone, the way a patient would.",
    },
    {
      title: 'Go live if you like it',
      text: 'Only then do we talk price. We add the other pages, connect your domain and launch.',
    },
  ],
  faq: {
    heading: 'About clinic websites',
    questions: [
      {
        question: 'Can patients book from their phone?',
        answer:
          'Yes, with online booking. They pick a free time on your site, and a confirmation can be sent to them on WhatsApp.',
      },
      {
        question: 'I am the only doctor. Do I need a website?',
        answer:
          'Even one page helps. It shows your treatments, timings and location in one place, and patients can message you from it.',
      },
      {
        question: 'Can we change our timings later?',
        answer:
          "Yes. Change timings, doctors or treatments from a simple admin panel, or send us a WhatsApp and we'll do it.",
      },
      {
        question: 'Do we have to put medical records online?',
        answer:
          'No. To book a visit, a patient only needs to give a name, a number and a time. Your medical records stay with you.',
      },
    ],
  },
}

mount(function ClinicsPage() {
  return <IndustryPage {...content} />
})
