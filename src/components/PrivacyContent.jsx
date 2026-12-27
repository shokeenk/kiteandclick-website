import { WHATSAPP_DISPLAY, WHATSAPP_URL } from '../config.js'
import { trackWhatsAppClick } from '../lib/analytics.js'
import Container from './ui/Container.jsx'
import Eyebrow from './ui/Eyebrow.jsx'

const topics = [
  {
    title: 'What we collect',
    text: [
      'Your WhatsApp number, when you ask for a free demo.',
      'The page you were on, and the link, website or campaign that brought you to us.',
      'Analytics about visits, such as the pages people view and the type of device they use.',
    ],
  },
  {
    title: 'Why we collect it',
    text: [
      'We only use your number to contact you about your demo.',
      'The rest shows us which pages and campaigns are useful, so we can improve them.',
    ],
  },
  {
    title: 'Where it is kept',
    text: [
      'We keep demo requests in Google Sheets, and we may get an email alert for each one.',
      "The form also opens WhatsApp. Messages you send there are covered by WhatsApp's own privacy policy.",
    ],
  },
  {
    title: 'Analytics and ads',
    text: [
      'This site may use Google Analytics and Meta Pixel. They can use cookies to count visits and measure our ads.',
      'We never send your WhatsApp number to either of them.',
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
