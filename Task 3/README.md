# Responsive Navbar (React + Tailwind CSS)

A responsive navigation bar built with React, Vite, and Tailwind CSS v4, featuring a sticky frosted header, desktop dropdown menu, active section tracking, and an animated mobile hamburger menu.

## Features

- **Mobile hamburger menu**: Smooth morphing icon (bars to X), animated slide-down drawer (`md:hidden`), backdrop scrim, and body scroll lock.
- **Desktop dropdown & mobile accordion**: The `Solutions` submenu renders as a floating dropdown on desktop and an expandable accordion on mobile.
- **Active link tracking**: Highlights the active navigation link as you scroll or click between sections.
- **Accessibility**: Semantic `<header>` and `<nav>`, `aria-expanded`, `aria-controls`, `aria-current`, `inert` hidden panels, focus-visible rings, and `Escape` key support.
- **Sticky glass header**: Transitions to a frosted `backdrop-blur` surface with border and subtle shadow on scroll.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Project Structure

- `src/components/Navbar.jsx` — Reusable responsive navbar component
- `src/App.jsx` — Demo page with anchored sections and `IntersectionObserver` scrollspy
- `src/index.css` — Tailwind CSS v4 import and base font configuration
