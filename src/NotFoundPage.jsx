import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Container from './components/ui/Container.jsx'
import Eyebrow from './components/ui/Eyebrow.jsx'

export default function NotFoundPage() {
  return (
    <>
      <Header current="not-found" />
      <main>
        <Container className="flex flex-col items-start gap-[22px] pt-12 pb-20 md:gap-8 md:pt-24 md:pb-40">
          <Eyebrow>Error 404</Eyebrow>
          <h1 className="text-[52px] leading-none font-light tracking-[-0.045em] md:text-[clamp(52px,8.4vw,124px)] md:leading-[0.98]">
            Page <span className="text-accent">not found</span>
          </h1>
          <p className="max-w-[560px] text-[16px] leading-[1.6] text-lead md:text-[19px]">
            This page doesn&apos;t exist, or it has moved. Try one of these instead.
          </p>
          <div className="flex flex-wrap gap-3 text-[16px] font-semibold">
            <a href="/" className="rounded-full border border-ink bg-ink px-7 py-4 text-white hover:text-white">
              Home
            </a>
            <a href="/services" className="rounded-full border border-line-strong px-7 py-4">
              Services
            </a>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  )
}
