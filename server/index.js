// The chatbot's API. It answers questions with Gemini and passes on leads.
// The chatbot has its own built-in answers, so it still works when this is
// asleep, busy or switched off.
import express from 'express'
import { askGemini } from './gemini.js'
import { checkLead, deliverLead } from './leads.js'
import { rateLimit } from './rateLimit.js'

const MAX_MESSAGE_LENGTH = 500
const MAX_MESSAGES = 10
const TEN_MINUTES = 10 * 60 * 1000

const isProduction = process.env.NODE_ENV === 'production'
const allowedOrigins = (
  process.env.ALLOWED_ORIGIN || 'https://kiteandclick.com,https://www.kiteandclick.com'
)
  .split(',')
  .map((origin) => origin.trim().replace(/\/$/, ''))

const isAllowed = (origin) =>
  allowedOrigins.includes(origin) ||
  (!isProduction && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin))

const app = express()
app.disable('x-powered-by')

app.get('/api/health', (request, response) => {
  const origin = request.get('origin')
  if (isAllowed(origin)) response.set('Access-Control-Allow-Origin', origin)
  response.set('Cache-Control', 'no-store').json({ ok: true })
})

// Only our own site may use the rest.
app.use((request, response, next) => {
  const origin = request.get('origin')
  response.vary('Origin')
  if (!isAllowed(origin)) return response.status(403).json({ error: 'not_allowed' })
  response.set('Access-Control-Allow-Origin', origin)
  if (request.method === 'OPTIONS') {
    return response
      .set('Access-Control-Allow-Methods', 'POST')
      .set('Access-Control-Allow-Headers', 'Content-Type')
      .set('Access-Control-Max-Age', '86400')
      .sendStatus(204)
  }
  next()
})

app.use(express.json({ limit: '30kb' }))

app.post('/api/chat', rateLimit({ max: 20, windowMs: TEN_MINUTES }), async (request, response) => {
  const messages = readMessages(request.body?.messages)
  if (!messages) return response.status(400).json({ error: 'bad_messages' })
  try {
    response.json(await askGemini(messages))
  } catch (error) {
    // Not an error for the visitor: the chatbot uses its built-in answer.
    console.warn('No AI reply:', error.message)
    response.json({ reply: null, form: null })
  }
})

app.post('/api/lead', rateLimit({ max: 10, windowMs: TEN_MINUTES }), async (request, response) => {
  // A hidden field that only bots fill in. They get a normal reply.
  if (request.body?.website) return response.json({ ok: true, emailed: false })
  const lead = checkLead(request.body)
  if (!lead) return response.status(400).json({ error: 'bad_lead' })
  response.json({ ok: true, emailed: await deliverLead(lead) })
})

app.use((request, response) => response.status(404).json({ error: 'not_found' }))

// Express needs all four arguments here. Bad JSON and oversized requests end up
// here too, so don't log the request itself.
app.use((error, request, response, next) => {
  if (response.headersSent) return next(error)
  const status = error.status ?? 500
  if (status >= 500) console.error(error)
  response.status(status).json({ error: 'request_failed' })
})

// The last few messages, oldest first and ending with the visitor's, or null.
function readMessages(input) {
  if (!Array.isArray(input) || !input.length) return null
  const messages = input.slice(-MAX_MESSAGES)
  const valid = messages.every(
    (message) =>
      (message?.role === 'user' || message?.role === 'bot') &&
      typeof message.text === 'string' &&
      message.text.trim() &&
      (message.role === 'bot' || message.text.length <= MAX_MESSAGE_LENGTH),
  )
  return valid && messages.at(-1).role === 'user' ? messages : null
}

const port = process.env.PORT || 10000
app.listen(port, '0.0.0.0', () => console.log(`Listening on port ${port}`))
