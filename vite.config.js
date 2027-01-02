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
      ],
    },
  },
})
