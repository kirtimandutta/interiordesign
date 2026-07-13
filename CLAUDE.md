# SPACEFY INTERIOR Project Context

## Project Overview
**SPACEFY INTERIOR** is an ultra-premium, high-end architectural scroll-animation website.
- Stack: Next.js 14 (App Router, TypeScript), Tailwind CSS, HTML5 Canvas API
- No Three.js. No GSAP. Canvas + Pure IntersectionObserver/Scroll Hooks only.
- Fonts: Cormorant Garamond (headings) + Inter (body) from Google Fonts
- Deploy target: Vercel

## Frame Sync
- Track container: `h-[600vh]`
- Canvas wrapper: `sticky top-0 h-screen w-full overflow-hidden`
- Indexing: `Math.min(maxFrames, Math.floor(scrollFraction * TOTAL_FRAMES))` where `scrollFraction` is progress through the pin track (0–1)

## Key Paths
- `src/hooks/useScrollProgress.ts` — pin-track progress + frame index
- `src/hooks/useFramePreloader.ts` — in-memory `HTMLImageElement` preload
- `src/components/ScrollCanvas.tsx` — cover-fit canvas draw + `transform-gpu`
- `src/components/TextOverlays.tsx` — act narrative (`pointer-events-none`)
- `src/components/Navbar.tsx` — floating nav over canvas
