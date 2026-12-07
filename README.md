# G.T. College (優才書院) — 28-Page Static HTML Website

Traditional multi-page HTML/CSS/JS website (no React, no build step) ready for **Vercel** deployment with a custom domain.

## Folder Structure
- `*.html` — 28 standalone, independently editable HTML pages
- `css/style.css` — Shared responsive stylesheet
- `js/main.js` — Navigation, accordions, filters, forms, and **GTM `dataLayer` (`whatsapp_click`)** tracking
- `images/` — Crest, campus, IB diagram, and social OG SVG assets
- `sitemap.xml` & `robots.txt` — Full 28-page SEO indexing files
- `vercel.json` — Clean URLs (`cleanUrls: true`) and security headers

## Before Going Live (3 Quick Find & Replace Updates)
1. **Custom Domain:** Replace `https://www.gtcollege.edu.hk` across `.html`, `sitemap.xml`, and `robots.txt` with your live domain.
2. **Google Tag Manager:** Replace `GTM-XXXXXXX` in all 28 `.html` files with your GTM Container ID.
3. **WhatsApp Number:** Replace `8526542xxxx` / `852-6542xxxx` with your full official WhatsApp number.

## GA4 Event Setup in GTM
`js/main.js` pushes the following event to `window.dataLayer` on every WhatsApp click:
- **Event Name:** `whatsapp_click`
- **Parameters:** `event_category`, `event_label`, `whatsapp_number`, `link_url`, `page_path`, `page_title`

In GTM, create a **Custom Event Trigger** matching `whatsapp_click` and link it to a **GA4 Event Tag**.
