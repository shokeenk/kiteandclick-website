import ArrowIcon from './ui/ArrowIcon.jsx'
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

// Layout only for now: the number is not sent anywhere yet.
function DemoForm() {
  return (
    <form
      id="demo"
      onSubmit={(event) => event.preventDefault()}
      className="flex scroll-mt-[30vh] flex-col gap-2.5 md:flex-[0_1_552px] md:flex-row md:items-center md:gap-2 md:rounded-full md:border md:border-line md:bg-white md:py-1.5 md:pr-1.5 md:pl-6 md:has-[input:focus-visible]:border-accent"
    >
      <label className="flex min-w-0 flex-col gap-1 text-[11px] font-semibold tracking-[0.08em] text-muted-light uppercase max-md:rounded-[20px] max-md:border max-md:border-line max-md:bg-white max-md:px-5 max-md:py-3 max-md:has-[input:focus-visible]:border-accent md:flex-auto md:gap-0.5">
        Your WhatsApp number
        <input
          type="tel"
          name="whatsapp"
          autoComplete="tel"
          placeholder="98xxx xxxxx"
          className="min-w-0 text-[17px] font-medium tracking-normal text-ink normal-case outline-none placeholder:text-[#757575]"
        />
      </label>
      <button
        type="button"
        className="flex shrink-0 cursor-pointer items-center justify-between gap-3 rounded-full bg-ink py-[15px] pr-4 pl-6 text-[16px] font-semibold text-white md:py-4 md:pr-[18px]"
      >
        Get my free demo
        <span className="inline-flex size-[30px] items-center justify-center rounded-full bg-white text-ink">
          <ArrowIcon />
        </span>
      </button>
      <p className="mt-0.5 text-center text-[13px] text-muted md:hidden">
        Free. No payment to see your demo.
      </p>
    </form>
  )
}
