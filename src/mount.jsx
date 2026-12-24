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

// Shared start-up for every page: fonts, styles and React.
export function mount(Page) {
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
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return null
}
