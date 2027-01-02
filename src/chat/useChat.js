import { useEffect, useRef, useState } from 'react'
import { chatLeadUrl } from '../config.js'
import { trackLead } from '../lib/analytics.js'
import { formatPhone, parsePhone } from '../lib/phone.js'
import { answer, detectLanguage, understand } from './answers.js'
import { askAi, sendChatLead } from './api.js'

const STORAGE_KEY = 'kc-chat'

// What a visitor can ask for, with the names we use in the email and WhatsApp.
export const needs = [
  { id: 'website', label: 'Website', full: 'Website design & development' },
  { id: 'automation', label: 'AI automation', full: 'AI Automation' },
  { id: 'seo', label: 'SEO', full: 'SEO Optimization' },
  { id: 'management', label: 'Management system', full: 'Business Management System' },
  { id: 'ads', label: 'Ads', full: 'Ads & growth' },
  { id: 'unsure', label: 'Not sure', full: 'Not sure yet' },
]
const fullNeed = (id) => needs.find((need) => need.id === id)?.full

export const quickReplies = {
  what: 'What do you do?',
  catalogue: 'Get the catalogue',
  website: 'Website for my business',
  automation: 'AI / WhatsApp automation',
  seo: 'SEO & Google ranking',
  management: 'Management system / software',
  team: 'Talk to the team on WhatsApp',
  demo: 'Get a free demo',
  check: 'Get a free SEO check',
}
const firstReplies = ['what', 'catalogue', 'website', 'automation', 'seo', 'management', 'team']
const serviceReplies = ['website', 'automation', 'seo', 'management', 'catalogue']

const newChat = () => ({
  messages: [
    {
      id: 1,
      role: 'bot',
      text: "Hi! I'm the Kite & Click assistant. Tell me about your business, or pick a question below.",
    },
  ],
  replies: firstReplies,
  step: null, // the card being shown: need, link, manages, contact or business
  details: {},
  interest: 0, // how many messages were about one of our services
  language: 'en',
})

// Kept until the tab is closed, so the chat carries on from page to page.
function restore() {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY)) ?? newChat()
  } catch {
    return newChat()
  }
}

// The first thing we still need to ask, or null when we have everything.
function nextStep({ need, askedFor, name, whatsapp, business, city }) {
  if (!need) return 'need'
  if (need === 'seo' && askedFor !== 'seo') return 'link'
  if (need === 'management' && askedFor !== 'management') return 'manages'
  if (!name || !whatsapp) return 'contact'
  if (!business || !city) return 'business'
  return null
}

const prompts = {
  need: 'askNeed',
  link: 'askLink',
  manages: 'askManages',
  contact: 'askContact',
  business: 'askBusiness',
}

// The lines of the WhatsApp message.
export const leadLines = (details) =>
  [
    ['Name', details.name],
    ['WhatsApp', details.whatsapp && formatPhone(details.whatsapp)],
    ['Business', details.business],
    ['City', details.city],
    ['I need', fullNeed(details.need)],
    ['Website or Google listing', details.link],
    ['What we manage today', details.manages],
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)

export const leadWhatsAppUrl = (details) => chatLeadUrl(leadLines(details))

