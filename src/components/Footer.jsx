import { INSTAGRAM_URL, LINKEDIN_URL, WHATSAPP_URL } from '../config.js'
import { trackWhatsAppClick } from '../lib/analytics.js'
import { industryLinks } from '../industryLinks.js'
import { mainServices } from '../servicesData.js'
import Container from './ui/Container.jsx'
import LogoMark from './ui/LogoMark.jsx'

const columns = [
  { title: 'Services', links: mainServices },
  { title: 'Made for', links: industryLinks },
  {
    title: 'Kite & Click',
    links: [
      { href: INSTAGRAM_URL, label: 'Instagram' },
      { href: LINKEDIN_URL, label: 'LinkedIn' },
      { href: WHATSAPP_URL, label: 'WhatsApp', onClick: () => trackWhatsAppClick('footer') },
      { href: '/privacy', label: 'Privacy' },
    ],
  },
]

// The space at the bottom keeps the chat button clear of the last links.
export default function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-9 pt-9 pb-28 text-[14px] text-muted md:flex-row md:justify-between md:gap-12 md:pt-14 md:pb-24">
        <div className="flex flex-col gap-3">
          <span className="flex items-center gap-2 font-heading text-[18px] font-medium text-ink md:gap-2.5">
            <LogoMark lazy className="h-[25px] w-[23px]" />
            kite &amp; click
          </span>
          <span>Delhi, India</span>
        </div>
        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 md:gap-x-12 lg:gap-x-20"
        >
          {columns.map(({ title, links }) => (
            <div key={title} className="flex flex-col gap-3.5">
              <p className="font-medium text-ink">{title}</p>
              <ul className="flex flex-col gap-3">
                {links.map(({ href, label, onClick }) => (
                  <li key={href}>
                    <a href={href} onClick={onClick} className="text-lead hover:text-accent">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </Container>
    </footer>
  )
}
