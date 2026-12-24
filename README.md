# Kite & Click website

The website for Kite & Click, built with Vite, React (JavaScript) and Tailwind CSS.

## Run it locally

You need [Node.js](https://nodejs.org) 22.12 or newer.

```sh
npm install
npm run dev
```

Open http://localhost:5173. To check the production version, run `npm run build` and then `npm run preview`.

To get form leads by email while testing, follow the steps in `.env.example`.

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

## Edit the services page

The services and packages on `/services` are lists in `src/servicesData.js`. The page has its own title and description in `services.html`. The four services on the homepage are in `src/components/Services.jsx`.

## Deploy

`render.yaml` sets the site up as a Render Static Site. Every push to `main` deploys it. The optional `VITE_WEB3FORMS_KEY` is set in the Render dashboard, not in this repo.

## Where other things live

- Page title, description and share tags: `index.html` and `services.html`
- Business data for Google: `src/structuredData.js`
- Colours and fonts: `tailwind.config.js`
- Icons, share image, robots.txt and sitemap: `public/`
