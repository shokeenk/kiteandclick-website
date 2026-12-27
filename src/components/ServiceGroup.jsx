import { quoteUrl } from '../config.js'
import { trackQuoteClick } from '../lib/analytics.js'
import ArrowIcon from './ui/ArrowIcon.jsx'
import Container from './ui/Container.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

export default function ServiceGroup({ title, quoteFor, services, white }) {
  return (
    <section className={white ? 'border-y border-line bg-white' : undefined}>
      <Reveal>
        <Container className="grid gap-7 py-14 md:grid-cols-[repeat(auto-fit,minmax(340px,1fr))] md:gap-12 md:py-28">
          <div className="flex flex-col items-start gap-4 md:gap-6">
            <SectionHeading>{title}</SectionHeading>
            <a
              href={quoteUrl(quoteFor)}
              onClick={() => trackQuoteClick(title)}
              className="inline-flex items-center gap-2 py-1.5 text-[15px] font-semibold underline decoration-line-strong decoration-1 underline-offset-[6px]"
            >
              Get a quote
              <span className="sr-only"> for {quoteFor}</span>
              <ArrowIcon strokeWidth={2.2} />
            </a>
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
