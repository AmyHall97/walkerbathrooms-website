# Project memory

## Product intent & audience

- Service-business lead-gen site with a two-step funnel: survey form → booking a 15-minute call.
- Audience: prospective customers who self-qualify via survey before booking.
- Business niche: mobility bathroom installations (wet rooms, walk-in showers/baths, safety adaptations), UK market.

## Brand personality & voice

- Conversion-focused, direct; assistant communicates in short, practical updates.

## Visual design & UX direction

- Multi-page site: main/landing page, price-guide page, redirect page, and not-found page.
- Each key page has a designated placeholder container for third-party widget embeds ("price-guide box" on main page, "booking box" on price-guide page).
- Embeds use full-width iframes (`width:100%`) with no borders; rely on provider script for height/behavior.
- Intended visitor flow: main page survey → (GoHighLevel redirect) → price-guide page booking calendar.
- Brand colour: site uses a purple as its primary callout/accent colour.
- Price-guide cards: keep existing design/colors/fonts; price format is £ sign, comma thousands, en dash with spaces (e.g. £4,495 – £5,995).
- Card grid layout: 6-column grid so desktop shows 3 cards top row + 2 truly centred below; mobile stacks in a single column.
- VAT relief presentation (price-guide page): highlighted callout banner with tick icon directly under the "Which option sounds most like you?" heading; small subtle "VAT relief may apply" pill badge under each guide price, identical across cards; banner stacks vertically on mobile for readability. Home page has no VAT wording (no consistency match needed there).

## Decisions, constraints & rationale

- GoHighLevel (LeadConnector) widgets used for both survey and booking.
  - Survey widget ID: `2WMDeFllvBiwPLJzCRnG` (main page).
  - Booking widget ID: `5Cte9gSFY0egkKrK5ZEa` (price-guide page, `allow="payment"`).
- Embed code pasted verbatim into placeholders; provider script `https://link.msgsndr.com/js/form_embed.js` included on each page.
- Google Tag Manager snippet (container `GTM-5CMNM3J8`) added to the `<head>` of all pages (loaded async, non-blocking). Noscript fallback not yet added.
- Price-guide page final card set (in order): Safety Adaptations £250 – £1,000 (keeps "Most popular" label), Walk-In Shower Conversion £4,495 – £5,995, Walk-In Bath £4,495 – £7,495, Full Wet Room £7,495 – £9,995, Complete Bespoke Mobility Bathroom £6,995 – £9,495.
- Per-card "X% of our customers choose this option" placeholder stat lines removed; card CTAs are "Book My Call" buttons linking to `#calendar`.
- VAT relief messaging added on price-guide page: 0% VAT banner (heading + explanation text per user copy), per-card "VAT relief may apply" badges, and an extra disclaimer sentence ("Guide prices shown include VAT. If you're eligible for VAT relief, your price could be up to 20% lower."). Existing bold VAT note in services section left untouched.
- Build is verified after edits; clean build is a release gate.

## Open questions & assumptions

- GoHighLevel survey redirect must be configured within GoHighLevel to point to the price-guide page (not controllable in-site).
- Business name not yet confirmed in context.
- Whether additional pages or placeholder slots exist beyond the pages handled so far.
- Whether GTM noscript fallback should be added to `<body>` for no-JS visitors.
- Guide prices are labelled as such; confirm whether they're firm quotes or subject to survey.
- Whether the VAT exemption banner/wording should also appear on the home page or other pages for cross-site consistency.