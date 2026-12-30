# About Hrithik — Editorial Clay-Portrait Portfolio

Redesigned in the tactile editorial aesthetic of `about.senbuzy.com` using Hrithik Kumar Yadav's resume data, zero external build step, and a bespoke clay-style 3D portrait bust (`assets/hero-bust.jpg`).

## Key Highlights
- **Fixed Stage + Scroll Choreography** — Fullscreen clay-motion bust on a muted sage-olive backdrop (`#919f84`) with subtle mouse parallax, transitioning smoothly into a zoomed left-side portrait behind the frosted `.glass-rail` Résumé timeline, then into a moody dark stage for the **sticky horizontal Works gallery**.
- **Tactile Analog Overlay** — Lightweight procedural HTML5 Canvas diagonal ribbed knit & speckled paper-grain texture (`js/texture.js`) blended across the entire viewport with `mix-blend-mode: multiply`.
- **Hero Viewfinder Chrome** — Corner `+` crosshairs, inset frame, metadata corners (`HRITHIK KUMAR YADAV`, `PORTFOLIO — 2026`, `CODE · SYSTEMS · AI`, `BASED IN CHANDIGARH`), and minimal floating top-right controls (`GitHub`, `LinkedIn`, `Contact`).
- **Floating Case-Study Modals** — Click any row across the 4 horizontal Works panels to inspect **CareerIQ AI**, **VectorDB (C++)**, **Mango SaaS**, **Uncle Fab & Tensorik**, **Hack for Impact IIIT Delhi**, **ISTE Leadership**, or the **Complete Technical Stack**.
- **Embedded Interactive VectorDB Lab** — Inside Panel `02 → Interactive 2D Search Lab`, click or drag to compare **HNSW**, **KD-Tree**, and **Brute-Force** live on 90 clustered vectors.

## Customize Links
Open `js/data.js` and fill in `profile.links`:
- `github` — your GitHub profile URL
- `linkedin` — your LinkedIn profile URL
- `mangoRepo` — your Mango SaaS repository URL

## Folder Structure
```text
Portfolio/
├── index.html
├── assets/hero-bust.jpg
├── styles/main.css
└── js/
    ├── data.js
    ├── texture.js
    ├── vectordb-lab.js
    └── app.js
```
