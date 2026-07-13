"use client";

import { useEffect, useRef, useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import ScrollCanvas from "@/components/ScrollCanvas";
import ScrollProgress from "@/components/ScrollProgress";
import StudioBlueprint from "@/components/StudioBlueprint";
import TextOverlays from "@/components/TextOverlays";
import { useFramePreloader } from "@/hooks/useFramePreloader";
import { useScrollGate } from "@/hooks/useScrollGate";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export default function Home() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { progress, sequenceComplete } = useScrollProgress(trackRef);
  useScrollGate(trackRef, sequenceComplete);
  const { progress: loadProgress, ready, imagesRef } = useFramePreloader();
  const [loaderGone, setLoaderGone] = useState(false);

  const belowFoldOpen = progress >= 0.98 || sequenceComplete;

  // Hide the fixed hero once the user has scrolled clearly into below-fold
  const [heroPinned, setHeroPinned] = useState(true);

  useEffect(() => {
    const syncHero = () => {
      const track = trackRef.current;
      if (!track) return;
      const pastSpacer = window.scrollY > track.offsetTop + track.offsetHeight - 8;
      setHeroPinned(!pastSpacer);
    };
    syncHero();
    window.addEventListener("scroll", syncHero, { passive: true });
    window.addEventListener("resize", syncHero, { passive: true });
    return () => {
      window.removeEventListener("scroll", syncHero);
      window.removeEventListener("resize", syncHero);
    };
  }, []);

  return (
    <>
      {!loaderGone && (
        <LoadingScreen
          progress={loadProgress}
          ready={ready}
          onDismissed={() => setLoaderGone(true)}
        />
      )}

      <Navbar sequenceComplete={belowFoldOpen} />
      <ScrollProgress progress={progress} />
      <div className="light-caustic" aria-hidden />

      <main className="relative w-full min-h-screen overflow-x-hidden bg-[#050608]">
        {/* HERO VIDEO TRACK — programmatically fixed (no sticky) */}
        <div
          id="portfolio"
          className={`fixed inset-0 z-10 h-screen w-screen overflow-hidden bg-[#050608] transition-opacity duration-500 ${
            heroPinned ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
          }`}
          aria-hidden={!heroPinned}
        >
          <ScrollCanvas
            progress={progress}
            imagesRef={imagesRef}
            ready={ready}
          />
          <TextOverlays progress={progress} />
        </div>

        {/* SCROLL TRIGGER SPACER — drives frame progress only */}
        <div
          ref={trackRef}
          className="relative z-0 h-[500vh] w-full pointer-events-none"
          aria-hidden
        />

        {/* CONTENT BELOW-THE-FOLD */}
        <div
          className={`relative z-20 w-full transition-opacity duration-500 ${
            belowFoldOpen
              ? "pointer-events-auto opacity-100"
              : "pointer-events-none opacity-0"
          }`}
          aria-hidden={!belowFoldOpen}
        >
          <section className="min-h-screen bg-[#0E1116] py-32">
            <StudioBlueprint />
          </section>

          <footer className="border-t border-white/[0.03] bg-bg-deep px-8 py-16 text-center md:px-12">
            <p className="font-body text-[13px] font-medium tracking-[5px] text-marble">
              SPACEFY INTERIOR
            </p>
            <p className="mt-3 font-display text-[22px] italic text-slate-muted">
              Beyond Boundaries. Within Walls.
            </p>
            <p className="mt-6 font-body text-[12px] text-slate-muted/70">
              © {new Date().getFullYear()} Spacefy Interior. All rights reserved.
            </p>
          </footer>
        </div>
      </main>
    </>
  );
}
