import { useEffect, useRef, useState } from 'react'
import { WHATSAPP_URL } from '../config.js'
import mark from '../assets/kc-mark.svg'
import { trackWhatsAppClick } from '../lib/analytics.js'
import { openWhatsApp } from '../lib/openWhatsApp.js'
import { wakeApi } from './api.js'
import LeadCard from './LeadCard.jsx'
import { leadWhatsAppUrl, quickReplies, useChat } from './useChat.js'

const TIP_KEY = 'kc-chat-tip-seen'
const TIP_MS = 12_000
const CATALOGUE_URL = '/kite-and-click-catalogue.pdf'

const isPhone = () => window.matchMedia('(max-width: 639px)').matches

function firstVisit() {
  try {
    const seen = localStorage.getItem(TIP_KEY)
    localStorage.setItem(TIP_KEY, '1')
    return !seen
  } catch {
    return false
  }
}

export default function ChatWidget({ onReady }) {
  const [open, setOpen] = useState(false)
  const [tip, setTip] = useState(false)
  const conversation = useChat()
  const launcherRef = useRef(null)
  const openerRef = useRef(null)
  const openRef = useRef(null)

  function openChat(topic) {
    openerRef.current = document.activeElement
    setTip(false)
    setOpen(true)
    wakeApi()
    if (topic) conversation.openTopic(topic)
  }

  function closeChat() {
    setOpen(false)
    // Back to the button that opened the chat, if it can still take focus.
    const opener = openerRef.current
    requestAnimationFrame(() => {
      if (opener?.isConnected && opener !== document.body) opener.focus()
      if (document.activeElement !== opener) launcherRef.current?.focus()
    })
  }

  // window.openKCChat keeps the first function it gets, so hand it one that
  // always calls the newest version.
  useEffect(() => {
    openRef.current = openChat
  })
  useEffect(() => onReady((topic) => openRef.current(topic)), [onReady])

  useEffect(() => {
    if (!firstVisit()) return
    const show = setTimeout(setTip, 2500, true)
    const hide = setTimeout(setTip, 2500 + TIP_MS, false)
    return () => {
      clearTimeout(show)
      clearTimeout(hide)
    }
  }, [])

  if (open) return <ChatPanel {...conversation} onClose={closeChat} />
  return (
    <div className="kc-corner">
      {tip && (
        <div className="kc-tip">
          <button type="button" className="kc-tip-text" onClick={() => openChat()}>
            Hi! Want to know what we can do for your business?
          </button>
          <button
            type="button"
            aria-label="Hide this message"
            className="kc-tip-close"
            onClick={() => setTip(false)}
          >
            <CloseIcon size={14} />
          </button>
        </div>
      )}
      <button
        ref={launcherRef}
        type="button"
        aria-label="Chat with us"
        aria-haspopup="dialog"
        className="kc-launcher"
        onClick={() => openChat()}
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 11.5a7.5 7.5 0 01-11 6.6L4 19.5l1.5-4.6A7.5 7.5 0 1120 11.5z" />
          <path d="M9.2 11.5h6.6" />
        </svg>
      </button>
    </div>
  )
}

