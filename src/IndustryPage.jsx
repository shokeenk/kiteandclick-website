import CTA from './components/CTA.jsx'
import FAQ from './components/FAQ.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Problems from './components/Problems.jsx'
import Process from './components/Process.jsx'
import ServiceGroup from './components/ServiceGroup.jsx'

// The layout shared by the pages for one kind of business. Each page's words
// are in its own file, such as src/clinics.jsx.
export default function IndustryPage({ hero, example, problems, build, steps, faq }) {
  return (
    <>
      <Header current="industry" hasDemoForm />
      <main>
        <Hero {...hero} />
        {example}
        <Problems {...problems} />
        <ServiceGroup {...build} />
        <Process steps={steps} />
        <FAQ {...faq} />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
