import { useEffect, useState } from 'react'
import ArrowIcon from './ui/ArrowIcon.jsx'
import Container from './ui/Container.jsx'
import LogoMark from './ui/LogoMark.jsx'

// `current` is the page being shown, such as "home" or "services".
// Pages with their own demo form set `hasDemoForm`, so the button stays there.
export default function Header({ current, hasDemoForm = false }) {
  // Homepage sections are plain #links there, and /#links from other pages.
  const home = current === 'home' ? '' : '/'
  const demo = hasDemoForm ? '#demo' : `${home}#demo`
  const links = [
    { href: `${home}#work`, label: 'Work' },
    { href: '/services', label: 'Services', isCurrent: current === 'services' },
    { href: `${home}#process`, label: 'Process' },
    { href: `${home}#faq`, label: 'FAQ' },
  ]
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-canvas md:bg-canvas/93">
      <Container className="flex items-center justify-between gap-3 py-3.5 md:gap-4 md:py-[18px]">
        <a
          href={home || '#top'}
          className="flex items-center gap-2 font-heading text-[20px] font-medium tracking-[-0.03em] md:gap-2.5 md:text-[24px]"
        >
          <LogoMark className="h-[27px] w-[25px] md:h-[34px] md:w-8" />
          kite &amp; click
        </a>

        <nav aria-label="Main" className="flex items-center gap-7 text-[15px] font-medium max-md:hidden">
          {links.map(({ href, label, isCurrent }) => (
            <a
              key={href}
              href={href}
              aria-current={isCurrent ? 'page' : undefined}
              className="aria-[current=page]:text-accent"
            >
              {label}
            </a>
          ))}
          <a
            href={demo}
            className="inline-flex items-center gap-2.5 rounded-full bg-ink px-[22px] py-[13px] text-white hover:text-white"
          >
            Get a free demo
            <ArrowIcon strokeWidth={2.2} />
          </a>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href={demo}
            onClick={() => setOpen(false)}
            className="rounded-full bg-ink px-4 py-[11px] text-[14px] font-semibold text-white hover:text-white"
          >
            Free demo
          </a>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-line-strong"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 8h16M4 16h16'} />
            </svg>
          </button>
        </div>
      </Container>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="absolute inset-x-0 top-full border-y border-line bg-canvas px-5 py-2 md:hidden"
      >
        {links.map(({ href, label, isCurrent }) => (
          <a
            key={href}
            href={href}
            aria-current={isCurrent ? 'page' : undefined}
            onClick={() => setOpen(false)}
            className="block border-b border-line py-4 font-heading text-[21px] font-medium tracking-[-0.02em] last:border-b-0 aria-[current=page]:text-accent"
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  )
}
