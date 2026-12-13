# Agnevon AI Academy — AI Developer Bootcamp website

Website for the 12-week live AI Developer Bootcamp by Agnevon AI Academy.

## Pages
- `index.html` — home: hero, short "why" teaser, curriculum teaser, instructor section, fees teaser and the apply form
- `curriculum.html` — full week-by-week roadmap, projects and the learning method
- `why-agnevon.html` — the problem it solves, why Agnevon, comparison table, student review and who should join
- `fees-faqs.html` — fees, what's included, certificate criteria and all FAQs

## Shared files
- `styles.css` — all styles
- `app.js` — navigation and all interactive content; each block only runs on pages that contain its section
- `agnevon-logo.png` — approved Agnevon logo
- `durgasree-chowdhary.jpg` — instructor photo

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder. No build step needed.

## Publish with GitHub Pages
Settings → Pages → Deploy from branch → `main` / root.

## Editing content
Most content (curriculum stages, projects, comparison rows, FAQs, fees) lives in plain arrays in `app.js`.
The header links are the `NAV` array near the top of `app.js`.
