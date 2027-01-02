import Container from './components/ui/Container.jsx'
import ArrowIcon from './components/ui/ArrowIcon.jsx'
import Eyebrow from './components/ui/Eyebrow.jsx'
import Reveal from './components/ui/Reveal.jsx'
import { WhatsAppSample } from './components/samples.jsx'
import { mount } from './mount.jsx'
import ServicePage from './ServicePage.jsx'

// All the words on /ai-automation. The page title and description are in
// ai-automation.html.
const content = {
  path: '/ai-automation',
  hero: {
    eyebrow: 'AI Automation',
    title: 'Let your business reply, take orders and follow up',
    highlight: 'by\u00a0itself.',
    text: 'Customers message at all hours. We set up WhatsApp and your website to answer them, note down what they want and pass it to you.',
  },
  chat: { topic: 'automation', label: 'Get a free demo for your business' },
  build: {
    title: 'What we automate',
    text: 'Start with one and add the rest when you need them. You can step into any chat and reply yourself.',
    services: [
      {
        name: 'WhatsApp replies',
        text: 'Timings, location, availability and your other common questions, answered in seconds in English or Hindi.',
      },
      {
        name: 'Orders and bookings on WhatsApp',
        text: 'The customer picks what they want and confirms it. You get the order or booking with all the details.',
      },
      {
        name: 'A chatbot on your website',
        text: 'Like the one on this site. It explains what you do and collects the details of people who are interested.',
      },
      {
        name: 'Leads and follow-ups',
        text: 'Every enquiry is saved, and people who went quiet get a polite message to bring them back.',
      },
      {
        name: 'Google review requests',
        text: 'After a sale or a visit, your customer gets a thank you and a link to review you.',
      },
    ],
  },
  steps: {
    heading: 'Live in three steps',
    items: [
      {
        title: 'We learn your business',
        text: 'You share your services, your timings and the questions customers keep asking.',
      },
      {
        title: 'We set up and test',
        text: 'We build the replies, then you and your staff chat with it and tell us what to change.',
      },
      {
        title: 'You get leads and orders',
        text: 'They arrive on your WhatsApp, with the name, number and what the customer wants.',
      },
    ],
  },
  faq: {
    heading: 'About automation',
    questions: [
      {
        question: 'Can I still reply to customers myself?',
        answer:
          'Yes. You can take over a chat whenever you like, and the bot stays quiet until you are done.',
      },
      {
        question: 'Does it work in Hindi?',
        answer: 'Yes. It can reply in English, Hindi or Hinglish, the way your customer writes.',
      },
      {
        question: 'What if it does not know the answer?',
        answer:
          'It says so and passes the chat to you or your team, instead of guessing.',
      },
      {
        question: 'Do I need a website for this?',
        answer:
          'Not for WhatsApp automation. If you have a website, we can add a chatbot there too.',
      },
    ],
  },
  closing: 'See it answer your customers.',
}

const audience = ['Shops', 'clinics', 'coaching institutes', 'gyms', 'restaurants']

mount(function AiAutomationPage() {
  return (
    <ServicePage {...content} sample={<WhatsAppSample />}>
      <section aria-label="Who it's for">
        <Reveal>
          <Container className="flex flex-col gap-9 py-14 md:gap-16 md:py-28">
            <div className="flex flex-col gap-[18px] md:gap-7">
              <Eyebrow>Who it&apos;s for</Eyebrow>
              <p className="max-w-[1120px] font-heading text-[30px] leading-[1.15] font-light tracking-[-0.03em] md:text-[clamp(32px,4.2vw,58px)] md:leading-[1.12]">
                <span className="text-accent">{audience.join(', ')}</span> and service businesses.
                Anyone who answers the same messages every day.
              </p>
            </div>
            <a
              href="/whatsapp-demo"
              className="flex items-center justify-between gap-5 rounded-[24px] border border-line bg-white p-7 md:rounded-[28px] md:p-10"
            >
              <span className="flex flex-col gap-1.5 md:gap-2">
                <span className="font-heading text-[24px] font-medium tracking-[-0.02em] md:text-[32px]">
                  Try the live WhatsApp demo
                </span>
                <span className="max-w-[620px] text-[15px] leading-[1.55] text-body md:text-[17px]">
                  Put in your business name, chat as a customer, and see what reaches you as the
                  owner.
                </span>
              </span>
              <span className="inline-flex size-[46px] shrink-0 items-center justify-center rounded-full border border-line-strong md:size-[54px]">
                <ArrowIcon size={16} strokeWidth={2} />
              </span>
            </a>
          </Container>
        </Reveal>
      </section>
    </ServicePage>
  )
})
