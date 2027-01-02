import { WHATSAPP_DISPLAY, WHATSAPP_URL } from '../config.js'
import { trackWhatsAppClick } from '../lib/analytics.js'
import Container from './ui/Container.jsx'
import Eyebrow from './ui/Eyebrow.jsx'

const topics = [
  {
    title: 'What we collect',
    text: [
      'Your WhatsApp number, when you ask for a free demo.',
      'Your name, WhatsApp number, business, city and what you need, when you fill in the form in the chat. A website link and how you work today are optional.',
      'What you type in the chat.',
      'The page you were on, and the link, website or campaign that brought you to us.',
      'Analytics about visits, such as the pages people view and the type of device they use.',
    ],
  },
  {
    title: 'Why we collect it',
    text: [
      'We only use your details to contact you about your demo or what you asked for.',
      'The rest shows us which pages and campaigns are useful, so we can improve them.',
    ],
  },
  {
    title: 'Where it is kept',
    text: [
      'We keep demo requests in Google Sheets, and we may get an email alert for each one.',
      'Details from the chat are emailed to us through a service called Brevo, and stay for a short time in the log of our hosting company, Render.',
      "The form also opens WhatsApp. Messages you send there are covered by WhatsApp's own privacy policy.",
    ],
  },
  {
    title: 'The chat assistant',
    text: [
      "Replies in the chat may be written by Google's Gemini AI. To do that, what you type is sent to Google, which may use it to improve its products and may have people read it.",
      'Phone numbers and email addresses are removed first, and the form in the chat is never sent to the AI. Please leave out anything else you want to keep private.',
      'The chat stays in your browser until you close the tab.',
    ],
  },
  {
    title: 'Analytics and ads',
    text: [
      'This site may use Google Analytics and Meta Pixel. They can use cookies to count visits and measure our ads.',
      'We never send your WhatsApp number, or what you write in the chat, to either of them.',
    ],
  },
]

export default function PrivacyContent() {
  return (
    <section id="top">
      <Container className="flex flex-col gap-10 pt-12 pb-14 md:gap-16 md:pt-24 md:pb-[120px]">
        <div className="flex flex-col gap-[22px] md:gap-8">
          <Eyebrow>Privacy</Eyebrow>
          <h1 className="max-w-[1100px] text-[52px] leading-none font-light tracking-[-0.045em] md:text-[clamp(52px,8.4vw,124px)] md:leading-[0.98]">
            Your details, <span className="text-accent">kept simple.</span>
          </h1>
        </div>
        <div className="border-t border-line-strong">
          {topics.map(({ title, text }) => (
            <Topic key={title} title={title}>
              {text.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </Topic>
          ))}
          <Topic title="Ask us to delete it">
            <p>
              Message us on WhatsApp at{' '}
              <a
                href={WHATSAPP_URL}
                onClick={() => trackWhatsAppClick('privacy')}
                className="font-medium whitespace-nowrap text-ink underline underline-offset-2 hover:text-accent"
              >
                {WHATSAPP_DISPLAY}
              </a>{' '}
              and ask us to delete your details. Use the same number you gave us, so we can find
              them.
            </p>
          </Topic>
        </div>
      </Container>
    </section>
  )
}

function Topic({ title, children }) {
  return (
    <div className="grid gap-3 border-b border-line-strong py-6 md:grid-cols-2 md:gap-12 md:py-9">
      <h2 className="text-[21px] font-medium tracking-[-0.02em] md:text-[26px]">{title}</h2>
      <div className="flex flex-col gap-3 text-[15px] leading-[1.55] text-body md:text-[16px] md:leading-[1.6]">
        {children}
      </div>
    </div>
  )
}
