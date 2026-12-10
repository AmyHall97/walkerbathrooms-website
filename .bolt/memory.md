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
- Price-guide cards: keep existing design/colors/fonts; price format is £ sign, comma thousands, en dash with spaces (e.g. £4,495 – £5,995).
- Card grid layout: 6-column grid so desktop shows 3 cards top row + 2 truly centred below; mobile stacks in a single column.
- VAT exemption banner: standalone centred card (same max-width as price card grid), dark background with low-opacity pink (#d966a8) → purple (#7c5cff) gradient glow, 1px pink-to-purple gradient border, ~20px rounded corners, soft outer glow, ~32px/40px padding. Left: ~72px gold circular "£" badge with gold glow. Right: pink letter-spaced uppercase "GOOD NEWS" label, bold white "Mobility Bathrooms Are VAT Exempt" heading, lighter grey subline "No VAT to pay on your new mobility bathroom". Gentle fade-and-rise scroll-in animation (skipped under prefers-reduced-motion). Mobile: badge stacks on top, text centred, heading stays large. Banner has no button.
- Banner placements: home page just below the hero; price-guide page directly above the price cards, under the "Which option sounds most like you?" heading.

## Decisions, constraints & rationale

- GoHighLevel (LeadConnector) widgets used for both survey and booking.
  - Survey widget ID: `2WMDeFllvBiwPLJzCRnG` (main page).
  - Booking widget ID: `5Cte9gSFY0egkKrK5ZEa` (price-guide page, `allow="payment"`).
- Embed code pasted verbatim into placeholders; provider script `https://link.msgsndr.com/js/form_embed.js` included on each page.
- Google tag manager: replaced old GTM container (`GTM-5CMNM3J8`) with new tag/script for container `GTM-NKBPRWXL`, pasted immediately after `<head>` on all four pages (home, price-guide, redirect, not-found), one tag per page. Same placement as the previous tag. Noscript fallback still not added.
- Price-guide page final card set (in order): Safety Adaptations £250 – £1,000 (keeps "Most popular" label), Walk-In Shower Conversion £4,495 – £5,995, Walk-In Bath £4,495 – £7,495, Full Wet Room £7,495 – £9,995, Complete Bespoke Mobility Bathroom £6,995 – £9,495.
- Per-card "X% of our customers choose this option" placeholder stat lines removed; card CTAs are "Book My Call" buttons linking to `#calendar`.
- Build is verified after edits; clean build is a release gate.
- The user's earlier assumption of a VAT banner strip with "Book My Call" button under the header was incorrect — no such strip existed; the new banner card was added fresh in the two requested spots, nothing removed.

## Open questions & assumptions

- GoHighLevel survey redirect must be configured within GoHighLevel to point to the price-guide page (not controllable in-site).
- Business name not yet confirmed in context.
- Whether additional pages or placeholder slots exist beyond the four pages handled so far.
- Whether a GTM noscript fallback should be added to `<body>` for no-JS visitors (still absent after container swap).
- Whether any analytics config (gtag 'config' for the new container) needs adding — the provided snippet has no config call.
- Guide prices are labelled as such; confirm whether they're firm quotes or subject to survey.
- A lower VAT relief text note on the price-guide page uses hedged wording ("may not have to pay VAT") which now conflicts with the banner's absolute exemption claim; user hasn't yet said whether to remove/reword it.