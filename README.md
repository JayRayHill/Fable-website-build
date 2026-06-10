# Double Divots ⛳

**Golf for the rest of us.** A modern e-commerce site for Double Divots — golf apparel for players who love the game more than their scorecard.

## What's inside

- **`index.html`** — Home page: animated hero, scrolling marquee, collection cards, best sellers, brand story with animated stats, testimonials, and newsletter signup.
- **`shop.html`** — Full product catalog with category filters (Tops / Headwear / Bottoms / Accessories) and deep-linkable filter URLs (e.g. `shop.html#headwear`).
- **`css/styles.css`** — All styling, motion, and responsive layout.
- **`js/products.js`** — Product catalog with hand-drawn SVG artwork for every item (fully self-contained, no image hosting needed).
- **`js/main.js`** — Cart drawer (persisted in `localStorage`), quick-view modals, filters, scroll reveals, animated counters, mobile nav.

## Features

- 🛒 Working cart with quantity controls, free-shipping progress bar, and persistence across visits
- 👀 Quick-view product modals with size selection
- 🎞️ Motion everywhere: staggered hero text reveal, floating golf ball, infinite marquees, scroll-triggered fade-ups, hover lifts, animated stat counters
- 📱 Fully responsive (desktop → tablet → mobile with burger menu)
- ♿ Respects `prefers-reduced-motion`
- ⚡ Zero dependencies, zero build step — pure HTML/CSS/JS

## Run it

No build needed. Open `index.html` directly, or serve locally:

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

Deploys as-is to GitHub Pages, Netlify, Vercel, or any static host.

## Brand

- **Palette:** Deep green `#0b3d2e` · Cream `#fffdf6` · Lime `#e8fb5a` · Orange `#ff5c39` · Ink `#10131a`
- **Type:** Archivo (display) + Inter (body)
- **Voice:** Self-aware, fun, for the weekend warrior. *Swing hard. Look good. Repeat.*
