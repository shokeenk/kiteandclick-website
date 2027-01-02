import CTA from './components/CTA.jsx'
import FAQ from './components/FAQ.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Process from './components/Process.jsx'
import ServiceGroup from './components/ServiceGroup.jsx'
import ChatButton from './components/ui/ChatButton.jsx'
import Container from './components/ui/Container.jsx'
import Eyebrow from './components/ui/Eyebrow.jsx'

// The layout shared by the AI automation, SEO and management system pages.
// Each page's words are in its own file, such as src/seo.jsx. `sample` is the
// picture beside the headline, and `children` go between the list and the steps.
export default function ServicePage({ path, hero, sample, chat, build, steps, faq, closing, children }) {
  return (
    <>
      <Header current={path} />
      <main>
        <section id="top">
          <Container className="grid items-center gap-10 pt-12 pb-16 md:pt-20 md:pb-24 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-16">
            <div className="flex flex-col gap-[22px] md:gap-8">
              <Eyebrow>{hero.eyebrow}</Eyebrow>
              <h1 className="text-[44px] leading-[1.02] font-light tracking-[-0.045em] md:text-[clamp(52px,5.7vw,82px)] md:leading-none">
                {hero.title} <span className="text-accent">{hero.highlight}</span>
              </h1>
              <p className="max-w-[560px] text-[16px] leading-[1.6] text-lead md:text-[19px]">
                {hero.text}
              </p>
              <div className="flex md:justify-start">
                <ChatButton topic={chat.topic}>{chat.label}</ChatButton>
              </div>
            </div>
            {sample}
          </Container>
        </section>
        <ServiceGroup
          {...build}
          white
          action={<p className="max-w-[440px] text-[16px] leading-[1.6] text-body md:text-[17px]">{build.text}</p>}
        />
        {children}
        <Process heading={steps.heading} steps={steps.items} />
        <FAQ {...faq} />
        <CTA title={closing} chat={chat} />
      </main>
      <Footer />
    </>
  )
}
