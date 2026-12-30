# Hrithik Kumar Yadav — Personal Portfolio

An immersive, interactive developer portfolio showcasing my projects, technical skills, experience, leadership activities, and development journey.

Designed with a distinctive editorial clay-inspired aesthetic, interactive scroll choreography, custom visual textures, and a bespoke 3D portrait bust.

Built using HTML5, CSS3, and Vanilla JavaScript without any external build tools or frameworks.

---

## Overview

This portfolio is designed to present my work and technical capabilities through an interactive visual experience rather than a conventional static portfolio layout.

It combines custom animations, immersive transitions, interactive project showcases, and an experimental vector search visualization.

## Key Features

### 1. Interactive Hero Experience
- Fullscreen clay-style 3D portrait bust.
- Muted sage-olive background (`#919f84`).
- Subtle mouse-based parallax interaction.
- Custom viewfinder-inspired interface.
- Corner crosshairs and inset framing.
- Floating GitHub, LinkedIn, and Contact controls.

### 2. Scroll-Based Visual Choreography
- Fixed fullscreen visual stage.
- Smooth portrait transitions during scrolling.
- Zoomed portrait composition.
- Frosted-glass résumé timeline.
- Transition into a dark visual stage.
- Sticky horizontal Works gallery.

### 3. Custom Analog Texture System
- Procedural HTML5 Canvas texture generation.
- Diagonal ribbed-knit pattern.
- Speckled paper-grain effect.
- Viewport-wide texture overlay.
- CSS blending using `mix-blend-mode: multiply`.

### 4. Interactive Project Case Studies

Explore projects, technical work, and achievements through floating case-study modals.

Featured sections include:

- CareerIQ AI
- VectorDB (C++)
- Mango SaaS
- Uncle Fab & Tensorik
- Hack for Impact — IIIT Delhi
- ISTE Leadership
- Complete Technical Stack

### 5. Interactive VectorDB Lab

An embedded interactive 2D vector search visualization.

**Features:**
- 90 clustered vectors.
- Interactive click-and-drag functionality.
- Live search visualization.
- Comparison of three search algorithms:
  - HNSW
  - KD-Tree
  - Brute-Force

---

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Structure and content |
| CSS3 | Styling, layout, animations |
| Vanilla JavaScript | Interactions and application logic |
| HTML5 Canvas | Procedural textures |
| JavaScript Modules | Code organization |
| CSS Transforms | Visual transitions and parallax |

---

## Project Structure

```text
Portfolio/
│
├── index.html
│
├── assets/
│   └── hero-bust.jpg
│
├── styles/
│   └── main.css
│
└── js/
    ├── data.js
    ├── texture.js
    ├── vectordb-lab.js
    └── app.js
```

## Customization

To update personal profile links, open:

`js/data.js`

Locate `profile.links` and update the following values:

- `github` — GitHub profile URL.
- `linkedin` — LinkedIn profile URL.
- `mangoRepo` — Mango SaaS repository URL.

---

## Running Locally

1. Clone the repository.
2. Open the project folder in VS Code.
3. Open `index.html` using Live Server or a local development server.
4. Explore the portfolio in your browser.

No npm installation, bundler, or external build process is required.

---

## Author

**Hrithik Kumar Yadav**

GitHub: https://github.com/HrithiKKY

Portfolio Repository: https://github.com/HrithiKKY/portfolio

---

