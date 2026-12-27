// Remembers how the visitor arrived, so a lead sent from a later page still
// shows the campaign or site that brought them.
const STORAGE_KEY = 'kc-visit-source'
const UTM_TAGS = ['utm_source', 'utm_medium', 'utm_campaign']

let visit = { source: '', referrer: '' }

function readStored() {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY))
  } catch {
    return null // storage is blocked, as in some private windows
  }
}

// Call once per page load, before anything needs the source.
export function rememberVisitSource() {
  const params = new URLSearchParams(window.location.search)
  const source = UTM_TAGS.filter((tag) => params.get(tag))
    .map((tag) => `${tag}=${params.get(tag).slice(0, 90)}`)
    .join(', ')

  // Keep the first arrival unless a new campaign link was opened.
  const stored = readStored()
  if (stored && !source) {
    visit = stored
    return
  }

  const cameFromHere = document.referrer.startsWith(`${window.location.origin}/`)
  visit = { source, referrer: cameFromHere ? '' : document.referrer.slice(0, 300) }
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(visit))
  } catch {
    // Not stored: `visit` still covers this page.
  }
}

export const getVisitSource = () => visit
