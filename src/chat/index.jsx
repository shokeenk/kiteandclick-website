import { createRoot } from 'react-dom/client'
import ChatWidget from './ChatWidget.jsx'
import './chat.css'

// Adds the chatbot to the page and resolves to its open(topic) function. It has
// its own React root, so it works on pages that aren't built with React too.
export function mountChat() {
  const container = document.createElement('div')
  container.className = 'kc-chat'
  document.body.append(container)
  return new Promise((resolve) => {
    createRoot(container).render(<ChatWidget onReady={resolve} />)
  })
}
