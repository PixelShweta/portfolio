# Shweta Ubale — Portfolio 2026

A cyberpunk-styled personal portfolio for **Shweta S. Ubale**, Frontend Developer & UI/UX Designer based in Pune, India.

Built with **React**, **Vite** and **Framer Motion**.

## Features

- Neon grid, glitch type, scanlines and torn-paper poster sections
- Click the photo in "PORTF◉LIO" to cycle through photos
- Draggable stickers and polaroids
- Interactive terminal (`help`, `projects`, `sudo hire-me`, `coffee`…)
- Colour themes: Neon, Matrix, Vapor
- Hidden party mode (hint: ↑ ↑ ↓ ↓ ← → ← → B A)
- Fully responsive, respects `prefers-reduced-motion`

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Editing content

All text (bio, skills, experience, education, projects, gallery captions) lives in [`src/data.js`](src/data.js). Photos are in `public/img`.

## Structure

```
src/
  data.js              content
  theme.js             colour themes + party mode trigger
  components/
    Hero.jsx  About.jsx  Band.jsx  Projects.jsx
    Studio.jsx  Terminal.jsx  Contact.jsx
    FunLayer.jsx       cursor, click bursts, easter eggs
```
