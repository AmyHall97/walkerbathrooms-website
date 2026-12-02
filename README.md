# walkerbathrooms-website

Two-page guide-price lead funnel for **Walker Bathrooms** (mobility bathrooms, Chester & Cheshire).

| URL | File | Purpose |
| --- | --- | --- |
| `/` | `index.html` | Page 1: opt-in. GHL survey embed. No prices; every button scrolls to `#form`. |
| `/price-guide` | `price-guide.html` | Page 2: guide-price cards + always-visible GHL calendar (`#calendar`). |
| `/guide-price` | `guide-price.html` | Redirects to `/price-guide`. |
| anything else | `404.html` | Not-found page. |

Flat file structure on purpose (no folders), because GitHub's web upload flattens folders.

## Commands

```bash
npm install
npm run dev       # local dev, /price-guide and /guide-price rewritten to price-guide.html
npm run build     # outputs ./dist
npm run preview   # serve ./dist (same rewrites)
npx wrangler deploy
```

## Cloudflare

Worker config is in `wrangler.jsonc` (assets from `./dist`, `auto-trailing-slash`, `404-page`).
Build command: `npm run build` · Deploy command: `npx wrangler deploy`.
Custom domain: `price-guide.<domain>`.

## Placeholders to replace (search for `PLACEHOLDER` / `GHL`)

- `GHL SURVEY EMBED GOES HERE` in `index.html`: replace the whole `<div id="ghl-form-placeholder">` with the survey embed code, unchanged.
- `GHL CALENDAR EMBED GOES HERE` in `price-guide.html`: replace the whole `<div id="ghl-calendar-placeholder">` with the calendar embed code, unchanged.
- `PLACEHOLDER: GUIDE PRICE` in `price-guide.html`: four `£X,XXX – £X,XXX` values.
- `PLACEHOLDER: SALES STAT` in `price-guide.html`: four `X% of our customers` lines.
- `PLACEHOLDER: "Most popular" flag`: confirm which tier sells most.
- `VERIFY` comment on the VAT relief callout.

In GoHighLevel, set the survey redirect to `https://price-guide.<domain>/price-guide`.

## Rules (do not break when editing)

1. No contact info anywhere: no phone, email, address, `tel:` or `mailto:`.
2. Nav = logo + one CTA only. Page 1: "Get Your Free Price Guide" → `#form`. Page 2: "Book My Call" → `#calendar`.
3. Page 1 has no prices and no links except `#form`.
4. Footer: plain text only, no links, no coverage area.
5. Page 2 calendar section is always visible.
6. Pink accent (`#DA64A7`) only on buttons and badges.
