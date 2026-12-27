import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import WorkPreview from './components/WorkPreview.jsx'
import Statement from './components/Statement.jsx'
import SelectedWork from './components/SelectedWork.jsx'
import Clients from './components/Clients.jsx'
import Services from './components/Services.jsx'
import Process from './components/Process.jsx'
import FAQ from './components/FAQ.jsx'
import CTA from './components/CTA.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Header current="home" />
      <main>
        <Hero
          eyebrow="Web design · WhatsApp automation · SEO"
          title="We build websites."
          highlight="You get customers."
          text="Fast, good-looking websites for clinics, academies, shops and coaches, with WhatsApp and Google built in. See a working demo of yours before you pay a rupee."
        />
        <WorkPreview />
        <Statement />
        <SelectedWork />
        <Clients />
        <Services />
        <Process />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
