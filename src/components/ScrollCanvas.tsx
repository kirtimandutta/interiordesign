"use client";

import { useEffect, useRef } from "react";
import {
  MOBILE_BREAKPOINT,
  MOBILE_FRAME_STEP,
  TOTAL_FRAMES,
} from "@/lib/constants";

interface ScrollCanvasProps {
  progress: number;
  imagesRef: React.RefObject<(HTMLImageElement | null)[]>;
  ready: boolean;
}

/**
 * Full-viewport canvas with aspect-cover draw.
 * Frame index is always floored + clamped; missing cache slots fall back
 * to the nearest loaded frame so the surface never blanks mid-scroll.
 */
export default function ScrollCanvas({
  progress,
  imagesRef,
  ready,
}: ScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(progress);
  const lastDrawn = useRef(-1);
  const lastGood = useRef<HTMLImageElement | null>(null);
  const rafRef = useRef(0);

  progressRef.current = progress;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastDrawn.current = -1;
    };

    const pickImage = (targetIndex: number, cache: (HTMLImageElement | null)[]) => {
      const direct = cache[targetIndex];
      if (direct?.complete && direct.naturalWidth > 0) return direct;

      for (let d = 1; d < TOTAL_FRAMES; d++) {
        const lo = cache[targetIndex - d];
        if (lo?.complete && lo.naturalWidth > 0) return lo;
        const hi = cache[targetIndex + d];
        if (hi?.complete && hi.naturalWidth > 0) return hi;
      }
      return lastGood.current;
    };

    const coverDraw = (img: HTMLImageElement) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const ir = img.naturalWidth / img.naturalHeight;
      const vr = vw / vh;

      let dw: number;
      let dh: number;
      let dx: number;
      let dy: number;

      if (vr > ir) {
        dw = vw;
        dh = vw / ir;
        dx = 0;
        dy = (vh - dh) / 2;
      } else {
        dh = vh;
        dw = vh * ir;
        dx = (vw - dw) / 2;
        dy = 0;
      }

      ctx.fillStyle = "#050608";
      ctx.fillRect(0, 0, vw, vh);
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const paint = () => {
      if (!ready) return;
      const cache = imagesRef.current;
      if (!cache?.length) return;

      const p = progressRef.current;
      let targetIndex = Math.max(
        0,
        Math.min(TOTAL_FRAMES - 1, Math.floor(p * TOTAL_FRAMES))
      );

      if (window.innerWidth < MOBILE_BREAKPOINT) {
        const stepped =
          Math.floor(targetIndex / MOBILE_FRAME_STEP) * MOBILE_FRAME_STEP;
        targetIndex =
          targetIndex >= TOTAL_FRAMES - 1
            ? TOTAL_FRAMES - 1
            : Math.min(TOTAL_FRAMES - 1, stepped);
      }

      if (targetIndex === lastDrawn.current && lastGood.current) return;

      const targetImage = pickImage(targetIndex, cache);
      if (targetImage && targetImage.complete) {
        coverDraw(targetImage);
        lastGood.current = targetImage;
        lastDrawn.current = targetIndex;
      } else if (lastGood.current) {
        // Hold last good frame — never leave a black void
        coverDraw(lastGood.current);
      }
    };

    const loop = () => {
      paint();
      rafRef.current = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [ready, imagesRef]);

  // Kick an immediate paint when progress jumps
  useEffect(() => {
    lastDrawn.current = -1;
  }, [progress]);

  return (
    <canvas
      ref={canvasRef}
      className="block h-full w-full object-cover"
      aria-hidden
    />
  );
}
