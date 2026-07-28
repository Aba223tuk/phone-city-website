# Phone City — Website

A single-page, mobile-first website for **Phone City** (New Phone City Inc.), the phone repair /
passport photo / money transfer shop at **2153 Bath Ave, Brooklyn, NY 11214**.

## Design

- **Black / white / green**, typography-led and restrained — hairline dividers, a single accent
  green, no decorative effects
- **Mobile-first** — compact hero with call/directions and open-status up front, menu-style
  service list, swipeable review cards (scroll-snap), sticky bottom Call / Directions bar,
  drawer nav, safe-area padding
- **Subtle motion only** — short fade-up on scroll, drawer/action-bar transitions; everything
  respects `prefers-reduced-motion`
- **Live touch** — "Open now / Closed now" status computed in NY time

## Sections

Hero → services list → 3-step repair process + common fixes → money services & passport photos →
review quotes → visit (address, hours, contacts, embedded map) → footer.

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
