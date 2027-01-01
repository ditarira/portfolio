# Portfolio — Diturie Afrodhiti Rira

Personal portfolio website showcasing my frontend development work, full-stack projects, experience, and background in Cybersecurity & AI. Built with plain HTML, CSS, and vanilla JavaScript for fast load times and zero build overhead.

**Live Site:** `https://your-vercel-url.vercel.app` *(update after deploying)*  
**GitHub Pages:** `https://ditarira.github.io`

---

## Features

- **Responsive Layout:** Adapts cleanly across desktop, tablet, and mobile viewports with a collapsible navigation drawer.
- **Interactive Motion:** Ambient hero aurora, subtle 3D desktop tilt on project cards, staggered scroll reveals, and a scroll progress bar (respects `prefers-reduced-motion`).
- **Project Case-Study Drawer:** Click any project card to preview details, tech stack, and links in a modal `<dialog>` without leaving the page.
- **Photography Lightbox:** Full-resolution image previews using the native HTML `<dialog>` element.
- **Command Palette (`Ctrl+K` / `⌘K`):** Quick keyboard-accessible navigation, clipboard email copy with toast feedback, and optional view modes.
- **Working Contact Form:** Powered by [Formspree](https://formspree.io/) (`@formspree/ajax`) with inline validation, honeypot spam protection, and a no-JS HTML fallback.
- **Resume Download:** Direct download link for `cv.pdf`.

---

## Tech Stack

- **Markup & Styling:** HTML5, CSS3 (Grid, Flexbox, custom properties, `backdrop-filter`)
- **Interactivity:** Vanilla JavaScript (ES6+, IntersectionObserver, native `<dialog>`)
- **Forms:** Formspree AJAX CDN (`@formspree/ajax@1`)
- **Icons & Fonts:** Font Awesome, Google Fonts (`Google Sans`)
- **Hosting:** Vercel / GitHub Pages

---

## Project Structure

```text
├── index.html      # Main markup, sections, dialogs, and Formspree setup
├── styles.css      # Theme variables, layout, animations, and responsive rules
├── script.js       # Navigation, lightbox, scroll reveals, tilt, drawer, and HUD
├── cv.pdf          # Downloadable resume
├── images/         # Profile photo, project screenshots, and photography gallery
└── README.md
