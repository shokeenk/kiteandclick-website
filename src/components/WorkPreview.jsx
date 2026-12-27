import { screenshot } from '../screenshots.js'
import Container from './ui/Container.jsx'
import Reveal from './ui/Reveal.jsx'

export const previews = [
  { name: 'MBA Safar', kind: 'Course platform', image: screenshot('mba'), card: 'bg-navy', tag: 'text-navy-soft' },
  { name: 'Global FUT Services', kind: 'Online store', image: screenshot('gfs'), card: 'bg-charcoal', tag: 'text-ondark-soft' },
]

// The width each screenshot is shown at, so the browser can pick a file.
const sizes = '(min-width: 1344px) 574px, (min-width: 768px) calc(50vw - 98px), calc(100vw - 76px)'

export default function WorkPreview() {
  return (
    <section aria-label="Recent work preview">
      <Reveal>
        <Container className="grid gap-3.5 pb-16 md:grid-cols-[repeat(auto-fit,minmax(320px,1fr))] md:gap-5 md:pb-[120px]">
          {previews.map((preview, index) => (
            <PreviewCard key={preview.name} {...preview} lazy={index > 0} />
          ))}
        </Container>
      </Reveal>
    </section>
  )
}

export function PreviewCard({ name, kind, image, card, tag, lazy = false }) {
  return (
    <figure
      className={`flex flex-col gap-3.5 overflow-hidden rounded-[22px] px-[18px] pt-[18px] md:gap-[22px] md:rounded-[28px] md:px-7 md:pt-7 ${card}`}
    >
      <figcaption className="flex items-center justify-between text-[13px] font-medium text-white md:text-[14px]">
        <span>{name}</span>
        <span className={tag}>{kind}</span>
      </figcaption>
      <img
        {...image}
        sizes={sizes}
        alt={`${name} homepage`}
        loading={lazy ? 'lazy' : undefined}
        className="aspect-16/10 w-full rounded-t-[10px] object-cover object-top md:rounded-t-[14px] md:shadow-[0_-10px_40px_rgba(0,0,0,0.35)]"
      />
    </figure>
  )
}
