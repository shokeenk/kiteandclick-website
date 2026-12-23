import DemoForm from './DemoForm.jsx'
import Container from './ui/Container.jsx'
import Eyebrow from './ui/Eyebrow.jsx'

export default function Hero() {
  return (
    <section id="top">
      <Container className="flex flex-col gap-[22px] pt-12 pb-9 md:gap-8 md:pt-24 md:pb-14">
        <Eyebrow>Web design · WhatsApp automation · SEO</Eyebrow>
        <h1 className="max-w-[1100px] text-[52px] leading-none font-light tracking-[-0.045em] md:text-[clamp(52px,8.4vw,124px)] md:leading-[0.98]">
          We build websites. <span className="text-accent">You get customers.</span>
        </h1>
        <div className="flex flex-col gap-[22px] md:flex-row md:flex-wrap md:items-end md:justify-between md:gap-8">
          <p className="max-w-[560px] text-[16px] leading-[1.6] text-lead md:text-[19px]">
            Fast, good-looking websites for clinics, academies, shops and coaches, with WhatsApp and
            Google built in. See a working demo of yours before you pay a rupee.
          </p>
          <DemoForm />
        </div>
      </Container>
    </section>
  )
}
