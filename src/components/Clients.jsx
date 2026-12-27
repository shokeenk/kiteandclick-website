import { clients } from '../clientsData.js'
import Container from './ui/Container.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

export default function Clients() {
  return (
    <section id="clients">
      <Reveal>
        <Container className="flex flex-col gap-7 pt-14 md:gap-14 md:pt-28">
          <SectionHeading>What clients say</SectionHeading>
          <div className="grid gap-3 md:gap-6 lg:grid-cols-3">
            {clients.map((client) => (
              <ClientCard key={client.name} {...client} />
            ))}
          </div>
        </Container>
      </Reveal>
    </section>
  )
}

export function ClientCard({ quote, role, name, kind, href }) {
  return (
    <figure className="flex flex-col justify-between gap-7 rounded-[24px] border border-line bg-white p-7 md:gap-10 md:rounded-[28px] md:p-8">
      <blockquote className="font-heading text-[20px] leading-[1.4] tracking-[-0.01em] md:text-[22px]">
        <p>{`“${quote}”`}</p>
      </blockquote>
      <figcaption className="flex flex-col gap-1 text-[14px] text-muted">
        <span className="text-[16px] font-medium text-ink">
          {role && `${role}, `}
          <a
            href={href}
            target="_blank"
            rel="noopener"
            className="underline decoration-line-strong decoration-1 underline-offset-[5px]"
          >
            {name}
            <span className="sr-only"> (new tab)</span>
          </a>
        </span>
        {kind}
      </figcaption>
    </figure>
  )
}
