"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FRAME_PATH, TOTAL_FRAMES } from "@/lib/constants";

export function useFramePreloader() {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);

  const preload = useCallback(async () => {
    const images: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES).fill(
      null
    );
    let loaded = 0;

    const loadOne = (index: number) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.decoding = "async";

        const mark = () => {
          loaded += 1;
          setProgress(loaded / TOTAL_FRAMES);
          resolve();
        };

        img.onload = () => {
          images[index] = img;
          mark();
        };
        img.onerror = () => {
          // Retry once so a transient failure does not soft-lock the loader
          const retry = new Image();
          retry.decoding = "async";
          retry.onload = () => {
            images[index] = retry;
            mark();
          };
          retry.onerror = mark;
          retry.src = FRAME_PATH(index);
        };
        img.src = FRAME_PATH(index);
      });

    const BATCH = 24;
    for (let i = 0; i < TOTAL_FRAMES; i += BATCH) {
      const slice = Array.from(
        { length: Math.min(BATCH, TOTAL_FRAMES - i) },
        (_, j) => loadOne(i + j)
      );
      await Promise.all(slice);
    }

    imagesRef.current = images;
    // Dismiss only after every frame slot has finished its load cycle
    setReady(true);
  }, []);

  useEffect(() => {
    preload();
  }, [preload]);

  return { progress, ready, imagesRef };
}
