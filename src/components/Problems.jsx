import Container from './ui/Container.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

export default function Problems({ heading, items }) {
  return (
    <section id="problems" className="border-y border-line bg-white">
      <Reveal>
        <Container className="flex flex-col gap-7 py-14 md:gap-14 md:py-28">
          <SectionHeading eyebrow="The problem">{heading}</SectionHeading>
          <ul className="grid gap-3 md:grid-cols-2 md:gap-6">
            {items.map(({ title, text }) => (
              <li
                key={title}
                className="flex flex-col gap-1.5 rounded-[20px] bg-canvas p-[22px] md:gap-2.5 md:rounded-[24px] md:p-8"
              >
                <h3 className="text-[20px] font-medium tracking-[-0.02em] md:text-[24px]">{title}</h3>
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
