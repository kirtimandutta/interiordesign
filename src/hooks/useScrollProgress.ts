"use client";

import { useEffect, useState } from "react";
import { TOTAL_FRAMES } from "@/lib/constants";

export interface ScrollState {
  progress: number;
  frameIndex: number;
  sequenceComplete: boolean;
}

/** Reveal below-fold + allow scroll past the spacer */
export const SEQUENCE_UNLOCK_AT = 0.98;

/**
 * Progress is measured strictly against the scroll-trigger spacer (trackRef),
 * never against document.body.scrollHeight.
 */
export function useScrollProgress(
  trackRef: React.RefObject<HTMLElement | null>
): ScrollState {
  const [state, setState] = useState<ScrollState>({
    progress: 0,
    frameIndex: 0,
    sequenceComplete: false,
  });

  useEffect(() => {
    let unlocked = false;

    const measure = () => {
      const track = trackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const totalScrollableDistance = rect.height - window.innerHeight;

      if (totalScrollableDistance <= 0) {
        setState({
          progress: 0,
          frameIndex: 0,
          sequenceComplete: unlocked,
        });
        return;
      }

      const currentScrollPosition = -rect.top;
      const progress = Math.max(
        0,
        Math.min(1, currentScrollPosition / totalScrollableDistance)
      );

      if (progress >= SEQUENCE_UNLOCK_AT) unlocked = true;

      const frameIndex = Math.max(
        0,
        Math.min(TOTAL_FRAMES - 1, Math.floor(progress * TOTAL_FRAMES))
      );

      setState((prev) =>
        prev.progress === progress &&
        prev.frameIndex === frameIndex &&
        prev.sequenceComplete === unlocked
          ? prev
          : {
              progress,
              frameIndex: unlocked ? TOTAL_FRAMES - 1 : frameIndex,
              sequenceComplete: unlocked,
            }
      );
    };

    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [trackRef]);

  return state;
}
