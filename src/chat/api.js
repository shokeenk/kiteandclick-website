import { getVisitSource } from '../lib/visitSource.js'

const API_URL = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? 'https://kiteandclick-api.onrender.com' : 'http://localhost:10000')
).replace(/\/$/, '')

const WAKE_WAIT_MS = 4000
const REPLY_WAIT_MS = 14_000
const AWAKE_FOR_MS = 10 * 60 * 1000

// Google's free tier may not be used for visitors in the EEA, the UK or
// Switzerland. They get the built-in answers.
const aiAllowed = !Intl.DateTimeFormat().resolvedOptions().timeZone?.startsWith('Europe/')

let waking
let awakeAt = 0

// Render's free plan puts the API to sleep when nobody uses it, and waking it
// takes about a minute. Call this as soon as the chat opens.
export function wakeApi() {
  if (Date.now() - awakeAt < AWAKE_FOR_MS) return Promise.resolve(true)
  waking ??= fetch(`${API_URL}/api/health`, { signal: AbortSignal.timeout(90_000) })
    .then((response) => {
      if (response.ok) awakeAt = Date.now()
      return response.ok
    })
    .catch(() => false)
    .finally(() => (waking = undefined))
  return waking
}

// Resolves to { reply, form }, or null when the built-in answer should be used.
export async function askAi(messages) {
  if (!aiAllowed) return null
  const tooSlow = new Promise((resolve) => setTimeout(resolve, WAKE_WAIT_MS, false))
  if (!(await Promise.race([wakeApi(), tooSlow]))) return null
  try {
    const response = await post('/api/chat', { messages }, REPLY_WAIT_MS)
    if (!response.ok) return null
    const answer = await response.json()
    return answer.reply ? answer : null
  } catch {
    return null
  }
}

// Resolves to true only when the lead has been emailed to us. It waits for a
// sleeping API and tries twice.
export async function sendChatLead(lead) {
  const body = { ...lead, page: window.location.pathname, ...getVisitSource() }
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await post('/api/lead', body, 90_000)
      if (response.ok) return (await response.json()).emailed
      if (response.status < 500) return false
    } catch {
      // No connection, or still asleep.
    }
    if (attempt === 0) await new Promise((resolve) => setTimeout(resolve, 5000))
  }
  return false
}

const post = (path, body, timeout) =>
  fetch(API_URL + path, {
    method: 'POST',
    keepalive: true, // finishes even if the visitor leaves for WhatsApp
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(timeout),
  })
