import { WHATSAPP_URL } from '../config.js'

// Topics: "website", "automation", "seo", "management" and "catalogue".
// Anything else just opens the chat.
let chat

function loadChat() {
  chat ??= import('./index.jsx').then(({ mountChat }) => mountChat())
  return chat
}

async function openChat(topic) {
  try {
    const open = await loadChat()
    open(topic)
  } catch {
    // The chat's files didn't load, so a button still has to lead somewhere.
    window.location.assign(WHATSAPP_URL)
  }
}

// Call once per page. Any button can use window.openKCChat(topic) straight
// away. The chat itself is only fetched once the page is loaded and quiet.
export function startChat() {
  window.openKCChat = openChat
  const loadSoon = () =>
    setTimeout(() => loadChat().catch(() => (chat = undefined)), 1500)
  if (document.readyState === 'complete') loadSoon()
  else window.addEventListener('load', loadSoon, { once: true })
}
