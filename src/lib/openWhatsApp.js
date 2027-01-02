// For WhatsApp links that carry a visitor's details. Use it on a button, not a
// link: Google Analytics records the address of clicked links.
export function openWhatsApp(url) {
  const tab = window.open(url, '_blank')
  if (tab) tab.opener = null
  // Pop-up blocked, as in some in-app browsers: use this tab instead.
  else window.location.assign(url)
}
