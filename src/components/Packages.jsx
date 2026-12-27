import { trackQuoteClick } from '../lib/analytics.js'
import { packages } from '../servicesData.js'
import ArrowIcon from './ui/ArrowIcon.jsx'
import Container from './ui/Container.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

export default function Packages() {
  return (
    <section id="packages">
      <Reveal>
        <Container className="flex flex-col gap-7 py-14 md:gap-14 md:py-[120px]">
          <SectionHeading>Packages</SectionHeading>
          <div className="flex flex-col gap-5 md:gap-8">
            <div className="grid gap-3 md:gap-6 lg:grid-cols-3">
              {packages.map((item) => (
                <PackageCard key={item.name} {...item} />
              ))}
            </div>
            <p className="text-[16px] leading-[1.6] text-body md:text-[17px]">
              Every project starts with a free demo and a fixed quote before you pay.
            </p>
          </div>
        </Container>
      </Reveal>
    </section>
  )
}

function PackageCard({ name, items, popular = false }) {
  return (
    <article
      className={`flex flex-col gap-7 rounded-[24px] border p-7 md:gap-10 md:rounded-[28px] md:p-10 lg:p-8 xl:p-10 ${
        popular ? 'border-ink bg-ink text-white' : 'border-line bg-white'
      }`}
    >
      <div className="flex min-h-8 flex-wrap items-center justify-between gap-3">
        <h3 className="text-[32px] leading-none font-normal tracking-[-0.035em] md:text-[40px]">
          {name}
        </h3>
        {popular && (
          <span className="rounded-full bg-accent px-3.5 py-2 text-[13px] font-semibold text-white">
            Most popular
          </span>
        )}
      </div>
      <ul className="flex flex-col gap-3.5">
        {items.map((item) => (
          <li
            key={item}
            className={`flex gap-3 text-[16px] leading-[1.5] md:text-[17px] ${popular ? 'text-ondark' : 'text-body'}`}
          >
            <CheckIcon className={`mt-[5px] shrink-0 ${popular ? 'text-white' : 'text-accent'}`} />
            {item}
          </li>
        ))}
      </ul>
      <a
        href="/#demo"
        onClick={() => trackQuoteClick(`${name} package`)}
        className={`mt-auto flex items-center justify-between gap-3 rounded-full py-[15px] pr-4 pl-6 text-[16px] font-semibold ${
          popular
            ? 'bg-white text-ink hover:text-ink focus-visible:outline-white'
            : 'bg-ink text-white hover:text-white'
        }`}
      >
        <span>
          Get a quote<span className="sr-only"> for the {name} package</span>
        </span>
        <span
          className={`inline-flex size-[30px] items-center justify-center rounded-full ${
            popular ? 'bg-accent text-white' : 'bg-white text-ink'
          }`}
        >
          <ArrowIcon />
        </span>
      </a>
    </article>
  )
}

function CheckIcon({ className }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}
