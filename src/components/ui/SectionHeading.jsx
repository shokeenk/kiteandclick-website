import Eyebrow from './Eyebrow.jsx'

export default function SectionHeading({ eyebrow, children }) {
  return (
    <div className="flex flex-col gap-3 md:gap-4">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="text-[38px] leading-[1.02] font-normal tracking-[-0.04em] md:text-[clamp(40px,5vw,68px)] md:leading-none">
        {children}
      </h2>
    </div>
  )
}
