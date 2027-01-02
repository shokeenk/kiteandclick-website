// Google Analytics 4 and Meta Pixel. Each one loads only when its ID is set.
//
// Never pass a visitor's phone number to anything in this file. That includes
// the form's wa.me address, because its message contains the number.
const gaId = import.meta.env.VITE_GA_ID
const pixelId = import.meta.env.VITE_META_PIXEL_ID

function gtag() {
  // Google's script expects the raw `arguments` object, not an array.
  window.dataLayer.push(arguments)
}

function loadScript(src) {
  const script = document.createElement('script')
  script.async = true
  script.src = src
  document.head.append(script)
}

// Call once per page load. Events are queued straight away, and the scripts
// themselves wait until the page has finished loading.
export function startAnalytics() {
  const scripts = []

  if (gaId) {
    window.dataLayer = window.dataLayer || []
    gtag('js', new Date())
    // This counts the page view, so don't send page_view events by hand.
    gtag('config', gaId)
    scripts.push(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`)
  }

  if (pixelId) {
    const fbq = (...args) => (fbq.callMethod ? fbq.callMethod(...args) : fbq.queue.push(args))
    Object.assign(fbq, { push: fbq, loaded: true, version: '2.0', queue: [] })
    // Otherwise jumping to a section, like #work, counts as another PageView.
    fbq.disablePushState = true
    window.fbq = fbq
    window._fbq = fbq
    // Stops the Pixel from reading buttons and form details by itself.
    fbq('set', 'autoConfig', false, pixelId)
    fbq('init', pixelId)
    // Every page here is its own HTML file, so moving between pages is a full
    // load and this runs exactly once for each.
    fbq('track', 'PageView')
    scripts.push('https://connect.facebook.net/en_US/fbevents.js')
  }

  if (!scripts.length) return
  const loadAll = () => scripts.forEach(loadScript)
  if (document.readyState === 'complete') loadAll()
  else window.addEventListener('load', loadAll, { once: true })
}

// Pages that don't call startAnalytics(), such as the WhatsApp demo, have
// neither, so these do nothing there.
function sendToGoogle(name, params) {
  if (window.dataLayer) gtag('event', name, params)
}

function sendToMeta(name) {
  window.fbq?.('track', name)
}

// `form` is "free_demo" for the form on the page and "chatbot" for the chat.
export function trackLead(form = 'free_demo') {
  sendToGoogle('generate_lead', { form_name: form })
  sendToMeta('Lead')
}

export function trackWhatsAppClick(placement) {
  sendToGoogle('whatsapp_click', { placement })
  sendToMeta('Contact')
}

export function trackQuoteClick(serviceName) {
  sendToGoogle('quote_click', { service_name: serviceName })
}