export function useChat() {
  const [chat, setChat] = useState(restore)
  const [typing, setTyping] = useState(false)
  const latest = useRef(chat)

  function change(changes) {
    latest.current = { ...latest.current, ...changes }
    setChat(latest.current)
  }

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(chat))
    } catch {
      // Storage is blocked. The chat still works on this page.
    }
  }, [chat])

  function add(role, text, extra) {
    const { messages } = latest.current
    change({ messages: [...messages, { id: messages.at(-1).id + 1, role, text, ...extra }] })
  }
  const say = (id, extra) => add('bot', answer(id, latest.current.language), extra)

  // Shows the next card, or finishes when there is nothing left to ask.
  function goToNextStep(changes = {}) {
    const details = { ...latest.current.details, ...changes }
    const step = nextStep(details)
    change({ details, step, replies: [] })
    if (step) say(prompts[step])
    else finish(details)
  }

  function startForm(need) {
    const { details } = latest.current
    // A new topic asks its own question again.
    const changed = need && need !== 'unsure' && need !== details.need
    goToNextStep(changed ? { need, askedFor: null, link: '', manages: '' } : {})
  }

  async function finish(details) {
    say(__HAS_CATALOGUE__ ? 'doneWithCatalogue' : 'done', { show: 'done' })
    change({ replies: ['what', 'website', 'automation', 'seo', 'management'] })
    const { name, whatsapp, business, city, link, manages, website } = details
    const lead = {
      name,
      whatsapp,
      business,
      city,
      link,
      manages,
      website,
      need: fullNeed(details.need),
    }
    // Asking for the catalogue again doesn't send the same lead twice.
    const sent = JSON.stringify(lead)
    if (sent === latest.current.sent) return
    change({ sent })
    if (!website) trackLead('chatbot')
    if (await sendChatLead(lead)) say('received')
  }

  // `values` come from a card, and `summary` is what the visitor sees in the
  // chat afterwards. It is private: it never goes to the AI.
  function submitStep(values, summary) {
    const { step } = latest.current
    add('user', summary, { private: true })
    const optional = step === 'link' || step === 'manages'
    goToNextStep(optional ? { ...values, askedFor: latest.current.details.need } : values)
  }

  function cancelForm() {
    change({ step: null, replies: serviceReplies })
    say('noProblem')
  }

  // Counts messages about our services. After a few, we ask for the details.
  function noteInterest(topic) {
    if (topic) change({ interest: latest.current.interest + 1 })
    const { interest, step, details } = latest.current
    return interest >= 3 && !step && !details.name
  }

  function answerTopic(topic) {
    say(topic)
    if (noteInterest(topic)) startForm(topic)
    else change({ replies: [topic === 'seo' ? 'check' : 'demo', 'catalogue', 'team'] })
  }

  function pickReply(id) {
    const topic = latest.current.topic
    add('user', quickReplies[id])
    if (id === 'what') {
      say('what')
      change({ replies: serviceReplies })
    } else if (id === 'team') {
      say('contact', { show: 'whatsapp' })
      change({ replies: ['catalogue', 'demo'] })
    } else if (id === 'catalogue') {
      say('price')
      startForm(topic)
    } else if (id === 'demo' || id === 'check') {
      startForm(id === 'check' ? 'seo' : topic)
    } else {
      change({ topic: id })
      answerTopic(id)
    }
  }

  // A button on the page opened the chat on this topic.
  function openTopic(topic) {
    if (topic === 'catalogue') {
      say('price')
      startForm()
    } else if (needs.some(({ id }) => id === topic)) {
      change({ topic })
      say(topic)
      startForm(topic)
    }
  }

  async function send(text) {
    const before = latest.current
    change({ language: detectLanguage(text, before.language) })

    // Just a phone number: start the form with it filled in.
    const whatsapp = parsePhone(text)
    if (whatsapp) {
      add('user', text, { private: true })
      change({ details: { ...latest.current.details, whatsapp } })
      if (!latest.current.step || latest.current.step === 'contact') startForm(latest.current.topic)
      return
    }

    add('user', text)
    const local = understand(text)
    setTyping(true)
    const history = latest.current.messages
      .filter((message) => !message.private)
      .slice(-10)
      .map(({ role, text: words }) => ({ role, text: words }))
    const ai = await askAi(history)
    setTyping(false)

    const aiTopic = ai?.form && ai.form !== 'unsure' ? ai.form : null
    const topic = local.topic ?? aiTopic
    if (topic) change({ topic })

    const extra = local.id === 'contact' ? { show: 'whatsapp' } : undefined
    if (ai) add('bot', ai.reply, extra)
    else say(local.id, extra)

    const wantsForm = ai ? Boolean(ai.form) || local.id === 'price' : local.form
    const keenEnough = noteInterest(topic)
    if (latest.current.step) return // the card is already there
    if (wantsForm || keenEnough) startForm(topic ?? latest.current.topic)
    else if (topic) change({ replies: [topic === 'seo' ? 'check' : 'demo', 'catalogue', 'team'] })
    else change({ replies: local.id === 'contact' ? ['catalogue', 'demo'] : serviceReplies })
  }

  return { chat, typing, send, pickReply, openTopic, submitStep, cancelForm }
}
