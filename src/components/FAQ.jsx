import Container from './ui/Container.jsx'
import Copy from './ui/Copy.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

const homeQuestions = [
  {
    question: 'Is the demo really free?',
    phone: "Yes. You see a working homepage first. If you don't like it, you owe nothing.",
    desktop: "Yes. You see a working homepage first. If you don't like it, you owe nothing.",
  },
  {
    question: 'How long does a website take?',
    phone: 'The demo comes first. A full site usually goes live within a week.',
    desktop:
      'The demo comes first. A full site usually goes live within a week, depending on pages and features.',
  },
  {
    question: 'Can I update the site myself?',
    phone: 'Yes, from a simple admin panel, or just send us a WhatsApp.',
    desktop:
      'Yes. Prices, photos and offers can be changed from a simple admin panel, or just send us a WhatsApp.',
  },
  {
    question: 'Can we work together remotely?',
    phone: 'Yes, across India and abroad, over WhatsApp and video calls.',
    desktop:
      'Yes. Everything happens on WhatsApp and video calls, so we work with businesses across India and abroad.',
  },
]

export default function FAQ({ heading = 'Questions people ask', questions = homeQuestions }) {
  return (
    <section id="faq">
      <Reveal>
        <Container className="grid gap-6 py-14 md:grid-cols-[repeat(auto-fit,minmax(340px,1fr))] md:gap-12 md:py-[120px]">
          <SectionHeading eyebrow="FAQ">{heading}</SectionHeading>
          <div className="flex flex-col border-t border-line-strong">
            {questions.map(({ question, answer, phone, desktop }) => (
              <details key={question} className="group border-b border-line-strong py-[18px] md:py-6">
                <summary className="flex items-center justify-between gap-3 font-heading text-[18px] font-medium md:gap-4 md:text-[22px] md:tracking-[-0.01em]">
                  {question}
                  <span
                    aria-hidden="true"
                    className="text-[22px] font-light group-open:rotate-45 motion-safe:transition-transform md:text-[26px]"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-2.5 text-[15px] leading-[1.55] text-body md:mt-3.5 md:text-[16px] md:leading-[1.6]">
                  {answer ?? <Copy phone={phone} desktop={desktop} />}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </Reveal>
    </section>
  )
}
