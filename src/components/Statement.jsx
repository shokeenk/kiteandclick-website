import Container from './ui/Container.jsx'
import Copy from './ui/Copy.jsx'
import Eyebrow from './ui/Eyebrow.jsx'
import Reveal from './ui/Reveal.jsx'

export default function Statement() {
  return (
    <section aria-label="About Kite and Click">
      <Reveal>
        <Container className="flex flex-col gap-[18px] pb-16 md:gap-7 md:pb-[120px]">
          <Eyebrow>Websites for small businesses</Eyebrow>
          <p className="max-w-[1120px] font-heading text-[30px] leading-[1.15] font-light tracking-[-0.03em] md:text-[clamp(32px,4.2vw,58px)] md:leading-[1.12]">
            Your website should work as hard as you do. We design fast, mobile-first sites that turn
            visitors into <span className="text-accent">calls, bookings and orders</span>
            <Copy phone="." desktop=", then hand you a site you can actually run." />
          </p>
        </Container>
      </Reveal>
    </section>
  )
}
