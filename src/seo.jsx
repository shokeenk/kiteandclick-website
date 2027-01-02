import Container from './components/ui/Container.jsx'
import Eyebrow from './components/ui/Eyebrow.jsx'
import Reveal from './components/ui/Reveal.jsx'
import { GoogleSample } from './components/samples.jsx'
import { mount } from './mount.jsx'
import ServicePage from './ServicePage.jsx'

// All the words on /seo. The page title and description are in seo.html.
// Never promise a position on Google or a date for one.
const content = {
  path: '/seo',
  hero: {
    eyebrow: 'SEO Optimization',
    title: 'Get found on Google when customers',
    highlight: 'search for\u00a0you.',
    text: 'People nearby are already searching for what you sell. We work on your website and your Google listing so they can find you, call you and visit.',
  },
  chat: { topic: 'seo', label: 'Get a free SEO check of your business' },
  build: {
    title: 'What we do',
    text: 'For your website, your Google listing or both. We start with whatever is holding you back the most.',
    services: [
      {
        name: 'Keyword research',
        text: 'What people in your area type when they look for your services.',
      },
      {
        name: 'On-page SEO',
        text: 'Titles, descriptions and headings that match those searches, on pages that load fast on a phone.',
      },
      {
        name: 'Technical SEO',
        text: 'Indexing, sitemap, schema markup and Google Search Console, so Google can read every page.',
      },
      {
        name: 'Google Business Profile',
        text: 'Set up and improved: the right categories, good photos, regular posts and a plan for getting reviews.',
      },
      {
        name: 'Local SEO',
        text: 'Work on "near me" searches, for the parts of the city you serve.',
      },
      {
        name: 'Content and blog pages',
        text: 'Useful pages that answer what your customers ask before they buy.',
      },
      {
        name: 'Monthly report',
        text: 'What we changed, what moved and what we will do next, in plain words.',
      },
    ],
  },
  steps: {
    heading: 'How we work on it',
    items: [
      {
        title: 'Audit',
        text: 'We check your website and Google listing, and show you what is missing.',
      },
      {
        title: 'Fix & optimise',
        text: 'We correct the basics first, then improve your pages and your listing.',
      },
      {
        title: 'Grow & report',
        text: 'We add content every month and send you a report of what changed.',
      },
    ],
  },
  faq: {
    heading: 'About SEO',
    questions: [
      {
        question: 'Do I need a website for SEO?',
        answer:
          'Not to start. A Google Business Profile can bring calls and visits on its own. A website gives Google more to show, so it helps to have both.',
      },
      {
        question: 'How long does it take?',
        answer:
          'Usually weeks for the first changes to show and months for steady growth. It depends on your area and how many others offer the same thing.',
      },
      {
        question: 'Can you promise the first position?',
        answer:
          'No, and nobody honestly can, because Google decides. We can show you what we did and what changed each month.',
      },
      {
        question: 'You did not build my website. Can you still help?',
        answer: 'Yes. Send us the link and we will tell you what we can improve on it.',
      },
    ],
  },
  closing: 'Find out what Google sees.',
}

mount(function SeoPage() {
  return (
    <ServicePage {...content} sample={<GoogleSample />}>
      <section aria-label="What to expect">
        <Reveal>
          <Container className="flex flex-col gap-[18px] py-14 md:gap-7 md:py-28">
            <Eyebrow>An honest note</Eyebrow>
            <p className="max-w-[1120px] font-heading text-[30px] leading-[1.15] font-light tracking-[-0.03em] md:text-[clamp(32px,4.2vw,58px)] md:leading-[1.12]">
              SEO builds over weeks and months, not overnight.{' '}
              <span className="text-accent">We show you the progress every month.</span>
            </p>
          </Container>
        </Reveal>
      </section>
    </ServicePage>
  )
})
