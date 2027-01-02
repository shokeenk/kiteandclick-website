import Container from './components/ui/Container.jsx'
import Reveal from './components/ui/Reveal.jsx'
import SectionHeading from './components/ui/SectionHeading.jsx'
import { DashboardSample } from './components/samples.jsx'
import { mount } from './mount.jsx'
import ServicePage from './ServicePage.jsx'

// All the words on /management-systems. The page title and description are in
// management-systems.html.
const content = {
  path: '/management-systems',
  hero: {
    eyebrow: 'Business Management Systems',
    title: 'Run your business from',
    highlight: 'one simple dashboard.',
    text: 'Fees in a register, stock in Excel, bookings in WhatsApp. We put it all in one system, made for the way you already work.',
  },
  chat: { topic: 'management', label: 'Tell us how you run your business' },
  build: {
    title: 'What we build',
    text: 'You only get the parts you need. It works on your phone and laptop, and can connect to WhatsApp for reminders.',
    services: [
      {
        name: 'Fees and payments',
        text: 'Who has paid, who is due and who needs a reminder.',
      },
      { name: 'Billing and invoices', text: 'Make a bill, send it and find it again later.' },
      {
        name: 'Inventory and stock',
        text: 'What came in, what was sold and what is running low.',
      },
      {
        name: 'Customer records (CRM)',
        text: 'Each customer, their history and when to call them next.',
      },
      { name: 'Staff and attendance', text: 'Who is in today, and how the month looks.' },
      {
        name: 'Bookings and appointments',
        text: 'One calendar, so two people never get the same slot.',
      },
      {
        name: 'Logins for everyone',
        text: 'Separate dashboards for you, your staff and your customers. Each sees only what they should.',
      },
      {
        name: 'Reports',
        text: 'Income, expenses and pending dues, without adding up a register.',
      },
    ],
  },
  steps: {
    heading: 'From register to dashboard',
    items: [
      {
        title: 'We understand your day',
        text: 'A short call about what you track now, where you write it down and what goes wrong.',
      },
      {
        title: 'We build and set it up',
        text: 'You see it as it takes shape, and we help you bring in the records you already have.',
      },
      {
        title: 'We train and support you',
        text: 'We show your team how to use it, and stay on for questions and changes.',
      },
    ],
  },
  faq: {
    heading: 'About management systems',
    questions: [
      {
        question: 'Can it work on my phone?',
        answer: 'Yes. It opens in the browser on your phone or laptop, and your records are the same on both.',
      },
      {
        question: 'Can it send fee reminders on WhatsApp?',
        answer: 'Yes. It can send a reminder before the due date, and another if the fee is still pending.',
      },
      {
        question: 'Everything is in registers. Can we still start?',
        answer: 'Yes, many businesses start there. We plan with you which records to bring in first.',
      },
      {
        question: 'Can my staff see everything?',
        answer: 'Only if you want them to. Each login can be limited to the parts that person needs.',
      },
    ],
  },
  closing: 'Put the register away.',
}

const users = [
  { who: 'Academies and coaching institutes', what: 'Students, batches, fees' },
  { who: 'Gyms', what: 'Members, renewals' },
  { who: 'Clinics', what: 'Appointments, patients' },
  { who: 'Shops and distributors', what: 'Stock, orders, billing' },
  { who: 'Service businesses', what: 'Jobs, staff' },
]

mount(function ManagementSystemsPage() {
  return (
    <ServicePage {...content} sample={<DashboardSample />}>
      <section id="who">
        <Reveal>
          <Container className="flex flex-col gap-7 py-14 md:gap-14 md:py-28">
            <SectionHeading>Who uses it, and for what</SectionHeading>
            <dl className="border-t border-line-strong">
              {users.map(({ who, what }) => (
                <div
                  key={who}
                  className="grid gap-1 border-b border-line-strong py-5 md:grid-cols-2 md:items-baseline md:gap-12 md:py-7"
                >
                  <dt className="font-heading text-[21px] font-medium tracking-[-0.02em] md:text-[26px]">
                    {who}
                  </dt>
                  <dd className="text-[15px] leading-[1.55] text-body md:text-[18px]">{what}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </Reveal>
      </section>
    </ServicePage>
  )
})
