// The chatbot for stand-alone pages in public/, such as whatsapp-demo.html. It
// is built to /chat-embed.js, so it isn't there when you use `npm run dev`.
import { startChat } from './chat/loader.js'
import { rememberVisitSource } from './lib/visitSource.js'

rememberVisitSource()
startChat()
window.addEventListener('load', () => import('./chat/fonts.js'), { once: true })
