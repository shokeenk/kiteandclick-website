import { existsSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { structuredData } from './src/structuredData.js'

const jsonLd = {
  name: 'json-ld',
  transformIndexHtml: () => [
    {
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      children: JSON.stringify(structuredData),
      injectTo: 'head',
    },
  ],
}

export default defineConfig({
  plugins: [react(), tailwindcss(), jsonLd],
  // The chatbot only offers the catalogue download when the file is there.
  define: {
    __HAS_CATALOGUE__: existsSync('public/kite-and-click-catalogue.pdf'),
  },
  // One HTML file per page. services.html is served at /services, and so on.
  build: {
    rolldownOptions: {
      input: [
        'index.html',
        'services.html',
        'ai-automation.html',
        'seo.html',
        'management-systems.html',
        'website-design-for-clinics.html',
        'website-design-for-coaching-institutes.html',
        'privacy.html',
        '404.html',
        'src/chat-embed.js',
      ],
      output: {
        // public/whatsapp-demo.html loads this one, so its name can't change.
        entryFileNames: ({ name }) =>
          name === 'chat-embed' ? 'chat-embed.js' : 'assets/[name]-[hash].js',
      },
    },
  },
})
