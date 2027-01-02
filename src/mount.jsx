import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'

import '@fontsource/inter-tight/latin-300.css'
import '@fontsource/inter-tight/latin-400.css'
import '@fontsource/inter-tight/latin-500.css'
import '@fontsource/inter-tight/latin-600.css'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/inter/latin-600.css'

import './index.css'
import { startChat } from './chat/loader.js'
import { startAnalytics } from './lib/analytics.js'
import { rememberVisitSource } from './lib/visitSource.js'

// Shared start-up for every page: fonts, styles, analytics, the
// chatbot and React.
export function mount(Page) {
  rememberVisitSource()
  startAnalytics()
  startChat()
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <ScrollToHash />
      <Page />
    </StrictMode>,
  )
}

// A link like /#work arrives before React has drawn the section, so the
// browser finds nothing to scroll to. This does it once the page is there.
// Back, forward and reload are left alone: the browser restores those itself.
function ScrollToHash() {
  useEffect(() => {
    const [navigation] = performance.getEntriesByType('navigation')
    if (navigation?.type !== 'navigate' || !window.location.hash) return
    const section = document.getElementById(window.location.hash.slice(1))
    if (!section) return
    const goToSection = () => section.scrollIntoView({ behavior: 'instant' })
    goToSection()

    // Lines can wrap differently once the fonts load, which moves the section.
    // Line it up again, unless the visitor has already started to scroll.
    const visitorMoved = new AbortController()
    for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
      window.addEventListener(type, () => visitorMoved.abort(), {
        passive: true,
        signal: visitorMoved.signal,
      })
    }
    document.fonts.ready.then(() => {
      if (!visitorMoved.signal.aborted) goToSection()
      visitorMoved.abort() // removes the listeners
    })
  }, [])

  return null
}
