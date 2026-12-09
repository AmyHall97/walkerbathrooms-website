# Project memory

## Product intent & audience

- Service-business lead-gen site with a two-step funnel: survey form → booking a 15-minute call.
- Audience: prospective customers who self-qualify via survey before booking.
- Business niche: mobility bathroom installations (wet rooms, walk-in showers/baths, safety adaptations), UK market.
- VAT exemption is a key marketing message; a VAT exempt banner is a prominent feature on the main conversion pages.

## Brand personality & voice

- Conversion-focused, direct; assistant communicates in short, practical updates.
- Trust-building reassurance messaging (e.g. VAT exemption) sits alongside conversion CTAs.

## Visual design & UX direction

- Multi-page site: main/landing page, price-guide page, redirect page, and not-found page.
- Each key page has a designated placeholder container for third-party widget embeds ("price-guide box" on main page, "booking box" on price-guide page).
- Embeds use full-width iframes (`width:100%`) with no borders; rely on provider script for height/behavior.
- Intended visitor flow: main page survey → (GoHighLevel redirect) → price-guide page booking calendar.
- Price-guide cards: keep existing design/colors/fonts; price format is £ sign, comma thousands, en dash with spaces (e.g. £4,495 – £5,995).
- Card grid layout: 6-column grid so desktop shows 3 cards top row + 2 truly centred below; mobile stacks in a single column.
- VAT exempt banner (identical on `/` and `/price-guide`, placed directly under the header):
  - Full-width deep purple strip (#241b3a) with white text; gold circular badge with "£" icon on the left.
  - Bold heading "Mobility Bathrooms Are VAT Exempt" + supporting line "No VAT to pay on your new mobility bathroom".
  - "Book My Call" button on the right, styled like other site buttons; links to main CTA on home, `#calendar` on price-guide page.
  - Comfortable padding, subtle shadow, fade-in on load; mobile stacks badge/text/button vertically, all centred, heading stays large.
- Site brand colours include deep purple (#241b3a) and gold accents; "Book My Call" is the recurring CTA label.
- `#calendar` is the anchor for the booking section on the price-guide page.

## Decisions, constraints & rationale

- GoHighLevel (LeadConnector) widgets used for both survey and booking.
  - Survey widget ID: `2WMDeFllvBiwPLJzCRnG` (main page).
  - Booking widget ID: `5Cte9gSFY0egkKrK5ZEa` (price-guide page, `allow="payment"`).
- Embed code pasted verbatim into placeholders; provider script `https://link.msgsndr.com/js/form_embed.js` included on each page.
- Google Tag Manager snippet (container `GTM-5CMNM3J8`) added to the `<head>` of all pages (loaded async, non-blocking). Noscript fallback not yet added.
- Price-guide page final card set (in order): Safety Adaptations £250 – £1,000 (keeps "Most popular" label), Walk-In Shower Conversion £4,495 – £5,995, Walk-In Bath £4,495 – £7,495 (added fifth card), Full Wet Room £7,495 – £9,995, Complete Bespoke Mobility Bathroom £6,995 – £9,495.
- Per-card "X% of our customers choose this option" placeholder stat lines removed; card CTAs are "Book My Call" buttons linking to `#calendar`.
- VAT banner added to both pages via shared markup/style; banner is currently the only VAT messaging — earlier requested removals (the "0% VAT" box above the price cards, per-card "VAT relief may apply" lines, and the VAT sentence in the disclaimer) are pending user confirmation.
- Build is verified after edits; clean build is a release gate.

## Open questions & assumptions

- GoHighLevel survey redirect must be configured within GoHighLevel to point to the price-guide page (not controllable in-site).
- Business name not yet confirmed in context.
- Whether additional pages or placeholder slots exist beyond the pages handled so far.
- Whether GTM noscript fallback should be added to `<body>` for no-JS visitors.
- Guide prices are labelled as such; confirm whether they're firm quotes or subject to survey.
- Awaiting user confirmation on removing remaining VAT references (0% VAT box, per-card VAT relief lines, disclaimer VAT sentence) so the banner is the sole VAT messaging.