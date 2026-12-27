import { industryLinks } from '../industryLinks.js'
import ArrowIcon from './ui/ArrowIcon.jsx'
import Container from './ui/Container.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

export default function Industries() {
  return (
    <section id="industries">
      <Reveal>
        <Container className="flex flex-col gap-7 pb-14 md:gap-14 md:pb-[120px]">
          <SectionHeading>Made for your kind of business</SectionHeading>
          <div className="grid gap-3 md:grid-cols-2 md:gap-6">
            {industryLinks.map(({ href, title, text }) => (
              <a
                key={href}
                href={href}
                className="flex items-center justify-between gap-4 rounded-[24px] border border-line bg-white p-7 md:rounded-[28px] md:p-10"
              >
                <span className="flex flex-col gap-1.5 md:gap-2">
                  <span className="font-heading text-[24px] font-medium tracking-[-0.02em] md:text-[28px]">
                    {title}
                  </span>
                  <span className="text-[15px] leading-[1.55] text-body md:text-[16px]">{text}</span>
                </span>
                <span className="inline-flex size-[46px] shrink-0 items-center justify-center rounded-full border border-line-strong md:size-[54px]">
                  <ArrowIcon size={16} strokeWidth={2} />
                </span>
              </a>
            ))}
          </div>
        </Container>
      </Reveal>
    </section>
  )
}
