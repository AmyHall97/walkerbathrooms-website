# Project memory

## Product intent & audience

- Service-business lead-gen site with a two-step funnel: survey form → booking a 15-minute call.
- Audience: prospective customers who self-qualify via survey before booking.

## Brand personality & voice

- Conversion-focused, direct; assistant communicates in short, practical updates.

## Visual design & UX direction

- Multi-page site; four pages so far: main/landing page, price-guide page, redirect page, and not-found page.
- Each key page has a designated placeholder container for third-party widget embeds ("price-guide box" on main page, "booking box" on price-guide page).
- Embeds use full-width iframes (`width:100%`) with no borders; rely on provider script for height/behavior.
- Intended visitor flow: main page survey → (GoHighLevel redirect) → price-guide page booking calendar.

## Decisions, constraints & rationale

- GoHighLevel (LeadConnector) widgets used for both survey and booking.
  - Survey widget ID: `2WMDeFllvBiwPLJzCRnG` (main page).
  - Booking widget ID: `5Cte9gSFY0egkKrK5ZEa` (price-guide page, `allow="payment"`).
- Embed code pasted verbatim into placeholders; provider script `https://link.msgsndr.com/js/form_embed.js` included on each page.
- Google Tag Manager snippet (container `GTM-5CMNM3J8`) added to the `<head>` of all pages (loaded async, non-blocking). Only the JS portion was added; the noscript fallback was offered but not requested yet.
- Build is verified after edits; clean build is a release gate.

## Open questions & assumptions

- GoHighLevel survey redirect must be configured within GoHighLevel to point to the price-guide page (not controllable in-site).
- Exact service offering and business name not yet confirmed in context.
- Whether additional pages or placeholder slots exist beyond the pages handled so far.
- Whether GTM noscript fallback should be added to `<body>` for no-JS visitors.