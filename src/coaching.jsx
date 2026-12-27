import MbaSafarExample from './components/MbaSafarExample.jsx'
import IndustryPage from './IndustryPage.jsx'
import { mount } from './mount.jsx'

// All the words on /website-design-for-coaching-institutes. The page title and
// description are in website-design-for-coaching-institutes.html.
const content = {
  hero: {
    eyebrow: 'Coaching institutes · Academies',
    title: 'Website design for',
    highlight: 'coaching institutes in\u00a0Delhi.', // \u00a0 keeps "in Delhi" on one line
    text: 'Show your courses, collect admission enquiries and take fees online. See your own homepage working before you decide anything.',
  },
  problems: {
    heading: 'Where admissions slip away',
    items: [
      {
        title: 'Parents compare institutes online',
        text: 'They look at a few before they visit any. If your courses and batch timings are not online, you may not make the list.',
      },
      {
        title: 'Enquiries get lost in chats',
        text: 'They come from calls, Instagram and WhatsApp. One missed message can mean one student less.',
      },
      {
        title: 'Collecting fees is slow',
        text: 'Someone has to remind each parent, check each payment and update the register by hand.',
      },
      {
        title: 'Every new batch is a rush',
        text: 'Admissions open and you need a page for the new batch now, but your old website is hard to change.',
      },
    ],
  },
  // Only use services that are listed on /services, with the same names.
  build: {
    title: 'What we build for institutes',
    quoteFor: 'a coaching institute website',
    services: [
      {
        name: 'Campaign landing page',
        text: 'One page for a new batch or admission season, with a button to message you.',
      },
      {
        name: 'Website with online payments',
        text: 'Students and parents pay course fees by UPI or card.',
      },
      {
        name: 'Custom web app',
        text: 'Student logins, course pages and dashboards, like the platform we built for MBA Safar.',
      },
      {
        name: 'Management dashboard',
        text: 'See fees, attendance, students and staff in one place instead of in registers.',
      },
      {
        name: 'Automated reminders',
        text: 'Fee reminders are sent on their own, so nobody has to call each parent.',
      },
      {
        name: 'App version of your site',
        text: 'Students install it on their phone and open it like any other app.',
      },
      {
        name: 'Ads management',
        text: 'Meta and Google ads that bring enquiries when admissions are open.',
      },
    ],
  },
  steps: [
    {
      title: 'Tell us about your institute',
      text: 'Ten minutes on WhatsApp: which courses you teach, who joins and how admissions work now.',
    },
    {
      title: 'See your homepage',
      text: 'We design it with your courses on it and send a live link. Share it with your teachers and see what they think.',
    },
    {
      title: 'Say yes, and we finish it',
      text: 'You get a fixed quote first. Then we build the rest, connect your domain and put it live.',
    },
  ],
  faq: {
    heading: 'About coaching websites',
    questions: [
      {
        question: 'Can students log in and see their courses?',
        answer:
          'Yes. We built this for MBA Safar, where students have their own dashboard. Yours can be planned around your courses.',
      },
      {
        question: 'Can parents pay the fees online?',
        answer:
          'Yes, by UPI or card. If you add a management dashboard, you can also see fees and attendance in one place.',
      },
      {
        question: 'Can we start small?',
        answer:
          'Yes. Start with a simple website or one admission page. Add payments, logins or a dashboard when you need them.',
      },
      {
        question: 'Will it be ready before admissions open?',
        answer:
          'A full site usually goes live within a week. Logins and dashboards can take longer, so message us early and we will give you a date.',
      },
    ],
  },
}

mount(function CoachingPage() {
  return <IndustryPage {...content} example={<MbaSafarExample />} />
})
