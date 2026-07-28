# Phone City — Website

A single-page, mobile-first website for **Phone City** (New Phone City Inc.), the phone repair /
passport photo / money transfer shop at **2153 Bath Ave, Brooklyn, NY 11214**.

## Design

- **"Neon storefront" vibe** — dark navy background, electric-cyan glow for the tech/repair side,
  warm amber for the money-services counter, echoing the lit-up sign of a Brooklyn corner phone shop
- **Mobile-first** — sticky bottom Call / Directions bar, right-side drawer nav, thumb-sized buttons,
  `100svh` hero, safe-area padding
- **Clean animations** — scroll-reveal with stagger, animated stat counters, service ticker marquee,
  breathing neon title, pointer-tracking card glow, floating desktop phone mock; everything respects
  `prefers-reduced-motion`
- **Live touches** — "Open now / Opens 10 AM" pill computed in NY time, live clock on the phone mock

## Sections

Hero → services ticker → 6 service cards → stats strip → 3-step repair process + common fixes →
money services panel (Western Union / MoneyGram / Ria / passport photos) → review quotes →
visit (address, hours, contacts, embedded map) → footer.

## Files

- `index.html` — structure and content
- `styles.css` — theme, layout, animations (mobile-first with `640px` / `900px` breakpoints)
- `script.js` — drawer nav, reveal/counter animations, open-status logic, action bar
- `RESEARCH.md` — compiled business research and sources

No build step — open `index.html` directly, or serve locally:

```bash
python3 -m http.server 8000
```

## Business info used

- **Name:** Phone City (New Phone City Inc.)
- **Address:** 2153 Bath Ave, Brooklyn, NY 11214
- **Phone:** (347) 713-1537 · MoneyGram desk (516) 849-7194
- **Hours:** Daily 10 AM – 8 PM (listed across directories; owner should verify)
- **Google Maps:** https://maps.app.goo.gl/qQqzXWkA3QyjrrJx7

See `RESEARCH.md` for full sources and caveats.
