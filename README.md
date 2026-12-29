# Kite & Click website

The website for Kite & Click, built with Vite, React (JavaScript) and Tailwind CSS.

## Run it locally

You need [Node.js](https://nodejs.org) 22.12 or newer.

```sh
npm install
npm run dev
```

Open http://localhost:5173. To check the production version, run `npm run build` and then `npm run preview`.

Before you push, `npm run lint` checks the code for mistakes.

## Change the WhatsApp number

Edit `WHATSAPP_NUMBER` in `src/config.js`: 10 digits, no spaces or +91. The form, buttons, footer and Google business data all use it.

## Swap a screenshot

Take a screenshot at least 1376 x 860 pixels, then run this with the client's short name and the path to your image:

```sh
npm run screenshot -- mba "C:\path\to\new-screenshot.png"
```

It crops the image to the top 16:10 part and replaces the four WebP files in `src/assets/`. The current names are `mba` (MBA Safar), `gfs` (Global FUT Services) and `sfa` (Static Football Academy).

## Add a case study

1. Make its screenshot with a new short name, using lowercase letters and numbers only:

   ```sh
   npm run screenshot -- newclient "C:\path\to\screenshot.png"
   ```

2. Add an entry to the `cases` list in `src/components/SelectedWork.jsx`:

   ```js
   {
     name: 'New Client',
     meta: 'Industry · newclient.com',
     text: 'One or two sentences about what you built.',
     href: 'https://newclient.com',
     image: screenshot('newclient'),
   },
   ```

The two large cards under the hero are a separate list, `previews`, in `src/components/WorkPreview.jsx`.

## Leads and analytics

The demo form opens WhatsApp and also saves each number to a Google Sheet. To set that up, follow `docs/leads-setup.md`.

Google Analytics and Meta Pixel load only when `VITE_GA_ID` and `VITE_META_PIXEL_ID` are set. The events are in `src/lib/analytics.js`. Never send a visitor's phone number to either of them.

## Edit the services page

The services and packages on `/services` are lists in `src/servicesData.js`. The page has its own title and description in `services.html`. The four services on the homepage are in `src/components/Services.jsx`.

## Edit the clinic and coaching pages

The words are in `src/clinics.jsx` and `src/coaching.jsx`, and both use the layout in `src/IndustryPage.jsx`. Titles and descriptions are in `website-design-for-clinics.html` and `website-design-for-coaching-institutes.html`. The links on `/services` and in the footer come from `src/industryLinks.js`.

## WhatsApp demo

`public/whatsapp-demo.html` is a stand-alone page to send to prospects. Add a business type and name to the link to open it as theirs, such as `/whatsapp-demo.html#shop-gupta-sweets`. The types are `general`, `broadband`, `shop`, `coaching` and `clinic`. Everything in it is sample data and it sends no real messages.

## Deploy

`render.yaml` sets the site up as a Render Static Site. Every push to `main` deploys it. Settings such as the leads sheet and analytics IDs are listed in `.env.example`. Their values go in the Render dashboard, not in this repo.

## Where other things live

- Page title, description and share tags: `index.html`, `services.html` and `privacy.html`
- Privacy page text: `src/components/PrivacyContent.jsx`
- Client quotes: `src/clientsData.js`
- "Page not found" page: `404.html` and `src/NotFoundPage.jsx`
- Business data for Google: `src/structuredData.js`
- Colours and fonts: `tailwind.config.js`
- Icons, share image, robots.txt and sitemap: `public/`
