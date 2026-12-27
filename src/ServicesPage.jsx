import Header from './components/Header.jsx'
import ServicesHero from './components/ServicesHero.jsx'
import ServiceGroup from './components/ServiceGroup.jsx'
import Packages from './components/Packages.jsx'
import Industries from './components/Industries.jsx'
import CTA from './components/CTA.jsx'
import Footer from './components/Footer.jsx'
import { serviceGroups } from './servicesData.js'

export default function ServicesPage() {
  return (
    <>
      <Header current="services" />
      <main>
        <ServicesHero />
        {serviceGroups.map((group, index) => (
          <ServiceGroup key={group.title} {...group} white={index % 2 === 0} />
        ))}
        <Packages />
        <Industries />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