function ChatPanel({ chat, typing, send, pickReply, submitStep, cancelForm, onClose }) {
  const panelRef = useRef(null)
  const logRef = useRef(null)
  const inputRef = useRef(null)
  const [text, setText] = useState('')
  const { messages, step, details, replies } = chat

  useEffect(() => {
    // On a phone, focusing the text box would bring up the keyboard.
    if (isPhone()) panelRef.current.focus()
    else inputRef.current.focus()
  }, [])

  // On a phone the chat covers the screen: stop the page behind it from
  // scrolling, and keep the text box above the keyboard.
  useEffect(() => {
    if (!isPhone()) return
    const page = document.documentElement
    const before = page.style.overflow
    page.style.overflow = 'hidden'
    const view = window.visualViewport
    const fit = () => {
      panelRef.current.style.height = `${view.height}px`
      panelRef.current.style.top = `${view.offsetTop}px`
    }
    view?.addEventListener('resize', fit)
    view?.addEventListener('scroll', fit)
    return () => {
      page.style.overflow = before
      view?.removeEventListener('resize', fit)
      view?.removeEventListener('scroll', fit)
    }
  }, [])

  // Keep the newest message in view, and keep focus inside the chat when the
  // button that was just used has gone.
  useEffect(() => {
    logRef.current.scrollTop = logRef.current.scrollHeight
    if (!panelRef.current.contains(document.activeElement)) panelRef.current.focus()
  }, [messages, step, typing])

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.stopPropagation()
      onClose()
      return
    }
    if (event.key !== 'Tab') return
    const focusable = [
      ...panelRef.current.querySelectorAll('button:not(:disabled), a[href], input:not([tabindex="-1"])'),
    ]
    const first = focusable[0]
    const last = focusable.at(-1)
    const current = document.activeElement
    if (event.shiftKey && (current === first || current === panelRef.current)) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && current === last) {
      event.preventDefault()
      first.focus()
    }
  }

  function handleSend(event) {
    event.preventDefault()
    const message = text.trim()
    if (!message || typing) return
    setText('')
    send(message)
  }

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="kc-title"
      tabIndex={-1}
      className="kc-panel"
      onKeyDown={handleKeyDown}
    >
      <div className="kc-header">
        <span className="kc-mark">
          <img src={mark} alt="" width="620" height="664" />
        </span>
        <div>
          <h2 id="kc-title">Kite &amp; Click assistant</h2>
          <p>Usually replies instantly</p>
        </div>
        <button type="button" aria-label="Close chat" className="kc-close" onClick={onClose}>
          <CloseIcon size={20} />
        </button>
      </div>

      <div ref={logRef} className="kc-log">
        <div role="log" aria-label="Messages" className="kc-messages">
          {messages.map((message) => (
            <Message key={message.id} {...message} details={details} />
          ))}
          {typing && (
            <p className="kc-message kc-bot kc-typing">
              <span className="kc-hidden">Typing</span>
              <i />
              <i />
              <i />
            </p>
          )}
        </div>
        {step && (
          <LeadCard
            key={`${step} ${details.whatsapp}`}
            step={step}
            details={details}
            takeFocus={Boolean(messages.at(-2)?.private)}
            onSubmit={submitStep}
            onCancel={cancelForm}
          />
        )}
        {!step && !typing && replies.length > 0 && (
          <div className="kc-replies" role="group" aria-label="Quick replies">
            {replies.map((id) => (
              <button key={id} type="button" className="kc-reply" onClick={() => pickReply(id)}>
                {quickReplies[id]}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="kc-footer">
        <form className="kc-send" onSubmit={handleSend}>
          <input
            ref={inputRef}
            type="text"
            aria-label="Your message"
            placeholder="Type in English or Hindi"
            maxLength={500}
            autoComplete="off"
            enterKeyHint="send"
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
          <button type="submit" aria-label="Send" disabled={!text.trim() || typing}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </button>
        </form>
        <p className="kc-small">
          AI can be wrong. Don&apos;t share private details. <a href="/privacy">Privacy</a>
        </p>
      </div>
    </div>
  )
}

function Message({ role, text, show, details }) {
  return (
    <>
      <p className={`kc-message ${role === 'bot' ? 'kc-bot' : 'kc-user'}`}>
        <span className="kc-hidden">{role === 'bot' ? 'Assistant: ' : 'You: '}</span>
        {text}
      </p>
      {show && (
        <div className="kc-actions">
          {show === 'done' && __HAS_CATALOGUE__ && (
            <a className="kc-button kc-outline" href={CATALOGUE_URL} download>
              Download catalogue
            </a>
          )}
          <button
            type="button"
            className="kc-button"
            onClick={() => {
              trackWhatsAppClick('chatbot')
              openWhatsApp(show === 'done' ? leadWhatsAppUrl(details) : WHATSAPP_URL)
            }}
          >
            {show === 'done' ? 'Continue on WhatsApp' : 'Open WhatsApp'}
          </button>
        </div>
      )}
    </>
  )
}

function CloseIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}
