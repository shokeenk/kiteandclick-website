import { INSTAGRAM_URL, LINKEDIN_URL, WHATSAPP_URL } from '../config.js'
import { trackWhatsAppClick } from '../lib/analytics.js'
import { industryLinks } from '../industryLinks.js'
import Container from './ui/Container.jsx'
import LogoMark from './ui/LogoMark.jsx'

const links = [
  ...industryLinks,
  { href: INSTAGRAM_URL, label: 'Instagram' },
  { href: LINKEDIN_URL, label: 'LinkedIn' },
  { href: WHATSAPP_URL, label: 'WhatsApp', onClick: () => trackWhatsAppClick('footer') },
  { href: '/privacy', label: 'Privacy' },
]

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-3.5 pt-7 pb-9 text-[14px] text-muted md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-5 md:py-10">
        <span className="flex items-center gap-2 font-heading text-[18px] font-medium text-ink md:gap-2.5">
          <LogoMark lazy className="h-[25px] w-[23px]" />
          kite &amp; click
        </span>
        <span>Delhi, India</span>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-3 md:gap-[22px]">
          {links.map(({ href, label, onClick }) => (
            <a key={href} href={href} onClick={onClick} className="text-lead hover:text-accent">
              {label}
            </a>
          ))}
        </nav>
      </Container>
    </footer>
  )
}
