import DemoForm from './DemoForm.jsx'
import Container from './ui/Container.jsx'
import Eyebrow from './ui/Eyebrow.jsx'

export default function Hero({ eyebrow, title, highlight, text }) {
  return (
    <section id="top">
      <Container className="flex flex-col gap-[22px] pt-12 pb-9 md:gap-8 md:pt-24 md:pb-14">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="max-w-[1100px] text-[52px] leading-none font-light tracking-[-0.045em] md:text-[clamp(52px,8.4vw,124px)] md:leading-[0.98]">
          {title} <span className="text-accent">{highlight}</span>
        </h1>
        <div className="flex flex-col gap-[22px] md:flex-row md:flex-wrap md:items-end md:justify-between md:gap-8">
          <p className="max-w-[560px] text-[16px] leading-[1.6] text-lead md:text-[19px]">
            {text}
          </p>
          <DemoForm />
        </div>
      </Container>
    </section>
  )
}
