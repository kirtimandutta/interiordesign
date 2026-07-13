"use client";

import { useEffect } from "react";

/**
 * Programmatic scroll trap for the fixed-canvas architecture.
 * - Clamps scroll to the spacer until the sequence unlocks
 * - Intercepts wheel/touch that would overshoot into below-fold early
 * - Manages body overflow locks via side-effects
 */
export function useScrollGate(
  trackRef: React.RefObject<HTMLElement | null>,
  sequenceComplete: boolean
) {
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    html.classList.add("scroll-trap-active");
    body.style.overflowX = "hidden";

    const maxTrackScroll = () => {
      const track = trackRef.current;
      if (!track) return 0;
      return Math.max(0, track.offsetTop + track.offsetHeight - window.innerHeight);
    };

    const clampToTrack = () => {
      if (sequenceComplete) return;
      const max = maxTrackScroll();
      if (window.scrollY > max) {
        window.scrollTo(0, max);
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (sequenceComplete) return;
      const max = maxTrackScroll();
      if (window.scrollY >= max - 1 && e.deltaY > 0) {
        e.preventDefault();
        window.scrollTo(0, max);
      }
    };

    let lastTouchY = 0;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) lastTouchY = e.touches[0].clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (sequenceComplete || e.touches.length !== 1) return;
      const y = e.touches[0].clientY;
      const deltaY = lastTouchY - y;
      lastTouchY = y;
      const max = maxTrackScroll();
      if (window.scrollY >= max - 1 && deltaY > 0) {
        e.preventDefault();
        window.scrollTo(0, max);
      }
    };

    clampToTrack();
    window.addEventListener("scroll", clampToTrack, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });

    return () => {
      html.classList.remove("scroll-trap-active");
      body.style.overflowX = "";
      window.removeEventListener("scroll", clampToTrack);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [trackRef, sequenceComplete]);
}
