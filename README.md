# Personal Portfolio Website

**Project 1 — CK Tech Hub AI Generalist Program Capstone**

**Live Site:** https://portfolio-rho-vert-22.vercel.app
**GitHub Repo:** https://github.com/Gagandeep61/portfolio

---

## About

Personal portfolio for Gagandeep Singh — CS undergraduate at GNDEC Ludhiana.
Built to showcase backend and AI engineering projects, open source contributions,
and certifications.

---

## Sections Covered

| Section | Status |
|---|---|
| Hero | ✅ |
| About Me | ✅ |
| Education | ✅ |
| Skills | ✅ |
| Projects | ✅ |
| Experience & Achievements | ✅ |
| Certifications | ✅ |
| Resume Download | ✅ |
| Contact | ✅ |
| Social Media Links | ✅ |
| Footer | ✅ |
| Responsive Design | ✅ |
| Dark / Light Mode | ✅ |
| Smooth Animations | ✅ |

---

## Tech Stack

- **HTML5** — semantic markup, single-page structure
- **CSS3** — custom design tokens, CSS Grid/Flexbox, dark mode via `data-theme`, responsive breakpoints
- **Vanilla JavaScript** — theme toggle, mobile nav, scroll-reveal via IntersectionObserver, active nav highlighting
- **Google Fonts** — Source Serif 4, Inter, IBM Plex Mono
- **Deployment** — Vercel (static, no build step)

---

## Project Structure

```
portfolio/
├── index.html           ← all page sections
├── style.css            ← design tokens, layout, dark mode, responsive
├── script.js            ← theme toggle, mobile nav, animations
├── assets/
│   └── Gagandeep_Singh_Resume.pdf
├── README.md
└── Prompt.md            ← prompts used during development
```

---

## Features

- **Dark/Light mode** — toggle in navbar, persists via `localStorage`, respects `prefers-color-scheme`
- **Scroll animations** — progressive enhancement; content visible even if JS fails
- **Responsive** — tested at 375px (mobile), 768px (tablet), 1440px (desktop)
- **Accessible** — skip link, visible focus states, `prefers-reduced-motion` support
- **Resume download** — direct PDF download from Hero section

---

## Local Development

No build step required:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

---

## AI Tool Used

Claude (Anthropic) — all prompts logged in `Prompt.md`
