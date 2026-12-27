import ArrowIcon from './ui/ArrowIcon.jsx'
import Container from './ui/Container.jsx'
import Copy from './ui/Copy.jsx'
import Eyebrow from './ui/Eyebrow.jsx'
import LogoMark from './ui/LogoMark.jsx'
import Reveal from './ui/Reveal.jsx'

const services = [
  {
    title: 'Websites and online stores',
    phone: 'Fast, mobile-first and easy to update.',
    desktop:
      'Fast, mobile-first and easy to update. Built to load in a blink and look sharp on every phone.',
  },
  {
    title: 'WhatsApp automation',
    phone: 'Enquiries, bookings and reminders on WhatsApp, with instant replies.',
    desktop:
      'Enquiries, bookings and reminders that reach you on WhatsApp, with instant replies while you work.',
  },
  {
    title: 'Google and local SEO',
    phone: 'Show up when people nearby search on Google Search and Maps.',
    desktop: 'Show up when people nearby search for what you sell, on Google Search and Maps.',
  },
  {
    title: 'Booking systems and dashboards',
    phone: 'Bookings, payments and numbers in one admin panel.',
    desktop: 'Take bookings and payments, manage orders and see your numbers in one admin panel.',
  },
]

export default function Services() {
  return (
    <section id="services">
      <Reveal>
        <Container className="grid gap-5 py-14 md:grid-cols-[repeat(auto-fit,minmax(360px,1fr))] md:gap-6 md:py-[120px]">
          <div className="flex flex-col justify-between gap-7 rounded-[24px] bg-ink p-7 text-white md:min-h-[600px] md:gap-10 md:rounded-[28px] md:p-10">
            <DemoBadge />
            <div className="flex flex-col gap-2.5 md:gap-3.5">
              <Eyebrow className="text-ondark-muted">What we do</Eyebrow>
              <h2 className="text-[32px] leading-[1.06] font-normal tracking-[-0.035em] md:text-[clamp(36px,3.6vw,48px)] md:leading-[1.04]">
                One team for your whole online presence
              </h2>
              <p className="text-[17px] leading-[1.6] text-ondark max-md:hidden">
                From the first sketch to the day customers start messaging you, it is all handled
                here.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-6 md:gap-8">
            <ol className="flex w-full flex-col border-t border-line-strong">
              {services.map(({ title, phone, desktop }, index) => (
                <li key={title} className="flex gap-4 border-b border-line-strong py-5 md:gap-6 md:py-7">
                  <span className="min-w-[22px] pt-1 font-heading text-[14px] text-muted-light md:min-w-7 md:pt-1.5 md:text-[15px]">
                    0{index + 1}
                  </span>
                  <div className="flex flex-col gap-1.5 md:gap-2">
                    <h3 className="text-[21px] font-medium tracking-[-0.02em] md:text-[26px]">{title}</h3>
                    <p className="text-[15px] leading-[1.55] text-body md:text-[16px] md:leading-[1.6]">
                      <Copy phone={phone} desktop={desktop} />
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <a
              href="/services"
              className="inline-flex items-center gap-2.5 rounded-full bg-ink px-[22px] py-[13px] text-[15px] font-medium text-white hover:text-white"
            >
              See all services
              <ArrowIcon strokeWidth={2.2} />
            </a>
          </div>
        </Container>
      </Reveal>
    </section>
  )
}

function DemoBadge() {
  return (
    <div className="relative size-[200px] self-center md:size-60">
      <svg className="badge-spin absolute inset-0 size-full" viewBox="0 0 240 240" aria-hidden="true">
        <defs>
          <path id="badge-circle" d="M120,120 m-92,0 a92,92 0 1,1 184,0 a92,92 0 1,1 -184,0" />
        </defs>
        <text className="fill-white font-heading font-medium" fontSize="13">
          <textPath href="#badge-circle" textLength="574" lengthAdjust="spacing">
            FREE DEMO • BEFORE YOU PAY • FREE DEMO • BEFORE YOU PAY •
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-[58px] flex items-center justify-center rounded-full bg-white md:inset-[70px]">
        <LogoMark lazy className="h-[52px] w-[49px] md:h-[63px] md:w-[59px]" />
      </div>
    </div>
  )
}
