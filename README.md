# SPACEFY INTERIOR

Luxury scroll-animation website for ultra-premium architectural design and high-end interior decoration.

## Stack

- Next.js 14 (App Router, TypeScript)
- Tailwind CSS
- HTML5 Canvas (no Three.js / GSAP)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Frames

Video frames live in `public/frames/` as WebP (`frame_0001.webp` …).

To re-extract from source video:

```bash
ffmpeg -y -i scroll-animation.mp4 -vf fps=30 -c:v libwebp -lossless 0 -q:v 75 -compression_level 4 -f image2 public/frames/frame_%04d.webp
```

## Deploy

Deploy to Vercel. Frame assets are cached aggressively via `next.config.js` headers.
