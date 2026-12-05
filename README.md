# AM Restaurant

A responsive, frontend-only restaurant website, built with React, TypeScript, Vite and Lucide. Deployed through GitHub Actions to GitHub Pages.

## Develop

Requires Node.js 24. Run `npm ci`, then `npm run dev`. `npm test` checks browser-compatible phone validation and encoded email/WhatsApp handoffs. `npm run build` checks TypeScript and builds `dist/`; `npm run preview` serves the production build.

## Content and configuration

Edit `src/config.ts` for contact details, WhatsApp number (international digits), verified address, hours, Google Maps URL, social accounts, currency, menu, dietary labels, availability, testimonials and event ideas. Empty contact and social fields are omitted rather than presented as fake links. The monogram is in the Brand component, and the application favicon is `public/favicon.svg`.

All menu entries are clearly labelled samples. No prices, reviews, opening hours, address or awards are invented. Replace stock imagery with real restaurant photography when available. Ingredient and dietary claims on the sample menu are illustrative and require restaurant verification. Enquiry times are provisional configurable values, not actual opening hours.

Reservation and contact forms validate details and prepare a message locally. Configured email and WhatsApp links open the customer's own app to send the message; no server stores it and no booking is confirmed. With neither receiving address configured, customers can copy the message and see an explicit configuration notice. Do not accept online reservations until a verified receiving channel is configured. Do not add sensitive data to analytics or browser storage.

Testimonials render only when genuine approved quotes are configured. Map and social links appear only when real URLs are configured. Restaurant structured data includes only the supplied name and verified website URL; no unverified business facts are published.

## Deployment

Workflow: `.github/workflows/deploy.yml`. GitHub Pages source must be GitHub Actions. Vite's base is `/am-restaurant/`. Hash-based page navigation works on static hosting without a server fallback. A custom `404.html` provides recovery for unknown paths. The canonical URL, sitemap and robots file target `https://andrewmadume.github.io/am-restaurant/`; update them if using a custom domain.

## Photography

Locally hosted, optimized stock photographs downloaded from Unsplash image URLs (see `download-images.mjs`). License: https://unsplash.com/license. These photos are illustrative, not photographs of AM Restaurant. Original image IDs are retained in the download script. Hero imagery is eager-loaded; lower images are lazy-loaded.
