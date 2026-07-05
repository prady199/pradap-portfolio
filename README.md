# Pradap S — Portfolio

A premium, animated portfolio built with React 19, TypeScript, Vite, Tailwind CSS,
Framer Motion, GSAP-ready structure, Lenis smooth scroll, and a custom
mouse-reactive canvas background.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

The build output goes to `dist/` — deploy that folder to Vercel, Netlify,
GitHub Pages, or any static host.

## Before you launch — checklist

1. **Resume** — drop your PDF at `public/resume.pdf`. The "Resume" button in
   the hero already links to `/resume.pdf`.
2. **Portrait photo** — open `src/components/About.tsx` and replace the
   placeholder box (the "PS" monogram) with an `<img>` tag pointing at a
   photo you add to `src/assets/` or `public/`.
3. **Contact form** — `src/components/Contact.tsx` currently just shows a
   confirmation message on submit. Wire it to a real endpoint:
   - Easiest: [Formspree](https://formspree.io) or [EmailJS](https://www.emailjs.com/) — just swap the `handleSubmit` function.
   - Or point it at your own backend API.
4. **Project links** — in `src/data/content.ts`, the `projects` array has a
   placeholder `"#"` for each Live Demo link in `src/components/Projects.tsx`.
   Replace with real deployed URLs once available.
5. **Testimonials** — `src/data/content.ts` → `testimonials` array is
   placeholder copy. Swap in real quotes when you have them (or remove the
   section from `App.tsx` if you'd rather launch without it).
6. **Favicon** — a simple generated one lives at `public/favicon.svg`; swap
   for a custom mark if you have one.

## Project structure

```
src/
  components/     All UI sections (Hero, About, Skills, Projects, etc.)
  data/content.ts Single source of truth for all text content — edit here
  hooks/useLenis.ts  Smooth-scroll setup
  index.css       Design tokens, fonts, glass/glow utility classes
tailwind.config.js  Color palette, font families
```

## Design system

- **Colors**: deep navy background (`#0B0F19` / `#111827` / `#1F2937`),
  electric blue (`#2563EB` / `#3B82F6`), cyan glow (`#22D3EE`), soft purple
  glow (`#A78BFA`).
- **Type**: Satoshi (display headings), General Sans (nav/eyebrows/labels),
  Inter (body copy), JetBrains Mono (data/tech labels) — all loaded via CDN
  in `index.css`.
- **Signature element**: the hero's mouse-reactive node network
  (`SignalField.tsx`) — a lightweight canvas constellation that reacts to
  cursor movement, meant to evoke systems/network thinking.

## Notes on scope

This ships with: page-load sequence, Lenis smooth scroll, scroll-triggered
reveals throughout, a custom cursor, tilt-on-hover skill cards with animated
progress rings, animated counters, a mouse-follow ambient glow, and a subtle
noise texture overlay.

Three.js, Spline, and Lottie were listed in the original brief as available
tools but were intentionally left out of this first pass — they need real
3D assets/scenes to look good rather than generic filler, and would meaningfully
increase bundle size for a personal site. The `SignalField` canvas component
gives a similar "alive" feeling without that cost. If you want a real Spline
scene or Lottie animation embedded later, drop the asset URL/export and it's
a quick addition to `Hero.tsx`.
