# Ayush Hirpara — Portfolio

React + Vite + TypeScript. Motion: GSAP + ScrollTrigger (timelines, scroll reveals, pinning, string physics) and Framer Motion (buttons, nav state, contact overlay).

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build
npm run lint
npm run images     # regenerate public/images from portrait-source.jpeg
```

## Content

All content lives in `src/data/profile.ts` and comes from the resume. Values marked `CONFIG` are not in the resume:

- `projects[skorx].url` — Google Play link for Skorx (currently `null`, so no link is shown)
- `projects[crocco].url` — Google Play link for Crocco (currently `null`)

## Structure

- `src/components/Flashlight.tsx` — reusable torch reveal (`base`, revealed `children`, `foreground`; `radius`, `core`, `glow`, `rest`, `smoothing`)
- `src/components/Hero.tsx` — opening timeline and portrait under the flashlight
- `src/components/Work.tsx` + `ProjectPlates.tsx` — case studies with schematic diagrams
- `src/components/Collaborate.tsx` + `HandIllustration.tsx` + `ContactOverlay.tsx` — Hire Me section
