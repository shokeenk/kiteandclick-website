import Container from './ui/Container.jsx'
import Eyebrow from './ui/Eyebrow.jsx'

export default function ServicesHero() {
  return (
    <section id="top">
      <Container className="flex flex-col gap-[22px] pt-12 pb-14 md:gap-8 md:pt-24 md:pb-28">
        <Eyebrow>Services</Eyebrow>
        <h1 className="max-w-[1100px] text-[52px] leading-none font-light tracking-[-0.045em] md:text-[clamp(52px,8.4vw,124px)] md:leading-[0.98]">
          Everything your business <span className="text-accent">needs online.</span>
        </h1>
        <p className="max-w-[620px] text-[16px] leading-[1.6] text-lead md:text-[19px]">
          Websites, WhatsApp automation, Google and booking systems, built for small businesses. See
          a free demo before you pay.
        </p>
      </Container>
    </section>
  )
}
