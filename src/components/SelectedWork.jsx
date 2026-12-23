import { screenshot } from '../screenshots.js'
import ArrowIcon from './ui/ArrowIcon.jsx'
import Container from './ui/Container.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

const cases = [
  {
    name: 'MBA Safar',
    meta: 'Education · mbasafar.com',
    text: 'A full course platform for an MBA coaching brand, with online payments and student dashboards.',
    href: 'https://mbasafar.com',
    image: screenshot('mba'),
  },
  {
    name: 'Global FUT Services',
    meta: 'E-commerce · globalfutservices.com',
    text: 'An online store for a gaming creator, taking UPI, PayPal and crypto, with a live order dashboard.',
    href: 'https://globalfutservices.com',
    image: screenshot('gfs'),
  },
  {
    name: 'Static Football Academy',
    meta: 'Sports · staticfootballacademy.in',
    text: 'Free-trial booking and a management system across 3 grounds. Scores 100 on Google Lighthouse.',
    href: 'https://www.staticfootballacademy.in',
    image: screenshot('sfa'),
  },
]

// The width each screenshot is shown at, so the browser can pick a file.
const sizes =
  '(min-width: 1344px) 367px, (min-width: 1132px) calc(33.3vw - 81px), (min-width: 768px) calc(50vw - 88px), calc(100vw - 68px)'

export default function SelectedWork() {
  return (
    <section id="work" className="border-y border-line bg-white">
      <Reveal>
        <Container className="flex flex-col gap-8 py-14 md:gap-14 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Selected work">Live sites, real businesses</SectionHeading>
            <p className="max-w-[420px] text-[17px] leading-[1.6] text-body max-md:hidden">
              Each one built end to end: design, code, payments, admin panel and launch.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-[repeat(auto-fit,minmax(340px,1fr))] md:gap-6">
            {cases.map((item) => (
              <CaseCard key={item.name} {...item} />
            ))}
          </div>
        </Container>
      </Reveal>
    </section>
  )
}

function CaseCard({ name, meta, text, href, image }) {
  return (
    <article className="group relative flex flex-col gap-3.5 md:gap-[22px]">
      <div className="rounded-[20px] bg-canvas p-3.5 md:rounded-[24px] md:p-[22px]">
        <img
          {...image}
          sizes={sizes}
          alt={`${name} website`}
          loading="lazy"
          className="aspect-16/10 w-full rounded-[10px] object-cover object-top shadow-[0_12px_28px_rgba(17,17,16,0.16)] md:rounded-[12px] md:shadow-[0_18px_40px_rgba(17,17,16,0.16)]"
        />
      </div>
      <div className="flex items-start justify-between gap-3 md:gap-4">
        <div className="flex flex-col gap-1.5 md:gap-2">
          <p className="text-[11px] font-semibold tracking-[0.1em] text-muted-light uppercase md:text-[12px]">
            {meta}
          </p>
          <h3 className="text-[24px] font-medium tracking-[-0.02em] md:text-[28px]">{name}</h3>
          <p className="text-[15px] leading-[1.55] text-body md:text-[16px]">{text}</p>
        </div>
        {/* The ::after layer makes the whole card clickable. */}
        <a
          href={href}
          target="_blank"
          rel="noopener"
          aria-label={`Open ${name} (new tab)`}
          className="inline-flex size-[46px] shrink-0 max-md:[&>svg]:size-[15px] items-center justify-center rounded-full border border-line-strong group-hover:text-accent after:absolute after:inset-0 md:size-[54px]"
        >
          <ArrowIcon size={16} strokeWidth={2} />
        </a>
      </div>
    </article>
  )
}
