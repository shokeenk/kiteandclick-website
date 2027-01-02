import { quoteUrl } from '../config.js'
import { trackQuoteClick } from '../lib/analytics.js'
import ArrowIcon from './ui/ArrowIcon.jsx'
import Container from './ui/Container.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

const linkStyle =
  'inline-flex items-center gap-2 py-1.5 text-[15px] font-semibold underline decoration-line-strong decoration-1 underline-offset-[6px]'

// Links to the service's own page with `more`. `action` replaces the quote link.
export default function ServiceGroup({ id, title, quoteFor, services, white, more, action }) {
  return (
    <section id={id} className={white ? 'border-y border-line bg-white' : undefined}>
      <Reveal>
        <Container className="grid gap-7 py-14 md:grid-cols-[repeat(auto-fit,minmax(340px,1fr))] md:gap-12 md:py-28">
          <div className="flex flex-col items-start gap-4 md:gap-6">
            <SectionHeading>{title}</SectionHeading>
            {action ?? (
              <div className="flex flex-wrap gap-x-7 gap-y-1">
                {more && (
                  <a href={more} className={linkStyle}>
                    How it works
                    <span className="sr-only">: {title}</span>
                    <ArrowIcon strokeWidth={2.2} />
                  </a>
                )}
                <a
                  href={quoteUrl(quoteFor)}
                  onClick={() => trackQuoteClick(title)}
                  className={linkStyle}
                >
                  Get a quote
                  <span className="sr-only"> for {quoteFor}</span>
                  <ArrowIcon strokeWidth={2.2} />
                </a>
              </div>
            )}
          </div>
          <ul className="flex flex-col border-t border-line-strong">
            {services.map(({ name, text }) => (
              <li
                key={name}
                className="flex flex-col gap-1.5 border-b border-line-strong py-5 md:gap-2 md:py-7"
              >
                <h3 className="text-[21px] font-medium tracking-[-0.02em] md:text-[26px]">{name}</h3>
                <p className="text-[15px] leading-[1.55] text-body md:text-[16px] md:leading-[1.6]">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </Reveal>
    </section>
  )
}
