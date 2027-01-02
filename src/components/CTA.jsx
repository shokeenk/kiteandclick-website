import { WHATSAPP_DISPLAY, WHATSAPP_URL } from '../config.js'
import { trackWhatsAppClick } from '../lib/analytics.js'
import ArrowIcon from './ui/ArrowIcon.jsx'
import ChatButton from './ui/ChatButton.jsx'
import Container from './ui/Container.jsx'
import Reveal from './ui/Reveal.jsx'

// With `chat` ({ topic, label }) the button opens the chatbot, not WhatsApp.
export default function CTA({ title = 'See your website before you pay.', chat }) {
  return (
    <section aria-label={chat?.label ?? 'Get a free demo'}>
      <Reveal>
        <Container className="pb-12 md:pb-24">
          <div className="flex flex-col gap-6 rounded-[24px] bg-ink px-6 py-8 text-white md:flex-row md:flex-wrap md:items-end md:justify-between md:gap-10 md:rounded-[32px] md:p-[clamp(40px,6vw,88px)]">
            <h2 className="max-w-[760px] text-[42px] leading-[1.02] font-light tracking-[-0.045em] md:text-[clamp(44px,6.4vw,92px)] md:leading-none">
              {title}
            </h2>
            <div className="flex flex-col gap-6 md:items-start md:gap-3.5">
              {chat ? (
                <ChatButton topic={chat.topic} light>
                  {chat.label}
                </ChatButton>
              ) : (
                <a
                  href={WHATSAPP_URL}
                  onClick={() => trackWhatsAppClick('closing_block')}
                  className="flex items-center justify-between gap-3 rounded-full bg-white py-[15px] pr-4 pl-6 text-[16px] font-semibold text-ink hover:text-ink focus-visible:outline-white md:gap-3.5 md:py-[18px] md:pr-5 md:pl-7 md:text-[17px]"
                >
                  Chat on WhatsApp
                  <span className="inline-flex size-[30px] items-center justify-center rounded-full bg-accent text-white md:size-8">
                    <ArrowIcon />
                  </span>
                </a>
              )}
              <p className="text-[14px] text-ondark-soft md:text-[15px]">
                {`${WHATSAPP_DISPLAY} · Reply within a few hours`}
              </p>
            </div>
          </div>
        </Container>
      </Reveal>
    </section>
  )
}
