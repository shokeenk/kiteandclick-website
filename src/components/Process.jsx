import Container from './ui/Container.jsx'
import Copy from './ui/Copy.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

const homeSteps = [
  {
    title: 'Tell us about your business',
    phone: 'A 10-minute WhatsApp chat.',
    desktop: 'A 10-minute WhatsApp chat about what you sell and who you sell to.',
  },
  {
    title: 'Get a free working demo',
    phone: 'A live link to your homepage, on your phone.',
    desktop: 'We build your homepage and send you a live link to open on your phone.',
  },
  {
    title: 'Like it? We launch it',
    phone: 'Only then do we talk price.',
    desktop: 'Only then do we talk price. We finish the site, connect your domain and go live.',
  },
]

export default function Process({ heading = 'See it first. Pay after.', steps = homeSteps }) {
  return (
    <section id="process" className="border-y border-line bg-white">
      <Reveal>
        <Container className="flex flex-col gap-7 py-14 md:gap-14 md:py-28">
          <SectionHeading eyebrow="How it works">{heading}</SectionHeading>
          <ol className="grid gap-3 md:grid-cols-[repeat(auto-fit,minmax(280px,1fr))] md:gap-6">
            {steps.map(({ title, text, phone, desktop }, index) => (
              <li
                key={title}
                className="flex items-start gap-[18px] rounded-[20px] bg-canvas p-[22px] md:flex-col md:items-stretch md:gap-12 md:rounded-[24px] md:p-8"
              >
                <span className="font-heading text-[40px] leading-none font-light tracking-[-0.04em] text-accent md:text-[64px]">
                  0{index + 1}
                </span>
                <div className="flex flex-col gap-1.5 md:gap-2.5">
                  <h3 className="text-[20px] font-medium tracking-[-0.02em] md:text-[24px]">{title}</h3>
                  <p className="text-[15px] leading-[1.55] text-body md:text-[16px] md:leading-[1.6]">
                    {text ?? <Copy phone={phone} desktop={desktop} />}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Reveal>
    </section>
  )
}
