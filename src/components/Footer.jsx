import mark from '../assets/kc-mark.png'
import { WHATSAPP_URL } from '../config.js'
import Container from './ui/Container.jsx'

const social = [
  { href: 'https://www.instagram.com/kiteandclick/', label: 'Instagram' },
  { href: 'https://www.linkedin.com/company/kiteandclick/', label: 'LinkedIn' },
  { href: WHATSAPP_URL, label: 'WhatsApp' },
]

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-3.5 pt-7 pb-9 text-[14px] text-muted md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-5 md:py-10">
        <span className="flex items-center gap-2 font-heading text-[18px] font-medium text-ink md:gap-2.5">
          <img src={mark} alt="" className="h-[25px] w-[22px] object-contain" />
          kite &amp; click
        </span>
        <span>Delhi, India</span>
        <nav aria-label="Social" className="flex gap-5 md:gap-[22px]">
          {social.map(({ href, label }) => (
            <a key={href} href={href} className="text-lead hover:text-accent">
              {label}
            </a>
          ))}
        </nav>
      </Container>
    </footer>
  )
}
