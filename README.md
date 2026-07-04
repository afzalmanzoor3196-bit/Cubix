# Cubix Clone — React + Tailwind Landing Page

A close recreation of cubix.co, built with React (functional components), Tailwind CSS,
and lucide-react icons.

## Setup (VS Code)

```bash
npm install
npm run dev
```

Open the printed local URL (usually http://localhost:5173).

To ship a production build:

```bash
npm run build
```

## File structure

```
cubix-clone/
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components/
        ├── Navbar.jsx
        ├── TextUsTab.jsx
        ├── Hero.jsx
        ├── SuccessStories.jsx
        ├── Stats.jsx
        ├── Process.jsx
        ├── Technologies.jsx
        ├── Testimonials.jsx
        ├── Industries.jsx
        ├── Awards.jsx
        ├── Highlights.jsx
        ├── Blogs.jsx
        ├── FinalCTA.jsx
        └── Footer.jsx
```

## Design tokens (tailwind.config.js)

- `bg-ink` (#0a0a0a) — near-black section background
- `bg-panel` (#111213) — dark card background
- `brand` (#3ee073) — signature green accent, with `brand-light` / `brand-dark` variants
- Fonts: **Plus Jakarta Sans** (display/headings) + **Inter** (body), loaded via Google Fonts in `index.html`

## Notes

- Section images use Unsplash placeholder URLs — swap in your own real photography/screenshots
  before shipping.
- The "Text Us" tab and header CTA both point at `#contact`, which scrolls to the final CTA
  section — wire up your actual contact form/route there.
- `Process.jsx` uses an `IntersectionObserver` to sync the sticky image with the step in view —
  no extra libraries needed.
- Everything is responsive: single-column stacking on mobile, sidebar tabs collapse into a
  horizontal scroll row on `Technologies.jsx` and `Highlights.jsx`.
