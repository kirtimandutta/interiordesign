"use client";

import { useEffect, useRef } from "react";

const CORE_SIZE = 6;
const FRAME_SIZE = 36;
const FRAME_HOVER_SIZE = 48;
const LERP_MS = 120;
const HOVER_SELECTOR = "a, button, [role='button'], .interactive-target";

/**
 * Hardware-accelerated architectural cursor.
 * Inner core tracks the pointer instantly; outer tectonic frame lerps ~120ms behind.
 */
export default function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: -100, y: -100 });
  const framePos = useRef({ x: -100, y: -100 });
  const hoverScale = useRef(1);
  const hoverScaleCurrent = useRef(1);
  const visible = useRef(false);
  const enabled = useRef(false);
  const raf = useRef(0);
  const lastTime = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");

    const syncEnabled = () => {
      enabled.current = mq.matches;
      document.documentElement.classList.toggle("has-custom-cursor", mq.matches);
      if (rootRef.current) {
        rootRef.current.style.display = mq.matches ? "block" : "none";
      }
      if (!mq.matches) {
        visible.current = false;
        if (coreRef.current) coreRef.current.style.opacity = "0";
        if (frameRef.current) frameRef.current.style.opacity = "0";
      }
    };

    syncEnabled();
    mq.addEventListener("change", syncEnabled);

    const isInteractive = (el: EventTarget | null) => {
      if (!(el instanceof Element)) return false;
      return Boolean(el.closest(HOVER_SELECTOR));
    };

    const onMove = (e: MouseEvent) => {
      if (!enabled.current) return;
      target.current.x = e.clientX;
      target.current.y = e.clientY;

      if (!visible.current) {
        visible.current = true;
        framePos.current.x = e.clientX;
        framePos.current.y = e.clientY;
      }

      if (coreRef.current) {
        coreRef.current.style.opacity = "1";
        coreRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate3d(-50%, -50%, 0)`;
      }
    };

    const onOver = (e: MouseEvent) => {
      if (!enabled.current) return;
      hoverScale.current = isInteractive(e.target)
        ? FRAME_HOVER_SIZE / FRAME_SIZE
        : 1;
    };

    const onOut = (e: MouseEvent) => {
      if (!enabled.current) return;
      const related = e.relatedTarget;
      if (!related || !(related instanceof Node)) {
        hoverScale.current = 1;
        return;
      }
      if (!isInteractive(related)) {
        hoverScale.current = 1;
      }
    };

    const onLeaveWindow = () => {
      visible.current = false;
      hoverScale.current = 1;
      if (coreRef.current) coreRef.current.style.opacity = "0";
      if (frameRef.current) frameRef.current.style.opacity = "0";
    };

    const tick = (time: number) => {
      const dt = lastTime.current ? Math.min(32, time - lastTime.current) : 16.7;
      lastTime.current = time;

      // Exponential decay with ~120ms time-constant (stable across refresh rates)
      const alpha = 1 - Math.exp(-dt / LERP_MS);

      framePos.current.x += (target.current.x - framePos.current.x) * alpha;
      framePos.current.y += (target.current.y - framePos.current.y) * alpha;
      hoverScaleCurrent.current +=
        (hoverScale.current - hoverScaleCurrent.current) * alpha;

      const frame = frameRef.current;
      if (frame && visible.current && enabled.current) {
        const s = hoverScaleCurrent.current;
        const hovering = s > 1.05;
        frame.style.opacity = "1";
        frame.style.transform = `translate3d(${framePos.current.x}px, ${framePos.current.y}px, 0) translate3d(-50%, -50%, 0) scale(${s})`;
        frame.style.borderColor = hovering ? "#EAEAEA" : "#A8763E";
        frame.style.backgroundColor = hovering
          ? "rgba(255,255,255,0.03)"
          : "transparent";
      }

      raf.current = requestAnimationFrame(tick);
    };

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseout", onOut, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeaveWindow);
    raf.current = requestAnimationFrame(tick);

    return () => {
      mq.removeEventListener("change", syncEnabled);
      document.documentElement.classList.remove("has-custom-cursor");
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.documentElement.removeEventListener("mouseleave", onLeaveWindow);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="pointer-events-none fixed inset-0 z-[110]"
      aria-hidden
      style={{ display: "none" }}
    >
      {/* Outer tectonic frame — lerped */}
      <div
        ref={frameRef}
        className="pointer-events-none fixed top-0 left-0 will-change-transform"
        style={{
          width: FRAME_SIZE,
          height: FRAME_SIZE,
          border: "1px solid #A8763E",
          borderRadius: 0,
          opacity: 0,
          backgroundColor: "transparent",
          transition: "border-color 0.25s ease, background-color 0.25s ease",
        }}
      />
      {/* Inner core target — instant */}
      <div
        ref={coreRef}
        className="pointer-events-none fixed top-0 left-0 will-change-transform"
        style={{
          width: CORE_SIZE,
          height: CORE_SIZE,
          backgroundColor: "#F4E3B1",
          borderRadius: 0,
          opacity: 0,
        }}
      />
    </div>
  );
}
