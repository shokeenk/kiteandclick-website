import { useEffect, useRef, useState } from 'react'
import { mainServices } from '../servicesData.js'
import ArrowIcon from './ui/ArrowIcon.jsx'
import Container from './ui/Container.jsx'
import LogoMark from './ui/LogoMark.jsx'

const servicePages = [
  { href: '/services', label: 'All services' },
  ...mainServices.filter(({ hasPage }) => hasPage).map(({ href, title }) => ({ href, label: title })),
]

// `current` is the page being shown: "home", "services", or a service page's
// address such as "/seo".
// Pages with their own demo form set `hasDemoForm`, so the button stays there.
export default function Header({ current, hasDemoForm = false }) {
  // Homepage sections are plain #links there, and /#links from other pages.
  const home = current === 'home' ? '' : '/'
  const demo = hasDemoForm ? '#demo' : `${home}#demo`
  const links = [
    { href: `${home}#work`, label: 'Work' },
    { label: 'Services', pages: servicePages },
    { href: `${home}#process`, label: 'Process' },
    { href: `${home}#faq`, label: 'FAQ' },
  ]
  const currentHref = current === 'services' ? '/services' : current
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
          {links.map(({ href, label, pages }) =>
            pages ? (
              <ServicesMenu key={label} label={label} pages={pages} currentHref={currentHref} />
            ) : (
              <a key={label} href={href}>
                {label}
              </a>
            ),
          )}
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
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-74px)] divide-y divide-line overflow-y-auto border-y border-line bg-canvas px-5 py-2 md:hidden"
      >
        {links.map(({ href, label, pages }) =>
          pages ? (
            <div key={label} className="py-4">
              <p className="font-heading text-[21px] font-medium tracking-[-0.02em]">{label}</p>
              <ul className="mt-2">
                {pages.map((page) => (
                  <li key={page.href}>
                    <a
                      href={page.href}
                      aria-current={page.href === currentHref ? 'page' : undefined}
                      onClick={() => setOpen(false)}
                      className="block py-2.5 text-[16px] text-lead aria-[current=page]:text-accent"
                    >
                      {page.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <a
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="block py-4 font-heading text-[21px] font-medium tracking-[-0.02em]"
            >
              {label}
            </a>
          ),
        )}
      </nav>
    </header>
  )
}

function ServicesMenu({ label, pages, currentHref }) {
  const ref = useRef(null)
  const buttonRef = useRef(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const closeOutside = (event) => !ref.current.contains(event.target) && setOpen(false)
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      buttonRef.current.focus()
    }
    window.addEventListener('pointerdown', closeOutside)
    window.addEventListener('focusin', closeOutside)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('pointerdown', closeOutside)
      window.removeEventListener('focusin', closeOutside)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const isCurrent = pages.some(({ href }) => href === currentHref)
  return (
    <div ref={ref} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => setOpen(!open)}
        className={`inline-flex cursor-pointer items-center gap-1.5 hover:text-accent ${isCurrent ? 'text-accent' : ''}`}
      >
        {label}
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`motion-safe:transition-transform ${open ? 'rotate-180' : ''}`}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      <ul
        id="services-menu"
        hidden={!open}
        className="absolute top-full left-1/2 mt-4 w-[290px] -translate-x-1/2 rounded-[20px] border border-line bg-white p-2 shadow-[0_18px_50px_rgba(13,29,62,0.14)]"
      >
        {pages.map((page) => (
          <li key={page.href}>
            <a
              href={page.href}
              aria-current={page.href === currentHref ? 'page' : undefined}
              className="block rounded-[14px] px-4 py-3 hover:bg-canvas aria-[current=page]:text-accent"
            >
              {page.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
